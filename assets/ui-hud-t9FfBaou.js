const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/harvestFeastModal-DRk_JFT7.css","assets/farmModalsExtended-sshP2nrc.css","assets/megaSystems-PScsc0vd.css","assets/neighborModal-D-BxFdFR.css","assets/suitcaseModal-YuLThPBP.css","assets/albumModal-5t1pBufK.css","assets/questModal-BuezjwQh.css","assets/weeklyDerby-Cd49pmAI.css","assets/settingsModal-BEaKZifw.css"])))=>i.map(i=>d[i]);
import{_ as Ae,o as ts,p as Ia,q as Z,h as $t,t as Da,u as De,v as Ra,e as Na,w as aa,x as _a,g as Oa,y as vs,z as Fa,A as Va,B as Es,d as Ga,H as za,i as Ua,C as Ge,D as Bs,f as ja,E as Wa,F as na,G as ia}from"./hpvn-platform-BwnHsJb4.js";import{M as Hs,d as Be,g as J,G as Ct,p as se,F as ue,P as Re,A as Nt,aH as hs,w as Le,e as Pe,Z as Qe,s as fs,o as nt,aA as Ka,f as de,x as Qa,aj as Bt,b as le,q as qs,h as Xa,aI as wt,c as Ve,an as Ya,N as ss,a6 as Za,ah as Ja,at as en,a0 as oa,ao as tn,ap as sn,$ as Ht,aB as an,H as et,S as nn,aJ as on,af as Ps}from"./game-data-B3Dhilal.js";import{c0 as we,c1 as Mt,c2 as yt,c3 as ln,ao as la,c4 as rn,c5 as cn,M as Lt,c6 as ra,c7 as ca,c8 as da,c9 as as,k as Ss,ca as dn,cb as pn,cc as Is,cd as gn,b5 as mn,b6 as bn,ce as un,cf as ns,cg as pa,bc as yn,bd as vn,bb as hn,ba as fn,b7 as Sn,b8 as $n,b9 as wn,ch as xn,ci as je,l as Ds,cj as Tn,aY as Gt,ck as zt,cl as tt,aX as kn,cm as Cn,al as Rs,a7 as is,cn as it,a2 as He,bI as Mn,co as Ln,cp as qt,cq as An,a5 as ot,a4 as vt,cr as xt,d as En,cs as Ut,ct as Ns,cu as Bn,G as Hn,aa as qn,cv as Pn,cw as In}from"./sim-foundation-Ce2al3XM.js";import{F as Dn,G as Rn,H as Nn,I as _n,C as ga,b as os,J as On,K as $s,L as Fn,M as Vn,N as _s,P as jt,Q as Gn,D as zn,R as Un,S as jn,T as Wn,y as ma,U as Kn,V as ba,W as Qn,X as Os,Y as Wt,Z as Fs,_ as Vs,$ as Xn,a0 as Yn,a1 as Zn,a2 as Jn,a3 as ei,v as ti,a4 as si,a5 as Gs,a6 as ai,a7 as ni,a8 as ii,a9 as oi,aa as li,ab as ri,ac as zs,ad as Kt,ae as ci,af as di,ag as pi,ah as gi,ai as mi,aj as bi,ak as ui,al as yi,am as vi,an as hi,E as fi}from"./sim-core-HVuimm9S.js";import{F as gt,j as At,o as Si,n as $i,p as wi,V as ua,M as Xe,a as _t,f as xi,g as Ti}from"./sim-data-DMjOm6An.js";import{bl as st,bm as ki,bn as mt,bo as Ci,bp as Mi,bq as Li,br as Ai,S as Ei,bs as Us,bt as js,bu as Bi,bv as Ws}from"./sim-world-CbQ7Pbaz.js";import{t as Hi}from"./engine-D8uWybrz.js";const Ks=new Map;function qi(e){const t=Ks.get(e);if(t)return t;let i;switch(e){case"events":i=Promise.all([Ae(()=>Promise.resolve({}),__vite__mapDeps([0])),Ae(()=>Promise.resolve({}),__vite__mapDeps([1]))]);break;case"workshop":i=Ae(()=>Promise.resolve({}),__vite__mapDeps([1]));break;case"megaSystems":i=Ae(()=>Promise.resolve({}),__vite__mapDeps([2]));break;case"neighbor":i=Ae(()=>Promise.resolve({}),__vite__mapDeps([3]));break;case"suitcase":i=Ae(()=>Promise.resolve({}),__vite__mapDeps([4]));break;case"album":i=Promise.all([Ae(()=>Promise.resolve({}),__vite__mapDeps([5])),Ae(()=>Promise.resolve({}),__vite__mapDeps([1]))]);break;case"quest":i=Promise.all([Ae(()=>Promise.resolve({}),__vite__mapDeps([6])),Ae(()=>Promise.resolve({}),__vite__mapDeps([7]))]);break;case"settings":i=Ae(()=>Promise.resolve({}),__vite__mapDeps([8]));break}return Ks.set(e,i),i}function d(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Pt=["path","shop","creature","decor"];function Pi(e){return e.isZooFence||e.id==="burrow_stone_rune_fence"||e.id==="halloween_arch"||e.id==="hogsmeade_stone_bridge"||e.id==="floo_fireplace_gate"?"fences":e.isBench||e.id==="floating_candles_post"||e.id==="patronus_ward_lantern"?"lights":e.isFarmlandPlot||e.connectableGroup||e.id==="burrow_apple_orchard"||e.id==="whomping_willow"||e.id==="burrow_oak_tree"||e.id==="burrow_pine_tree"||e.id==="burrow_magic_tree"?"nature":"landmarks"}const Ii=new Set(["path_cobble","path_snow_brick","path_wood_pier","marble_bench","floating_candles_post","patronus_ward_lantern","burrow_stone_rune_fence"]);function Ie(e){return!!e.yuleCollection||e.id.startsWith("yule_")||e.id==="snowy_pines"}function ya(e){return e.spriteKey?`/game/trang-trai-hang-soc/sprites/${e.spriteKey}.webp`:Ii.has(e.id)?`/game/trang-trai-hang-soc/paintings/catalog/${e.id}.webp`:null}function oe(e){e.selectedCatalogItem=null,e.moveModeActive=!1,e.moveKeepActiveAfterDrop=!1,e.quickStashBrushActive=!1,e.movingBuildingUid=null,e.bulldozerActive=!1,e.pincerActive=!1,e.pincerPicked=null,e.pendingTouchTile=null,e.onBuildStateReset?.()}const Di=12;function Wo(){return[]}function Ko(e,t){return[t,...e.filter(s=>s!==t)].slice(0,Di)}const ht=[{mode:"none",label:"Nhiệt"},{mode:"cleanliness",label:"Vệ Sinh"},{mode:"wonder",label:"Kỳ Diệu"},{mode:"biome",label:"Sinh Thái"}],Ri=[".aaa-codex-scroll",".feast-tier-list",".nb-log-list"];function dt(e){if(!e)return{boxTop:0,parentTop:0,dialogTop:0,innerScrollTops:[]};const t=e.parentElement,i=e.closest("dialog"),s=[];for(const n of Ri){const a=e.querySelector(n);a&&a.scrollTop>0&&s.push({selector:n,top:a.scrollTop})}return{boxTop:e.scrollTop,parentTop:t?t.scrollTop:0,dialogTop:i?i.scrollTop:0,innerScrollTops:s}}function Ye(e,t,i=!1){if(!e)return;const s=e.parentElement,n=e.closest("dialog");if(i){e.scrollTop=0,s&&(s.scrollTop=0),n&&(n.scrollTop=0);return}t.boxTop>0&&(e.scrollTop=t.boxTop),s&&t.parentTop>0&&(s.scrollTop=t.parentTop),n&&t.dialogTop>0&&(n.scrollTop=t.dialogTop);for(const a of t.innerScrollTops){const p=e.querySelector(a.selector);p&&(p.scrollTop=a.top)}}function Qo(e){const t=document.createElement("div");t.className="hud-shell-root",t.innerHTML=`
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
            <button id="btnOpenWorldMap" type="button" class="hg-menu-node" title="Đại Bản Đồ 12 Vùng Đất (Gồm Hồ Sen &amp; Vịnh Biển) &amp; Lộ Trình 7.777 Cấp">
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
            <button id="btnOpenMatch3" type="button" data-switch-minigame="match3" class="hg-game-pill" title="Bùa Gặt Honeydukes — ${Hs.toLocaleString("vi-VN")} Màn (Phím J)">
              Bùa Gặt <small id="lblMatch3Lv" class="sr-only-hud">1/${Hs}</small>
            </button>
            <button id="btnOpenPuzzleArcade" type="button" data-switch-minigame="caro" class="hg-game-pill" title="Dò Mìn Phép Thuật — ${Be.toLocaleString("vi-VN")} Màn (Phím K)">
              Dò Mìn <small id="lblArcadeTowerLv" class="sr-only-hud">0/${Be*5}</small>
            </button>
            <button type="button" data-switch-minigame="sudoku" class="hg-game-pill" aria-label="Số Học Huyền Bí" title="Số Học Huyền Bí — ${Be.toLocaleString("vi-VN")} Màn">Số Học</button>
            <button type="button" data-switch-minigame="blocks" class="hg-game-pill" aria-label="Sinh Vật Huyền Bí" title="Sinh Vật Huyền Bí — ${Be.toLocaleString("vi-VN")} Màn">Sinh Vật</button>
            <button type="button" data-switch-minigame="jigsaw" class="hg-game-pill" aria-label="Tranh Ghép Phép Thuật" title="Tranh Ghép Phép Thuật — ${Be.toLocaleString("vi-VN")} Màn">Tranh Ghép</button>
            <button type="button" data-switch-minigame="chess" class="hg-game-pill" aria-label="Bắn Cá Hồ Đen" title="Bắn Cá Hồ Đen — ${Be.toLocaleString("vi-VN")} Màn">Bắn Cá</button>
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

    `,e.root.appendChild(t),e.minimapCanvas=e.root.querySelector("#minimapCanvas")}function Xo(e){const t=()=>{e.openLastPlayedMinigame()};e.root.querySelectorAll("[data-switch-minigame]").forEach(r=>{r.addEventListener("click",()=>{const y=r.dataset.switchMinigame;e.closeHudPopovers(),!y||y==="match3"?e.openMatch3Dialog():y==="farm"?(e.root.querySelector("#match3Dialog")?.close(),e.root.querySelector("#puzzleArcadeDialog")?.close(),e.root.querySelector("#seedQuizDialog")?.close(),e.openLeaderboardDialog("farm","valley")):y==="seedquiz"?e.openSeedQuizDialog():e.openPuzzleArcadeDialog(y)})});const i=()=>{e.closeHudPopovers(),e.renderFinanceDialog(),e.root.querySelector("#financeDialog")?.showModal()};e.root.querySelector("#btnCornerPlayPuzzle")?.addEventListener("click",t),e.root.querySelector("#chipHudSickle")?.addEventListener("click",i),e.root.querySelector("#xpBarShell")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderRoadmapDialog(),e.root.querySelector("#roadmapDialog")?.showModal()}),e.root.querySelector("#btnOpenMenuSeedQuiz")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openSeedQuizDialog(void 0,null,void 0,void 0,void 0,"codex")});const s=r=>{r?.stopPropagation(),e.closeHudPopovers(),e.openWorkshopDialog("barn")};e.root.querySelector("#btnOpenSeedSilo")?.addEventListener("click",r=>{r.stopPropagation(),e.closeHudPopovers(),e.toggleSeedTray()}),e.root.querySelector("#btnOpenPastureTray")?.addEventListener("click",r=>{r.stopPropagation(),e.closeHudPopovers(),e.togglePastureTray()}),e.root.querySelector("#btnOpenStorageBarn")?.addEventListener("click",s),e.root.querySelector("#chipHudBarn")?.addEventListener("click",s),e.root.querySelector("#btnHappySmiley")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderFinanceDialog(),e.root.querySelector("#financeDialog").showModal()}),e.root.querySelector("#btnToggleBuildDock")?.addEventListener("click",()=>{if(e.closeHudPopovers(),e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive)e.collapseBuildDock(),oe(e);else{const y=e.selectedCatalogItem,L=!!(y&&Ie(y)),H=y?.category;e.closeSeedTray(),e.closePastureTray(),oe(e),e.inspectSelection=null,e.buildSheetOpen=!0,e.mapToolsExpanded=!0,e.christmasTabActive=L,e.activeCategory=L?"decor":H&&Pt.includes(H)?H:"shop"}e.refreshAll()}),e.root.querySelector("#btnToggleMinimapHud")?.addEventListener("click",()=>{e.closeHudPopovers(),e.minimapHudVisible=!e.minimapHudVisible,e.root.querySelector("#btnToggleMinimapHud")?.setAttribute("aria-pressed",String(e.minimapHudVisible)),e.minimapHudVisible&&(e.minimapCollapsed=!1,e.minimapCanvas.classList.remove("hidden")),e.refreshDock()}),e.root.querySelector("#btnToggleQuestTrackerHud")?.addEventListener("click",()=>{e.closeHudPopovers();const r=e.root.querySelector("#questTrackerPanel");r?.classList.toggle("hidden"),e.root.querySelector("#btnToggleQuestTrackerHud")?.setAttribute("aria-pressed",String(!!r&&!r.classList.contains("hidden")))}),e.root.querySelector("#btnHudActiveBuilds")?.addEventListener("click",()=>{e.closeHudPopovers();const r=e.sim.getActiveConstructions(Date.now());if(r.length===0)return;e.activeBuildCycleIdx=(e.activeBuildCycleIdx+1)%r.length;const y=r[e.activeBuildCycleIdx],L=J(y.itemId),H=y.gx+(L?.width??1)*.5,w=y.gy+(L?.height??1)*.5;oe(e),e.onFocusGridSmooth?e.onFocusGridSmooth(H,w,Math.max(e.cam.zoom,.95)):we(e.cam,H,w),e.inspectSelection={kind:"building",uid:y.uid},e.renderInspector()}),e.root.querySelector("#btnToggleManageMenu")?.addEventListener("click",r=>{r.stopPropagation(),e.toggleManagePopover()}),e.root.querySelector("#btnToggleHudRollup")?.addEventListener("click",()=>{e.toggleHudRollup()}),e.root.querySelector("#btnManageToggleHudRollup")?.addEventListener("click",()=>{e.toggleHudRollup()}),e.root.querySelector("#btnHudRoundOrb")?.addEventListener("click",()=>{e.toggleHudRollup()}),e.root.querySelector("#lblClock")?.addEventListener("click",r=>{r.stopPropagation(),e.toggleWeatherPopover()});const n=()=>{if(e.closeHudPopovers(),e.sim.isLayoutEditModeActive()){const r=e.sim.commitLayoutEditMode();oe(e),e.showToast(r.msg,"🔨")}else{const r=e.sim.enterLayoutEditMode();r.ok&&(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0),e.showToast(r.msg,r.ok?"🔨":"⚠️")}e.refreshAll()};e.root.querySelector("#btnToggleLayoutEdit")?.addEventListener("click",n),e.root.querySelector("#btnMenuLayoutEdit")?.addEventListener("click",n),e.root.querySelector("#btnMenuStrollMode")?.addEventListener("click",()=>{e.closeHudPopovers(),oe(e);const r=e.sim.toggleStrollMode();e.showToast(r.msg,"🧙"),e.refreshAll()}),e.root.querySelector("#btnOpenDailyProphet")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openDailyProphetDialog()}),e.root.querySelector("#btnOpenHogwartsExpress")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openHogwartsExpressDialog()}),e.root.querySelector("#btnOpenDobbyHelper")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openDobbyHelperDialog()}),e.root.querySelector("#btnOpenRiverFishing")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openRiverFishingDialog()}),e.root.querySelector("#btnEditQuickStash")?.addEventListener("click",()=>{if(!e.sim.isLayoutEditModeActive())return;const r=!e.quickStashBrushActive;e.quickStashBrushActive=r,r?(e.moveModeActive=!1,e.movingBuildingUid=null,e.selectedCatalogItem=null,e.showToast("📦 Cọ Cất 1 chạm: chạm vào công trình/trang trí để cất nhanh vào Kho!","📦")):(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0,e.showToast("✋ Đã chuyển lại chế độ Dời công trình 1 chạm.","✋")),e.refreshAll()}),e.root.querySelector("#btnEditOpenStash")?.addEventListener("click",()=>{e.quickStashBrushActive=!1,e.moveModeActive=!1,e.movingBuildingUid=null,e.buildSheetOpen=!0,e.christmasTabActive=!1,e.activeCategory="decor",e.activeDecorFilter="stashed",e.refreshAll()}),e.root.querySelector("#btnEditUndo")?.addEventListener("click",()=>{e.sim.undoBuild()?(e.showToast("↩ Đã hoàn tác thao tác quy hoạch.","↩"),e.refreshAll()):e.showToast("Chưa có thao tác nào để hoàn tác.","⚠️")}),e.root.querySelector("#btnEditRedo")?.addEventListener("click",()=>{e.sim.redoBuild()?(e.showToast("↪ Đã làm lại thao tác quy hoạch.","↪"),e.refreshAll()):e.showToast("Chưa có thao tác nào để làm lại.","⚠️")}),e.root.querySelector("#btnEditCommit")?.addEventListener("click",()=>{const r=e.sim.commitLayoutEditMode();oe(e),e.showToast(r.msg,"🔨"),e.refreshAll()}),e.root.querySelector("#btnEditCancel")?.addEventListener("click",()=>{const r=e.sim.cancelLayoutEditMode();oe(e),e.showToast(r.msg,"↩"),e.refreshAll()}),e.root.querySelector("#btnEditStashAll")?.addEventListener("click",()=>{const r=e.sim.stashAllDecorItems();e.showToast(r.msg,r.ok?"📦":"⚠️"),e.refreshAll()}),e.root.querySelector("#btnEditRestoreAll")?.addEventListener("click",()=>{const r=e.sim.restoreAllStashedDecor();e.showToast(r.msg,r.ok?"🌸":"⚠️"),e.refreshAll()}),e.root.querySelectorAll("[data-edit-preset]").forEach(r=>{r.addEventListener("click",()=>{const y=r.dataset.editPreset;if(e.sim.activePresetSlot=y,e.sim.state.layoutPresets?.[y]){const L=e.sim.applyLayoutPreset(y);e.showToast(L.msg,L.ok?"🔨":"⚠️")}else{const L=e.sim.saveLayoutPreset(y);e.showToast(`Đã lưu "${L.label}" (${L.placements.length} công trình)!`,"🔨")}e.refreshAll()})}),e.root.querySelector("#btnEditSavePreset")?.addEventListener("click",()=>{const r=e.sim.activePresetSlot||"layout_1",y=e.sim.saveLayoutPreset(r);e.showToast(`Đã cập nhật "${y.label}" (${y.placements.length} công trình)!`,"🔨"),e.refreshAll()});const a=e.root.querySelector("#secondaryMapToolsBar");if(a&&typeof HTMLElement<"u"&&!("focusGroup"in HTMLElement.prototype)){const r=Array.from(a.querySelectorAll("button"));r.forEach((y,L)=>{y.tabIndex=L===0?0:-1}),a.addEventListener("focusin",({target:y})=>{y instanceof HTMLButtonElement&&r.includes(y)&&r.forEach(L=>{L.tabIndex=L===y?0:-1})}),a.addEventListener("keydown",y=>{if(r.length===0)return;const L=Math.max(0,r.findIndex(h=>h===document.activeElement)),H=typeof getComputedStyle=="function"&&getComputedStyle(a).direction==="rtl";let w=-1;y.key==="ArrowRight"?w=(L+(H?-1:1)+r.length)%r.length:y.key==="ArrowLeft"?w=(L+(H?1:-1)+r.length)%r.length:y.key==="Home"?w=0:y.key==="End"&&(w=r.length-1),w>=0&&(y.preventDefault(),r[w]?.focus())})}const p=r=>{const y=e.root.querySelector("#buildDrawer");if(!y)return;const L=Math.max(180,Math.round(y.clientWidth*.68))*r,H=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;y.scrollBy({left:L,behavior:H?"auto":"smooth"})};e.root.querySelector("#btnDrawerScrollPrev")?.addEventListener("click",()=>{p(-1)}),e.root.querySelector("#btnDrawerScrollNext")?.addEventListener("click",()=>{p(1)});const o=(r,y)=>{r?.addEventListener("wheel",L=>{const H=y?r.querySelector(y):r;H&&H.scrollWidth>H.clientWidth+4&&Math.abs(L.deltaY)>Math.abs(L.deltaX)&&L.deltaY!==0&&(H.scrollLeft+=L.deltaY,L.preventDefault())},{passive:!1})};o(e.root.querySelector("#buildDrawer")),o(e.root.querySelector("#decorCollectionFilterBar")),o(e.root.querySelector("#seedBrushTray"),".seed-tray-scroll"),o(e.root.querySelector("#pastureBrushTray"),".seed-tray-scroll"),window.addEventListener("pointerdown",r=>{if(!e.manageMenuOpen&&!e.weatherPopoverOpen)return;const y=r.target;if(!y)return;const L=e.root.querySelector("#managePopoverMenu"),H=e.root.querySelector("#weatherPopoverMenu"),w=e.root.querySelector("#btnToggleManageMenu"),h=e.root.querySelector("#lblClock");L?.contains(y)||H?.contains(y)||w?.contains(y)||h?.contains(y)||e.closeHudPopovers()}),window.addEventListener("resize",()=>{e.manageMenuOpen?e.positionFloatingPopover(e.root.querySelector("#btnToggleManageMenu"),e.root.querySelector("#managePopoverMenu")):e.weatherPopoverOpen&&e.positionFloatingPopover(e.root.querySelector("#lblClock"),e.root.querySelector("#weatherPopoverMenu"))}),e.root.querySelector("#btnCloseManageMenu")?.addEventListener("click",()=>e.closeHudPopovers()),e.root.querySelector("#btnAccioAll")?.addEventListener("click",()=>{e.closeHudPopovers(),e.sim.castAccioHarvestAll()}),e.root.querySelector("#btnOpenWorkshop")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openWorkshopDialog()}),e.root.querySelector("#btnOpenSuitcase")?.addEventListener("click",()=>{e.closeHudPopovers(),e.openSuitcaseDialog()}),e.root.querySelector("#btnOpenQuests")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()}),e.root.querySelector("#yuleEventBanner")?.addEventListener("click",()=>{e.activeQuestTab="quests",e.closeHudPopovers(),e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()});const l=()=>{e.openNeighborDialog()};e.root.querySelector("#btnOpenNeighbors")?.addEventListener("click",l),e.root.querySelector("#btnManageOpenNeighbors")?.addEventListener("click",l);const g=()=>{e.openHarvestFeastDialog()};e.root.querySelector("#btnOpenHarvestFeast")?.addEventListener("click",g),e.root.querySelector("#btnManageOpenFeast")?.addEventListener("click",g),e.root.querySelector("#ribbonUnveilToastCard")?.addEventListener("click",()=>{const r=e.root.querySelector("#ribbonUnveilToastCard");r&&r.classList.add("hidden"),e.ribbonBannerTimer&&(window.clearTimeout(e.ribbonBannerTimer),e.ribbonBannerTimer=0)});const S=()=>{e.closeHudPopovers(),e.renderRoadmapDialog(),e.root.querySelector("#roadmapDialog").showModal()};e.root.querySelector("#btnOpenRoadmap")?.addEventListener("click",S),e.root.querySelector("#btnOpenZones")?.addEventListener("click",S),e.root.querySelector("#btnOpenWorldMap")?.addEventListener("click",S),e.root.querySelector("#btnOpenFinance")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderFinanceDialog(),e.root.querySelector("#financeDialog").showModal()}),e.root.querySelector("#btnHudHouseCup")?.addEventListener("click",()=>{e.openHouseCupAndLeaderboardDialog("cup")}),e.root.querySelector("#btnOpenAlbum")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderAlbumDialog(),e.root.querySelector("#albumDialog").showModal()}),e.root.querySelector("#btnCycleHeatmap")?.addEventListener("click",()=>{const r=ht.findIndex(w=>w.mode===e.sim.heatmapMode),y=ht[(r+1)%ht.length];e.sim.heatmapMode=y.mode;const L=e.root.querySelector("#btnCycleHeatmap"),H=y.mode!=="none";L.textContent=y.label,L.setAttribute("data-active",String(H)),L.setAttribute("aria-pressed",String(H)),H&&e.showToast(`Đã bật ${y.label}!`,"🌡️")}),e.root.querySelector("#btnPhotoMode")?.addEventListener("click",()=>{e.closeHudPopovers(),e.togglePhotoMode(!0)}),e.root.querySelector("#btnExitPhoto")?.addEventListener("click",()=>{e.togglePhotoMode(!1)}),e.root.querySelector("#btnSavePhotoPng")?.addEventListener("click",r=>{const y=r.currentTarget;y.disabled||(y.disabled=!0,ts(e.gameCanvas,`Trang trại Hang Sóc của mình, cấp ${e.sim.state.level}!`).then(()=>e.showToast("Ảnh đã nằm trong khung Floo, bấm gửi khi bạn muốn.","🔥")).catch(()=>e.showToast("Chưa mở được Mạng Floo, thử lại nhé.","⚠️")).finally(()=>{y.disabled=!1}))}),e.root.querySelector("#btnSaveYulePostcard")?.addEventListener("click",r=>{const y=r.currentTarget;if(y.disabled)return;const L=e.gameCanvas,H=document.getElementById("gpuWorldCanvas"),w=document.createElement("canvas");w.width=Math.max(640,L.width),w.height=Math.max(360,L.height);const h=w.getContext("2d");if(!h)return;H&&H.style.display!=="none"&&H.width>0&&H.height>0&&h.drawImage(H,0,0,w.width,w.height),h.drawImage(L,0,0,w.width,w.height);const T=Math.max(640,w.width),E=Math.max(360,w.height),b=document.createElement("canvas");b.width=T,b.height=E;const k=b.getContext("2d");if(!k)return;k.drawImage(w,0,0,T,E);const _=Math.max(18,Math.round(Math.min(T,E)*.032));k.save(),k.strokeStyle="#14532d",k.lineWidth=_*1.15,k.strokeRect(_*.5,_*.5,T-_,E-_),k.strokeStyle="#f59e0b",k.lineWidth=Math.max(3,_*.18),k.strokeRect(_*.92,_*.92,T-_*1.84,E-_*1.84);const A=["#ef4444","#fbbf24","#34d399","#38bdf8"],c=Math.max(44,Math.round(T/18));for(let z=_*2,V=0;z<=T-_*2;z+=c,V++){const u=A[V%A.length];k.fillStyle=u,k.beginPath(),k.arc(z,_*.92,Math.max(4,_*.24),0,Math.PI*2),k.fill()}const f=Math.min(T-_*4,Math.max(360,Math.round(T*.62))),m=Math.max(44,Math.round(E*.078)),M=Math.round((T-f)*.5),B=E-_*1.4-m;k.fillStyle="rgba(20, 42, 32, 0.9)",k.strokeStyle="#fbbf24",k.lineWidth=2.5,k.beginPath(),k.roundRect(M,B,f,m,14),k.fill(),k.stroke();const q=Math.max(15,Math.round(m*.42));k.font=`700 ${q}px "Be Vietnam Pro", system-ui, sans-serif`,k.fillStyle="#fef3c7",k.textAlign="center",k.textBaseline="middle",k.fillText(`🎄 Giáng Sinh An Lành • ${e.sim.state.parkName} (Cấp ${e.sim.state.level}) ✨`,T*.5,B+m*.52),k.restore(),y.disabled=!0,ts(b,`Thiệp Giáng Sinh từ ${e.sim.state.parkName}, cấp ${e.sim.state.level}!`).then(()=>{e.sim.recordFlooShareOrPostcard?.("postcard"),e.showToast("Thiệp đã nằm trong khung Floo, bấm gửi khi bạn muốn.","🎄")}).catch(()=>e.showToast("Chưa mở được Mạng Floo, thử lại nhé.","⚠️")).finally(()=>{y.disabled=!1})}),e.root.querySelector("#btnOpenSettings")?.addEventListener("click",()=>{e.closeHudPopovers(),e.renderSettingsDialog(),e.root.querySelector("#settingsDialog").showModal()}),e.root.querySelector("#btnToggleQuestCollapse")?.addEventListener("click",r=>{e.questCollapsed=!e.questCollapsed,e.root.querySelector("#questTrackerBody").classList.toggle("hidden",e.questCollapsed);const L=r.currentTarget;L.textContent=e.questCollapsed?"+":"–",L.setAttribute("aria-expanded",String(!e.questCollapsed))}),e.root.querySelector("#btnToggleMinimap")?.addEventListener("click",r=>{e.minimapCollapsed=!e.minimapCollapsed,e.minimapCanvas.classList.toggle("hidden",e.minimapCollapsed);const y=r.currentTarget;y.textContent=e.minimapCollapsed?"+":"–",y.setAttribute("aria-expanded",String(!e.minimapCollapsed))}),e.root.querySelector("#btnFloatingAutoPlace")?.addEventListener("click",()=>{e.onAutoPlaceSelected?.()}),e.root.querySelector("#btnFloatingSecondary")?.addEventListener("click",()=>{if(e.rideCamUid)Mt(e.cam,1),e.refreshDock(),e.showToast(`Đã xoay góc nhìn bản đồ sang ${yt[e.cam.viewRot??0]}!`,"🧭");else if(e.sim.strollModeActive){const r=e.sim.castStrollCareWave();r.msg&&e.showToast(r.msg,"🪄"),e.refreshAll()}else e.moveModeActive&&e.movingBuildingUid||e.selectedCatalogItem&&!e.buildSheetOpen&&!e.activeCategory?e.triggerRotateAction():e.activeSeedCropId&&!e.seedTrayOpen?e.openSeedTray(e.activeSeedCropId):e.activePastureAnimalId&&!e.pastureTrayOpen&&e.openPastureTray(e.activePastureAnimalId)}),e.root.querySelector("#btnFloatingSwap")?.addEventListener("click",()=>{if(e.sim.strollModeActive&&!e.selectedCatalogItem){const r=e.sim.cycleStrollRobe();e.showToast(r.msg,"✨"),e.refreshAll();return}if(e.selectedCatalogItem){const r=e.selectedCatalogItem,y=Ie(r),L=r.category;oe(e),e.buildSheetOpen=!0,e.mapToolsExpanded=!0,e.christmasTabActive=y,e.activeCategory=y?"decor":Pt.includes(L)?L:"shop",e.refreshAll()}else e.activeSeedCropId?e.openSeedTray(e.activeSeedCropId):e.activePastureAnimalId&&e.openPastureTray(e.activePastureAnimalId)}),e.root.querySelector("#btnFloatingExit")?.addEventListener("click",()=>{e.rideCamUid?(e.rideCamUid=null,e.refreshFloatingBanner()):e.pincerActive||e.moveModeActive||e.bulldozerActive||e.selectedCatalogItem?(oe(e),e.refreshAll()):e.activeSeedCropId||e.seedTrayOpen?(e.closeSeedTray(),e.refreshAll()):e.activePastureAnimalId||e.pastureTrayOpen?(e.closePastureTray(),e.refreshAll()):e.sim.strollModeActive?(e.sim.toggleStrollMode(!1),e.refreshAll()):e.sim.state.settings.cutawayMode&&(e.sim.state.settings.cutawayMode=!1,e.sim.saveToStorage(),e.refreshAll())}),e.root.querySelector("#btnTouchConfirmOk")?.addEventListener("click",()=>{e.onTouchConfirmPlace?.()}),e.root.querySelector("#btnTouchRotate")?.addEventListener("click",()=>{e.triggerRotateAction()}),e.root.querySelector("#btnTouchStash")?.addEventListener("click",()=>{e.onTouchStashActiveBuilding?.()}),e.root.querySelector("#btnTouchCancel")?.addEventListener("click",()=>{if(e.moveModeActive&&e.moveKeepActiveAfterDrop&&e.movingBuildingUid){e.movingBuildingUid=null,e.pendingTouchTile=null,e.onTouchCancelPlace?.(),e.refreshAll();return}oe(e),e.onTouchCancelPlace?.(),e.refreshAll()});const v=r=>{const y=e.minimapCanvas.getBoundingClientRect(),L=(r.clientX-y.left)/y.width*e.minimapCanvas.width,H=(r.clientY-y.top)/y.height*e.minimapCanvas.height,w=e.minimapCanvas.width*.46/Ct,h=e.minimapCanvas.height*.44/Ct,T=(L-e.minimapCanvas.width*.5)/w,E=(H-8)/h,b=(T+E)*.5,k=(E-T)*.5,{fgx:_,fgy:A}=ln(b,k,e.cam.viewRot??0),c=Math.max(0,Math.min(Ct-1,_)),f=Math.max(0,Math.min(Ct-1,A));e.rideCamUid=null,we(e.cam,c,f)};let R=!1;e.minimapCanvas.addEventListener("pointerdown",r=>{R=!0,v(r)}),window.addEventListener("pointermove",r=>{R&&v(r)}),window.addEventListener("pointerup",()=>{R=!1}),e.root.querySelectorAll("[data-cat]").forEach(r=>{r.addEventListener("click",()=>{const y=r.dataset.cat;if(!Pt.includes(y))return;const L=e.activeCategory===y&&!(y==="decor"&&e.christmasTabActive);oe(e),e.inspectSelection=null,e.christmasTabActive=!1,L?e.activeCategory=null:(e.activeCategory=y,e.buildSheetOpen=!0,e.mapToolsExpanded=!0,y==="decor"&&!["all","recent","stashed","nature","fences","lights","landmarks"].includes(e.activeDecorFilter)&&(e.activeDecorFilter="all")),e.refreshDock(),e.refreshFloatingBanner(),e.refreshTouchConfirmBar()})}),e.root.querySelectorAll("[data-decor-event]").forEach(r=>{r.addEventListener("click",()=>{const y=e.activeCategory==="decor"&&e.christmasTabActive;oe(e),e.inspectSelection=null,y?(e.activeCategory=null,e.christmasTabActive=!1):(e.activeCategory="decor",e.christmasTabActive=!0,e.buildSheetOpen=!0,e.mapToolsExpanded=!0),e.refreshDock(),e.refreshFloatingBanner(),e.refreshTouchConfirmBar()})}),e.root.querySelector("#btnMoveTool")?.addEventListener("click",()=>{const r=!e.moveModeActive;oe(e),r&&(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0,e.inspectSelection=null,e.collapseBuildDock(),e.showToast("Chế độ Di Dời liên hoàn: Chạm từng công trình để dời chỗ (0 Sickle)!","✋")),e.refreshAll()}),e.root.querySelector("#btnRotate")?.addEventListener("click",()=>{e.triggerRotateAction()}),e.root.querySelector("#btnBulldoze")?.addEventListener("click",()=>{const r=!e.bulldozerActive;oe(e),r&&(e.bulldozerActive=!0,e.inspectSelection=null,e.collapseBuildDock(),e.showToast("🧹 Chế độ Xóa: Kéo lướt để xóa đường/rào hoặc chạm công trình cần dọn!","🧹")),e.refreshAll()}),e.root.querySelector("#btnBuildUndo")?.addEventListener("click",r=>{if(r.currentTarget?.getAttribute("aria-disabled")==="true")return;if(e.sim.isVisitingNeighbor){e.showToast("Chế độ Khách Tham Quan — không thể hoàn tác thao tác của bạn bè!","🏡");return}const L=e.sim.undoBuild();e.showToast(L?"↶ Đã hoàn tác thao tác xây dựng gần nhất.":"Không có thao tác nào để hoàn tác.","↶"),e.refreshAll()}),e.root.querySelector("#btnBuildRedo")?.addEventListener("click",r=>{if(r.currentTarget?.getAttribute("aria-disabled")==="true")return;if(e.sim.isVisitingNeighbor){e.showToast("Chế độ Khách Tham Quan — không thể làm lại thao tác của bạn bè!","🏡");return}const L=e.sim.redoBuild();e.showToast(L?"↷ Đã làm lại thao tác xây dựng.":"Không có thao tác nào để làm lại.","↷"),e.refreshAll()}),e.root.querySelector("#btnBuildDone")?.addEventListener("click",()=>{e.collapseBuildDock(),oe(e),e.refreshAll()}),e.root.querySelector("#btnMenuRotateCam")?.addEventListener("click",()=>{Mt(e.cam,1),e.refreshDock(),e.showToast(`Góc nhìn bản đồ: ${yt[e.cam.viewRot??0]} (Phím Q/E)`,"🧭")}),e.root.querySelector("#btnMenuCutaway")?.addEventListener("click",()=>{e.sim.state.settings.cutawayMode=!e.sim.state.settings.cutawayMode,e.closeHudPopovers(),e.refreshAll(),e.showToast(e.sim.state.settings.cutawayMode?"Đã bật Nhìn Xuyên Nhà Cao — dễ dàng lát đường khuất phía sau!":"Đã tắt chế độ Nhìn Xuyên Nhà Cao","👁️")}),e.root.querySelector("#btnMenuGrid")?.addEventListener("click",()=>{e.sim.state.settings.showGrid=!e.sim.state.settings.showGrid,e.sim.saveToStorage(),e.closeHudPopovers(),e.refreshAll()}),window.addEventListener("keydown",r=>{if(!(e.root.querySelector("dialog[open]")||document.querySelector("dialog[open]"))&&!(r.target instanceof HTMLInputElement||r.target instanceof HTMLTextAreaElement||r.target instanceof HTMLSelectElement||r.target instanceof HTMLElement&&(r.target.isContentEditable||r.target.classList.contains("drag-handle")||r.target.closest('button, a, summary, [role="button"], [popover]')))){if(r.ctrlKey||r.metaKey||r.altKey){(r.ctrlKey||r.metaKey)&&(r.key==="z"||r.key==="Z")?(r.preventDefault(),r.shiftKey?e.sim.redoBuild():e.sim.undoBuild(),e.refreshAll()):(r.ctrlKey||r.metaKey)&&(r.key==="y"||r.key==="Y")&&(r.preventDefault(),e.sim.redoBuild(),e.refreshAll());return}if(r.key==="n"||r.key==="N")e.openNeighborDialog();else if(r.key==="r"||r.key==="R"){if(e.sim.isVisitingNeighbor)return;e.triggerRotateAction()}else if(r.key==="q"||r.key==="Q")Mt(e.cam,-1),e.refreshDock(),e.showToast(`Góc nhìn: ${yt[e.cam.viewRot??0]}`,"🧭");else if(r.key==="e"||r.key==="E")Mt(e.cam,1),e.refreshDock(),e.showToast(`Góc nhìn: ${yt[e.cam.viewRot??0]}`,"🧭");else if(r.key==="v"||r.key==="V")e.sim.state.settings.cutawayMode=!e.sim.state.settings.cutawayMode,e.refreshAll(),e.showToast(e.sim.state.settings.cutawayMode?"Bật Nhìn Xuyên Nhà Cao (V)":"Tắt Nhìn Xuyên Nhà Cao","👁️");else if(r.key==="m"||r.key==="M"){if(e.sim.isVisitingNeighbor){e.showToast("Đang tham quan vườn bạn — không thể di dời công trình của bạn bè!","🏡");return}const y=!e.moveModeActive;oe(e),y&&(e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!0,e.inspectSelection=null,e.closeSeedTray(),e.collapseBuildDock(),e.showToast("✋ Chạm chọn từng công trình để di dời liên hoàn (0 Sickle)!","✋")),e.refreshAll()}else if(r.key==="b"||r.key==="B"){if(e.sim.isVisitingNeighbor||e.sim.isHeadmasterPreview){e.showToast("🦉 Đang tham quan vườn bạn — hãy về vườn nhà để mở Vali Thú nhé!","🧳");return}e.openSuitcaseDialog()}else if(r.key==="j"||r.key==="J")e.openMatch3Dialog();else if(r.key==="k"||r.key==="K")e.openPuzzleArcadeDialog();else if(r.key==="l"||r.key==="L")e.openLeaderboardDialog();else if(r.key==="h"||r.key==="H")e.toggleHudRollup();else if(r.key==="p"||r.key==="P")e.togglePhotoMode();else if(r.key==="x"||r.key==="X"){if(e.sim.isVisitingNeighbor){e.showToast("Đang tham quan vườn bạn — không thể phá dỡ tại vườn bạn bè!","🏡");return}const y=!e.bulldozerActive;oe(e),y&&(e.bulldozerActive=!0,e.inspectSelection=null,e.closeSeedTray(),e.collapseBuildDock()),e.refreshAll()}else if(r.key==="Escape"){if(e.sim.pendingBuildStroke&&e.sim.cancelBuildStroke(),e.manageMenuOpen||e.weatherPopoverOpen){e.closeHudPopovers();return}if(e.photoModeActive){e.togglePhotoMode(!1);return}if(e.sim.isVisitingNeighbor){e.exitVisitFromHud();return}e.rideCamUid=null,oe(e),e.closeSeedTray(),e.closePastureTray(),e.collapseBuildDock(),e.inspectSelection=null,e.sim.state.settings.cutawayMode&&(e.sim.state.settings.cutawayMode=!1),e.refreshAll()}else r.key===" "&&(e.rideCamUid=null,we(e.cam,18,24.5),e.refreshFloatingBanner())}})}function Yo(e,t){e.photoModeActive=typeof t=="boolean"?t:!e.photoModeActive,typeof document<"u"&&(document.body.dataset.photoMode=e.photoModeActive?"true":"false");const i=e.sim.isVisitingNeighbor;e.root.querySelector("#hudFrameTop").classList.toggle("hidden",e.photoModeActive),e.root.querySelector("#bottomDockWrap").classList.toggle("hidden",e.photoModeActive||i),e.root.querySelector("#tsCornerLeft")?.classList.toggle("hidden",e.photoModeActive||i);const s=!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive,n=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen;e.root.querySelector("#tsCornerRight")?.classList.toggle("hidden",e.photoModeActive||i||s||n),e.root.querySelector("#visitorDockBar")?.classList.toggle("hidden",e.photoModeActive||!i),e.root.querySelector("#inspectorPanel")?.classList.toggle("hidden",e.photoModeActive||!e.inspectSelection),e.root.querySelector("#minimapWrap").classList.toggle("hidden",e.photoModeActive||!e.minimapHudVisible),e.root.querySelector("#btnToggleMinimapHud")?.setAttribute("aria-pressed",String(e.minimapHudVisible)),e.root.querySelector("#photoModeBar").classList.toggle("hidden",!e.photoModeActive),Sa(e),$a(e),Vt(e),e.renderTutorialCoach()}function Ni(e){return e.photoModeActive?!1:!!e.inspectSelection||e.seedTrayOpen&&!!e.pendingSowPlotUid||e.pastureTrayOpen&&!!e.pendingStockPastureUid}function Zo(e,t){e.hudRolledUp=t!==void 0?t:!e.hudRolledUp,e.hudRolledUp&&(Tt(e),Ze(e),e.closeSeedTray(),e.closePastureTray()),Vt(e)}function Vt(e){const t=e.root.querySelector(".hud-shell-root");if(!t)return;const i=Ni(e),s=e.hudRolledUp&&!e.photoModeActive&&!i,n=e.sim.isVisitingNeighbor,a=!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive,p=!e.photoModeActive&&!n&&(e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen);t.classList.toggle("hud-building-focus",i),t.classList.toggle("hud-compact-rolled",s),t.classList.toggle("hud-sheet-or-tray-open",p),e.root.querySelector("#tsCornerRight")?.classList.toggle("hidden",e.photoModeActive||n||a||p);const o=e.root.querySelector("#btnToggleHudRollup");o&&(o.setAttribute("aria-pressed",String(e.hudRolledUp)),o.dataset.active=String(e.hudRolledUp),o.title=e.hudRolledUp?"Mở rộng lại các thanh HUD quanh màn hình (Phím H)":"Cuộn gọn các thanh HUD quanh màn hình để nhìn thoáng nông trại (Phím H)");const l=e.root.querySelector("#svgHudRollupChevron");l&&l.setAttribute("d",e.hudRolledUp?"M13.5 19.5 L18 24 L22.5 19.5":"M13.5 23 L18 18.5 L22.5 23");const g=e.root.querySelector("#btnManageToggleHudRollup");g&&(g.textContent=e.hudRolledUp?"Mở HUD":"Ẩn HUD",g.setAttribute("aria-pressed",String(e.hudRolledUp)));const S=e.root.querySelector("#btnHudRoundOrb");S&&(S.classList.toggle("hidden",!e.hudRolledUp||e.photoModeActive||i),S.setAttribute("aria-pressed",String(e.hudRolledUp)),S.dataset.rolled=String(e.hudRolledUp));const v=e.root.querySelector("#lblHudRoundOrbTag");v&&(v.textContent="Hiện HUD");const R=e.root.querySelector("#svgRoundOrbChevron");R&&R.setAttribute("d",e.hudRolledUp?"M16 19.8 L20 23.8 L24 19.8":"M16 23.2 L20 19.2 L24 23.2"),i&&(Tt(e),Ze(e),e.root.querySelector("#bottomDockWrap")?.classList.remove("ts-dock-open"),e.root.querySelector("#buildDrawer")?.classList.add("hidden"),e.root.querySelector("#buildDrawerSwipeBar")?.classList.add("hidden"),e.root.querySelector("#decorCollectionFilterBar")?.classList.add("hidden"),e.root.querySelector("#secondaryMapToolsBar")?.classList.add("hidden"))}function Tt(e){const t=e.manageMenuOpen||e.weatherPopoverOpen;e.manageMenuOpen=!1,e.weatherPopoverOpen=!1;const i=e.root.querySelector("#managePopoverMenu"),s=e.root.querySelector("#weatherPopoverMenu"),n=e.root.querySelector("#btnToggleManageMenu"),a=e.root.querySelector("#lblClock");i?.classList.add("hidden"),s?.classList.add("hidden"),n&&(n.setAttribute("aria-expanded","false"),n.setAttribute("data-active","false")),a&&a.setAttribute("aria-expanded","false"),t&&e.renderTutorialCoach()}function Ze(e){e.buildSheetOpen=!1,e.activeCategory=null,e.christmasTabActive=!1,e.mapToolsExpanded=!1}function _i(e){return e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen}function Oi(e){Ze(e),e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.activeSeedCropId=null,e.pastureTrayOpen=!1,e.pendingStockPastureUid=null,e.activePastureAnimalId=null}let We=null;function Fi(){const e=typeof getComputedStyle=="function"&&typeof document<"u"?getComputedStyle(document.documentElement):null,t=p=>{if(!e)return 0;const o=e.getPropertyValue(p).trim();if(!o||o.includes("env(")||o.includes("var(")||o.includes("calc(")||o.includes("max("))return 0;const l=Number.parseFloat(o);return Number.isFinite(l)?l:0};let i=t("--host-inset-top"),s=t("--host-inset-right"),n=Math.max(t("--host-inset-bottom"),t("--hpvn-safe-bottom"),t("--hpvn-dock")),a=t("--host-inset-left");if(typeof document<"u"&&document.body&&typeof getComputedStyle=="function"){(!We||!We.isConnected)&&(We=document.createElement("div"),We.setAttribute("aria-hidden","true"),We.style.cssText=["position:fixed","inset:0","width:0","height:0","visibility:hidden","pointer-events:none","box-sizing:content-box","padding-top:max(0px, var(--host-inset-top, 0px))","padding-right:max(0px, var(--host-inset-right, 0px))","padding-bottom:max(0px, var(--host-inset-bottom, 0px), var(--hpvn-safe-bottom, 0px), var(--hpvn-dock, 0px))","padding-left:max(0px, var(--host-inset-left, 0px))"].join(";"),document.body.appendChild(We));const p=getComputedStyle(We),o=Number.parseFloat(p.paddingTop),l=Number.parseFloat(p.paddingRight),g=Number.parseFloat(p.paddingBottom),S=Number.parseFloat(p.paddingLeft);Number.isFinite(o)&&(i=Math.max(i,o)),Number.isFinite(l)&&(s=Math.max(s,l)),Number.isFinite(g)&&(n=Math.max(n,g)),Number.isFinite(S)&&(a=Math.max(a,S))}return{top:Math.max(8,i),right:Math.max(8,s),bottom:Math.max(8,n),left:Math.max(8,a)}}function va(e,t,i,s){if(!t&&!s||!i)return;const n=s??t?.getBoundingClientRect(),a=e.root.querySelector("#btnToggleManageMenu")??e.root.querySelector("#btnManageMenu"),o=!!(n&&(n.width>0||n.height>0||n.right>0||n.bottom>0))?n:a?.getBoundingClientRect()??n,l=Fi(),g=l.top,S=l.right,v=l.left,R=l.bottom,r=Math.min(window.innerWidth-v-S,Math.max(248,i.offsetWidth||336)),y=Math.min(i.offsetHeight||420,window.innerHeight-g-R),L=o.left<window.innerWidth*.5?o.left:o.right-r,H=Math.max(v,Math.min(L,window.innerWidth-r-S)),w=Math.max(g,Math.min(o.bottom+8,window.innerHeight-R-y));i.style.left=`${Math.round(H)}px`,i.style.top=`${Math.round(w)}px`}function Jo(e,t){if(e.sim.isVisitingNeighbor){Tt(e),e.showToast("🦉 Đang tham quan vườn bạn — hãy về vườn nhà để mở Menu Khu Vườn nhé!","🦉");return}const i=typeof t=="boolean"?t:!e.manageMenuOpen;if(Tt(e),!i)return;(_i(e)||e.inspectSelection)&&(Oi(e),e.inspectSelection=null,e.refreshAll()),e.manageMenuOpen=!0;const s=e.root.querySelector("#managePopoverMenu"),n=e.root.querySelector("#btnToggleManageMenu");s&&n&&(ws(e),s.classList.remove("hidden"),n.setAttribute("aria-expanded","true"),n.setAttribute("data-active","true"),va(e,n,s)),e.renderTutorialCoach()}function el(e,t){const i=typeof t=="boolean"?t:!e.weatherPopoverOpen,s=e.root.querySelector("#weatherPopoverMenu"),n=e.root.querySelector("#lblClock"),a=e.root.querySelector("#btnToggleManageMenu")??e.root.querySelector("#btnManageMenu"),o=!!n?.closest("#managePopoverMenu")&&a?a:n??a,l=o?o.getBoundingClientRect():null;Tt(e),i&&(e.weatherPopoverOpen=!0,s&&o&&(ha(e),s.classList.remove("hidden"),n?.setAttribute("aria-expanded","true"),va(e,o,s,l)),e.renderTutorialCoach())}function ha(e){const t=e.root.querySelector("#weatherPopoverMenu");if(!t)return;const i=Date.now(),s=e.sim.getCurrentWeather(i),n=e.sim.getWeatherForecast(4,i),a=e.sim.state.settings.weatherOverride==="auto";t.innerHTML=`
      <div class="hud-popover-title">
        <span>🌦️ Thời Tiết</span>
        <span class="weather-slot-meta">${a?"Tự động":"Khóa"}</span>
      </div>
      <div class="weather-current-banner">
        <div class="weather-current-head">${s.icon} ${d(s.labelVi)}</div>
        <div class="weather-current-buff">✨ ${d(s.buffVi)}</div>
      </div>
      
      <div class="weather-forecast-list">
        ${n.map((p,o)=>{const l=o===0?"Nay":`+${se(Math.max(1,p.startsInSec))}`;return`
              <div class="weather-slot-row ${o===0?"is-now":""}">
                <span>${p.icon} ${d(p.labelVi)}</span>
                <span class="weather-slot-meta">${d(l)}</span>
              </div>
            `}).join("")}
      </div>
    `}function Qs(e,t,i=!0){const s=t.toLocaleString("vi-VN");e.textContent=window.matchMedia("(max-width: 599px)").matches?Ia(t):s,i&&(e.title=`${s} Sickle`,e.closest("button")?.setAttribute("aria-label",`${s} Sickle — Chạm để chơi kiếm thêm Sickle`))}function Vi(e,t){const i=e.root.querySelector("#lblSickle");if(!i)return;if(e.sim.state.sandboxMode){e.galleonRollRaf&&(cancelAnimationFrame(e.galleonRollRaf),e.galleonRollRaf=0),i.textContent="∞",e.displayedSickle=t;return}const s=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(e.displayedSickle<0||s||Math.abs(t-e.displayedSickle)<=1){e.displayedSickle=t,Qs(i,Math.round(t));return}e.galleonRollRaf&&(cancelAnimationFrame(e.galleonRollRaf),e.galleonRollRaf=0);const n=e.displayedSickle,a=performance.now(),p=420,o=l=>{const g=Math.min(1,(l-a)/p),S=1-Math.pow(1-g,3),v=Math.round(n+(t-n)*S);e.displayedSickle=v,Qs(i,v,g>=1),g<1?e.galleonRollRaf=requestAnimationFrame(o):(e.displayedSickle=t,e.galleonRollRaf=0)};e.galleonRollRaf=requestAnimationFrame(o)}function tl(e,t,i,s,n){const a=e.root.querySelector(`[data-fly-target="${t}"]`),p=e.root.querySelector("#flyRewardLayer");if(!a||!p)return;const o=()=>{a.classList.remove("hud-chip-pulse"),a.offsetWidth,a.classList.add("hud-chip-pulse")};if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||e.photoModeActive){o(),e.sim.audio.playFlyTick(0);return}const l=a.getBoundingClientRect();if(l.width<=0&&l.height<=0)return;const g=l.left+l.width*.5,S=l.top+l.height*.5,v=typeof s=="number"&&Number.isFinite(s)?Math.max(24,Math.min(window.innerWidth-24,s)):window.innerWidth*.5,R=typeof n=="number"&&Number.isFinite(n)?Math.max(24,Math.min(window.innerHeight-24,n)):window.innerHeight*.54,r={galleons:"🪙",stars:"🌟",sand:"⏳",xp:"✨"},y=t==="stars"||t==="sand"?Math.min(5,Math.max(1,Math.round(i))):Math.min(7,Math.max(2,Math.ceil(Math.log2(Math.max(2,i)))));for(let L=0;L<y;L++){const H=document.createElement("div");H.className="fly-reward-token",H.dataset.kind=t,H.textContent=r[t],p.appendChild(H);const w=L/Math.max(1,y)*Math.PI*2+(Math.random()-.5)*.5,h=14+L%3*9,T=v+Math.cos(w)*h,E=R+Math.sin(w)*h*.7,b=(T+g)*.5+(L%2===0?-42:42),k=Math.min(E,S)-(48+L%3*18),_=560+L*48,A=L*52,c=H.animate([{transform:`translate3d(${T}px, ${E}px, 0) scale(0.55)`,opacity:.25,offset:0},{transform:`translate3d(${T}px, ${E-12}px, 0) scale(1.14)`,opacity:1,offset:.18},{transform:`translate3d(${b}px, ${k}px, 0) scale(1.04)`,opacity:1,offset:.58},{transform:`translate3d(${g}px, ${S}px, 0) scale(0.68)`,opacity:.92,offset:1}],{duration:_,delay:A,easing:"cubic-bezier(0.22, 0.88, 0.36, 1)",fill:"forwards"});c.onfinish=()=>{H.remove(),o(),e.sim.audio.playFlyTick(L)}}}function ls(e,t=""){const i=e.trim();return i.replace(/^(?:[\p{Extended_Pictographic}\p{Emoji_Modifier}\uFE0F\u200D]|\s)+/u,"")||i}const Gi=1200,Fe=[];let Xs=0,Qt=0,It=null;function Ne(e,t,i="🦉"){const s=ls(t,i);if(s){if(It?.isConnected&&It.dataset.msg===s)return fa(It);s!==Fe[Fe.length-1]&&(Fe.length>=3&&Fe.shift(),Fe.push(s),rs(e))}}let Ys=0;function fa(e,t){window.clearTimeout(Ys),Ys=window.setTimeout(()=>{const i=t??e.parentElement;e.remove();const s=i;if(s&&!s.childElementCount&&typeof s.hidePopover=="function")try{s.matches(":popover-open")&&s.hidePopover()}catch{}},3500)}function zi(e){const t=e.root.querySelector("#toastStack")??(typeof document<"u"?document.getElementById("toastStack"):null);if(!t)return null;const i=Array.from(e.root.querySelectorAll("dialog[open]")),s=i.length>0?i[i.length-1]:null;return s?t.parentElement!==s&&(s.appendChild(t),s.addEventListener("close",()=>{const n=Array.from(e.root.querySelectorAll("dialog[open]")),a=n.length>0?n[n.length-1]:e.root;t.parentElement!==a&&a.appendChild(t)},{once:!0})):t.parentElement!==e.root&&e.root.appendChild(t),t}function rs(e){if(Qt)return;const t=zi(e);if(!t){Fe.length=0;return}const i=t.childElementCount?Xs+Gi-Date.now():0;if(i>0){Qt=window.setTimeout(()=>{Qt=0,rs(e)},i);return}const s=Fe.shift();if(!s)return;const n=document.createElement("div");n.className="parchment-dark owl-toast",n.dataset.msg=s,n.appendChild(document.createElement("span")).textContent=s,t.replaceChildren(n);const a=t;if(typeof a.showPopover=="function")try{t.hasAttribute("popover")||t.setAttribute("popover","manual"),t.matches(":popover-open")&&a.hidePopover?.(),a.showPopover()}catch{}It=n,Xs=Date.now(),fa(n,t),Fe.length&&rs(e)}function sl(e,t){const i=Math.max(1,Math.round(t.awaySeconds/60)),s=e.root.querySelector("#offlineDialogContent");s.innerHTML=`
      <dl class="hs-rows">
        <div><dt>Vắng mặt</dt><dd>${i.toLocaleString("vi-VN")} phút</dd></div>
        <div><dt>Sickle</dt><dd>+${t.galleonsEarned.toLocaleString("vi-VN")} Sickle</dd></div>
        <div><dt>XP</dt><dd>+${t.xpEarned.toLocaleString("vi-VN")}</dd></div>
        <div><dt>Công trình xong</dt><dd>${t.buildingsFinished}</dd></div>
      </dl>
      <form method="dialog" class="hs-dlg-actions"><button type="submit" class="brass-btn gold-cta">Nhận</button></form>
    `,e.root.querySelector("#offlineDialog").showModal()}function Sa(e){const t=e.root.querySelector("#floatingModeBanner"),i=e.root.querySelector("#floatingBannerText"),s=e.root.querySelector("#btnFloatingAutoPlace"),n=e.root.querySelector("#btnFloatingSecondary"),a=e.root.querySelector("#btnFloatingSwap"),p=e.root.querySelector("#btnFloatingExit");if(e.root.classList.toggle("is-pincer-mode",e.pincerActive&&!e.photoModeActive),!(!t||!i||!n||!a||!p)){if(s?.classList.add("hidden"),a.classList.add("hidden"),p.classList.add("gold-cta"),e.photoModeActive){t.classList.add("hidden");return}if(e.rideCamUid){const o=e.sim.state.buildings.find(g=>g.uid===e.rideCamUid),l=o?J(o.itemId):void 0;if(!o||!l)e.rideCamUid=null;else{t.classList.remove("hidden"),i.textContent=`🎥 ${l.name}${e.rideCamSpeedText?` • ${e.rideCamSpeedText}`:""}`,n.textContent="🧭 90°",n.classList.remove("hidden"),p.textContent="✕";return}}if(e.pincerActive){t.classList.remove("hidden"),i.textContent=e.pincerPicked?`🤏 Đang gắp ${e.pincerPicked.label} — Chạm ô để thả`:"🤏 Điều phối nhân sự — Chạm ô để thả • Esc hủy",n.classList.add("hidden"),p.textContent="✕";return}if(e.quickStashBrushActive){t.classList.remove("hidden"),i.textContent="📦 Cất 1 chạm — Chạm công trình/trang trí để cất vào Kho (0 Sickle)",n.classList.add("hidden"),p.textContent="✕";return}if(e.moveModeActive){if(t.classList.remove("hidden"),e.movingBuildingUid){const o=e.sim.state.buildings.find(g=>g.uid===e.movingBuildingUid),l=o?J(o.itemId):void 0;i.textContent=`✋ ${l?.name??"Dời chỗ"}`,n.textContent=`🔄 ${e.rotation*90}°`,n.classList.remove("hidden"),p.textContent="✕"}else i.textContent="✋ Chọn công trình để dời",n.classList.add("hidden"),p.textContent="✕";return}if(e.bulldozerActive){t.classList.remove("hidden"),i.textContent="🧹 Phá dỡ",n.classList.add("hidden"),p.textContent="✕";return}if(e.selectedCatalogItem&&!e.buildSheetOpen&&!e.activeCategory){const o=e.selectedCatalogItem,l=o.category!=="path"&&o.category!=="terrain"&&!o.isFarmlandPlot&&!o.connectableGroup&&!o.isZooFence,g=o.category!=="path"&&o.category!=="terrain"&&!o.isCoasterTrackPiece&&!o.isZooFence&&!o.elevationDelta,S=e.sim.getEffectiveItemStarCost(o),v=S>0?`🌟 ${S}`:o.cost===0?"0 Sickle":`${o.cost.toLocaleString("vi-VN")} Sickle`;t.classList.remove("hidden"),i.textContent=`🏗️ ${o.name} • ${v}`,g&&s&&(s.textContent="⚡ Đặt Ngay",s.classList.remove("hidden"),p.classList.remove("gold-cta")),l?(n.textContent=`🔄 ${e.rotation*90}°`,n.classList.remove("hidden")):n.classList.add("hidden"),a.textContent="📦 Đổi",a.classList.remove("hidden"),p.textContent="✕";return}if(e.activeSeedCropId&&!e.seedTrayOpen){const o=ue[e.activeSeedCropId],l=e.sim.getSeedCount(e.activeSeedCropId);t.classList.remove("hidden"),i.textContent=`🌱 ${o.emoji} ${o.name} (${l})`,n.textContent="🌱 Đổi",n.classList.remove("hidden"),p.textContent="✕";return}if(e.activePastureAnimalId&&!e.pastureTrayOpen){const o=Re[e.activePastureAnimalId];t.classList.remove("hidden"),i.textContent=`🐾 ${o.emoji} ${o.name} (${o.cost.toLocaleString("vi-VN")} Sickle)`,n.textContent="🐾 Đổi",n.classList.remove("hidden"),p.textContent="✕";return}if(e.sim.strollModeActive&&!e.sim.isVisitingNeighbor){t.classList.remove("hidden"),i.textContent="🧙 Đi dạo · Chạm đường hoặc WASD",n.textContent="🪄 Chăm quanh",n.classList.remove("hidden"),a.textContent="✨ Đổi áo",a.classList.remove("hidden"),p.textContent="✕";return}if(e.sim.state.settings.cutawayMode){t.classList.remove("hidden"),i.textContent="👁️ Nhìn xuyên",n.classList.add("hidden"),p.textContent="✕";return}t.classList.add("hidden")}}function $a(e){const t=e.root.querySelector("#touchConfirmBar"),i=e.root.querySelector("#lblTouchConfirm"),s=e.root.querySelector("#btnTouchRotate"),n=e.root.querySelector("#btnTouchStash");if(!t||!i)return;if(e.photoModeActive||!e.pendingTouchTile){t.classList.add("hidden");return}const a=e.selectedCatalogItem??(e.moveModeActive&&e.movingBuildingUid?J(e.sim.state.buildings.find(l=>l.uid===e.movingBuildingUid)?.itemId??"")??null:null),p=!!(a&&a.category!=="path"&&a.category!=="terrain"&&!a.isFarmlandPlot&&!a.connectableGroup&&!a.isZooFence),o=!!(e.moveModeActive&&e.movingBuildingUid&&e.sim.canStashBuilding(e.movingBuildingUid));s?.classList.toggle("hidden",!p),n?.classList.toggle("hidden",!o),t.classList.remove("hidden"),i.textContent=`📍 ${e.pendingTouchTile.label}`}function Ui(e){const t=e.root.querySelector("#yuleEventBanner"),i=e.root.querySelector("#yuleEventBannerTitle"),s=e.root.querySelector("#yuleEventBannerTask"),n=e.root.querySelector("#yuleEventBannerProgress");if(!t||!i||!s||!n)return;const a=e.sim.getYuleEventStatus();if(e.photoModeActive||e.sim.isVisitingNeighbor||!a.active||!a.dayDef){t.classList.add("hidden");return}const p=a.dayDef.main,o=e.sim.getYuleTaskProgress(p.id),l=e.sim.getYuleTaskTarget(p.id),g=a.claimedMainDays.includes(a.day);i.textContent=`🎄 Yule • Ngày ${a.day}/36`,s.textContent=g?"Đã nhận phần thưởng":p.titleVi,n.textContent=g?"✓":`${Math.min(o,l)}/${l}`,t.classList.remove("hidden")}function ji(e){const t=e.sim.getYuleEventStatus();if(!t.active||!t.dayDef||e.photoModeActive||e.sim.isVisitingNeighbor){e.yuleReadySig="";return}const s=[t.dayDef.main,...t.dayDef.side].filter(a=>!(a===t.dayDef.main?t.claimedMainDays.includes(t.day):t.claimedSideTaskIds.includes(a.id))&&e.sim.getYuleTaskProgress(a.id)>=a.amount);if(s.length===0){e.yuleReadySig="";return}const n=s.map(a=>a.id).join("|");e.yuleReadySig!==n&&(e.yuleReadySig=n,e.showToast(`🎄 Yule: ${s.length} nhiệm vụ sẵn sàng — mở bảng Nhiệm Vụ để nhận!`,"🎄"))}function ft(e){const t=e.sim.isVisitingNeighbor;t&&(oe(e),e.inspectSelection=null,e.seedTrayOpen=!1,e.activeSeedCropId=null,e.pendingSowPlotUid=null,e.pastureTrayOpen=!1,e.activePastureAnimalId=null,e.pendingStockPastureUid=null),Ki(e),Ui(e),ji(e),Qi(e),cs(e),e.renderSeedTray(),e.renderPastureTray(),e.renderVisitorDockBar(),e.root.querySelector("#bottomDockWrap")?.classList.toggle("hidden",e.photoModeActive||t),e.root.querySelector("#tsCornerLeft")?.classList.toggle("hidden",e.photoModeActive||t);const i=!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive,s=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded||e.seedTrayOpen||e.pastureTrayOpen;e.root.querySelector("#tsCornerRight")?.classList.toggle("hidden",e.photoModeActive||t||i||s),e.root.querySelector("#btnOpenSeedSilo")?.classList.toggle("hidden",t),e.root.querySelector("#btnOpenPastureTray")?.classList.toggle("hidden",t),e.root.querySelector("#btnOpenHarvestFeast")?.classList.toggle("hidden",t),e.refreshHarvestFeastBadges(),ws(e),e.root.querySelector("#harvestFeastDialog")?.open&&e.renderHarvestFeastDialog(),document.activeElement?.id!=="inpBuildingPrice"&&e.renderInspector(),Sa(e),$a(e),Vt(e),e.renderTutorialCoach()}function Wi(e){const t=new Date,i=String(t.getHours()).padStart(2,"0"),s=String(t.getMinutes()).padStart(2,"0");e.sim.getRealTimePeriod(t);const n=e.sim.getCurrentWeather(t.getTime()),a=e.root.querySelector("#lblClock");if(a){const r=`${i}:${s}|${e.sim.simSpeed}|${n.labelVi}`;if(a.dataset.clockSig!==r){a.dataset.clockSig=r;const y=e.sim.simSpeed===2?' <span class="speed-mini-tag">2×</span>':"";a.innerHTML=`<span>${i}:${s}</span>${y}`,a.setAttribute("aria-label",`${i}:${s} · ${n.labelVi}`),a.title=n.labelVi}}e.weatherPopoverOpen&&ha(e);const p=e.sim.getActiveFestival(t),o=typeof e.sim.isWinterMainMapActive=="function"&&e.sim.isWinterMainMapActive();if(typeof document<"u"){const r=e.sim.isYuleVisualThemeActive(t)||o?"true":"false";document.documentElement.dataset.yuleTheme!==r&&(document.documentElement.dataset.yuleTheme=r)}const l=e.root.querySelector("#lblFestival");l&&(p==="lunar_tet"?(l.classList.remove("hidden"),l.textContent="🏮 Tết Việt +15% 🪙"):p==="mid_autumn"?(l.classList.remove("hidden"),l.textContent="🥮 Trung Thu +Hoa"):p==="halloween"?(l.classList.remove("hidden"),l.textContent="🎃 +35% XP"):p==="christmas"?(l.classList.remove("hidden"),l.textContent="🎄 Giáng Sinh +25% 🪙"):p==="quidditch_cup"&&!o?(l.classList.remove("hidden"),l.textContent="🏆 Quidditch +Cúp"):o?(l.classList.remove("hidden"),l.textContent="🎄 Đồi Tuyết Giáng Sinh"):l.classList.add("hidden")),e.sim.tickMatch3Hearts(Date.now());const g=e.sim.state,S=e.root.querySelector("#lblPuzzleHearts");if(S&&g.match3)if(g.sandboxMode)S.textContent="∞";else if(g.match3.hearts>=Nt)S.textContent=`${g.match3.hearts}/${Nt}`;else{const r=Math.max(0,Math.ceil((g.match3.nextHeartAt-Date.now())/1e3)),y=Math.floor(r/60),L=String(r%60).padStart(2,"0");S.textContent=`${g.match3.hearts} (${y}:${L})`}const v=e.root.querySelector("#btnHudActiveBuilds"),R=e.root.querySelector("#lblActiveBuilds");if(v&&R){const r=e.sim.getActiveConstructions(Date.now());if(r.length===0)v.classList.add("hidden");else{v.classList.remove("hidden");const y=Math.max(1,Math.ceil((r[0].constructEndsAt-Date.now())/1e3));R.textContent=String(r.length),v.title=`Đang xây (${se(y)})`}}}function Ki(e){const t=e.sim.state,i=e.sim.getRequiredLevelTrial(),s=Math.max(0,t.xp)%gt,n=Math.max(6,Math.min(100,s/gt*100));e.root.querySelector("#lblLevelNum").textContent=String(t.level),e.root.querySelector("#lblTitle").textContent=(e.sim.isHeadmasterPreview?"🔮 [Xem Thử] ":"")+hs(t.level),e.root.querySelector("#barXpFill").style.width=`${n}%`,e.root.querySelector("#xpBarShell")?.classList.remove("trial-waiting");const p=e.root.querySelector("#lblParkRibbonName");if(p){const W=e.sim.getActiveVisitingNeighbor();p.textContent=W?`🚂 Thăm: ${W.avatarEmoji} ${W.parkName}`:t.parkName||"Trang Trại Hang Sóc"}e.refreshNeighborBadges();const o=e.sim.getWinsProgressForCurrentLevel(),l=e.sim.getTotalTowerClearedStages(),g=t.level>=Le?100:Math.min(100,Math.max(8,Math.round(o.current/Math.max(1,o.required)*100))),S=e.root.querySelector("#btnOpenRoadmap");S&&(S.style.setProperty("--hg-lvl-pct",String(g)),S.title=t.level>=Le?`👑 Cấp Tối Đa ${Le} • Rương XP: ${s}/${gt} • Tháp 6 Môn: ${l.cleared.toLocaleString("vi-VN")}/${l.total.toLocaleString("vi-VN")} Màn`:`Cấp ${t.level} → ${t.level+1}: Đã thắng ${o.current}/${o.required} màn • Rương XP: ${s}/${gt}`);const v=e.root.querySelector("#barLevelTopFill");v&&(v.style.width=`${g}%`,v.parentElement&&(v.parentElement.title=t.level>=Le?`👑 Đã đạt Cấp Tối Đa ${Le} • Tháp 6 Môn: ${l.cleared.toLocaleString("vi-VN")}/${l.total.toLocaleString("vi-VN")} Màn`:`Cấp Giải Đố ${t.level} → ${t.level+1}: Đã thắng ${o.current}/${o.required} màn mới • Tháp 6 Môn: ${l.cleared.toLocaleString("vi-VN")}/${l.total.toLocaleString("vi-VN")} Màn`));const R=e.root.querySelector("#lblXpFraction");R&&(R.textContent=`🎁 ${s}/${gt}`);const r=e.sim.ensureFarmBarn(),y=e.sim.getBarnTotalUsed(),L=e.root.querySelector("#lblStorageBarn");L&&(L.textContent=`${y}/${r.capacity}`),Vi(e,t.galleons);const H=t.sandboxMode?"∞":String(t.match3?.stars??0),w=e.root.querySelector("#lblPuzzleStars");w&&t.match3&&(w.textContent=H);const h=e.root.querySelector("#lblHudHubStars");h&&(h.textContent=H);const T=e.root.querySelector("#lblHudHubTrial");T&&(t.level>=Le||t.sandboxMode||e.sim.isHeadmasterPreview||!i?T.textContent=`🌟 ${l.cleared}/${l.total}`:T.textContent=`🔥 ${i.icon} ${o.current}/${o.required}`),e.root.querySelector("#btnHudMinigameHub")?.classList.remove("trial-urgent");const E=e.sim.getDisciplineStageInfo("match3"),b=e.sim.getLastPlayedMinigame(),k=b==="farm"?i?.kind??"match3":b;let _="🍬 Bùa Gặt",A="/game/trang-trai-hang-soc/sprites/m3_farm_pinwheel.webp",c=E.isMaxed?`👑 ${E.maxStage}`:`Màn ${E.currentStage}`;if(k==="caro"){const W=e.sim.getDisciplineStageInfo("caro");_="🧨 Dò Mìn",A="/game/trang-trai-hang-soc/paintings/mines_flag.webp?v=flag1",c=W.isMaxed?`👑 ${Be}`:`Màn ${W.currentStage}`}else if(k==="sudoku"){const W=e.sim.getDisciplineStageInfo("sudoku");_="🔢 Số Học",A="/game/trang-trai-hang-soc/sprites/m3_piece_scroll.webp",c=W.isMaxed?`👑 ${Be}`:`Màn ${W.currentStage}`}else if(k==="blocks"){const W=e.sim.getDisciplineStageInfo("blocks");_="🦄 Sinh Vật",A="/game/trang-trai-hang-soc/sprites/beast_niffler.webp",c=W.isMaxed?`👑 ${Be}`:`Màn ${W.currentStage}`}else if(k==="chess"){const W=e.sim.getDisciplineStageInfo("chess");_="🎯 Bắn Cá",A="/game/trang-trai-hang-soc/paintings/plimpy_icon.webp?v=sea2",c=W.isMaxed?`👑 ${Be}`:`Màn ${W.currentStage}`}else if(k==="jigsaw"){const W=e.sim.getDisciplineStageInfo("jigsaw");_="🧩 Tranh Ghép",A="/game/trang-trai-hang-soc/sprites/ui_icon_jigsaw.webp",c=W.isMaxed?`👑 ${Be}`:`Màn ${W.currentStage}`}else if(k==="block_blast"){const W=e.sim.getBonusArcadeRecord("block_blast"),X=Math.max(1,Math.min(Pe,W.unlockedStage));_="🧱 Khảm Ngọc",A="/game/trang-trai-hang-soc/sprites/res_brick.webp",c=X>=Pe?`👑 ${Pe}`:`Màn ${X}`}else if(k==="pvz"){const W=e.sim.getBonusArcadeRecord("pvz"),X=Math.max(1,Math.min(Pe,W.unlockedStage));_="🌱 Vườn Thủ",A="/game/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp",c=X>=Pe?`👑 ${Pe}`:`Màn ${X}`}else if(k==="bubble_shooter"){const W=e.sim.getBonusArcadeRecord("bubble_shooter"),X=Math.max(1,Math.min(Pe,W.unlockedStage));_="🫧 Bắn Bóng",A="/game/trang-trai-hang-soc/paintings/bubble-shooter/orb_rainbow.webp",c=X>=Pe?`👑 ${Pe}`:`Màn ${X}`}else k==="seedquiz"&&(_="🪄 Thần Chú",A="/game/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp",c="Ôn Tập");const f=e.root.querySelector("#imgCornerPlayIcon");f&&f.getAttribute("src")!==A&&f.setAttribute("src",A);const m=ls(_),M=ls(c.replace("👑","Màn"));let B=0;if(!t.sandboxMode&&k==="match3"&&t.level<Le){const W=t.match3?.stars??0,X=new Set(t.buildings.map(ce=>ce.itemId)),re=new Set(t.unlockedZones);for(const ce of Qe){if(re.has(ce.id)||t.level<ce.unlockLevel)continue;const ge=fs(ce)-W;ge>=1&&ge<=25&&(B===0||ge<B)&&(B=ge)}for(const ce of nt){if(ce.isThemeParkLegacy||X.has(ce.id)||!e.sim.isCatalogItemUnlocked(ce))continue;const ge=e.sim.getEffectiveItemStarCost(ce),qe=ge-W;ge>0&&qe>=1&&qe<=25&&(B===0||qe<B)&&(B=qe)}}const q=t.level>=Le?`Cấp ${Le}`:B>0?`Cần +${B} Sao`:`${o.current}/${o.required} màn`,z=t.level>=Le?`Cấp ${Le}`:B>0?`Cần thêm ${B} Sao · Lên cấp ${t.level+1}: ${o.current}/${o.required} màn`:`Lên cấp ${t.level+1}: ${o.current}/${o.required} màn`,V=e.root.querySelector("#badgeCornerPlayBonus");V&&(V.textContent=m,V.classList.remove("hidden"));const u=e.root.querySelector("#lblCornerPlayStage");u&&(u.textContent=M);const D=e.root.querySelector("#lblCornerPlaySub");D&&(D.textContent=q);const C=e.root.querySelector("#btnCornerPlayPuzzle");if(C){const W=`Chơi tiếp ${m} — ${M} · ${z}`;C.title=W,C.setAttribute("aria-label",W)}e.root.querySelectorAll("[data-switch-minigame]").forEach(W=>{const X=W.dataset.switchMinigame===k;W.dataset.active=String(X),X?W.setAttribute("aria-current","true"):W.removeAttribute("aria-current")});const P=e.root.querySelector("#badgeBuildReadyCount");if(P){const W=new Set(t.buildings.map(ce=>ce.itemId)),X=t.sandboxMode?999:t.match3?.stars??0,re=nt.filter(ce=>{if(ce.isThemeParkLegacy)return!1;const ge=e.sim.getEffectiveItemStarCost(ce);return ge<=0||!e.sim.isCatalogItemUnlocked(ce)?!1:!W.has(ce.id)&&X>=ge}).length;re>0&&!e.sim.isHeadmasterPreview?(P.textContent=String(re),P.classList.remove("hidden")):P.classList.add("hidden"),P.closest("button")?.setAttribute("aria-label",re>0&&!e.sim.isHeadmasterPreview?`Xây Dựng · ${re} bản vẽ đủ sao`:"Xây Dựng")}const $=e.root.querySelector("#lblMatch3Lv");$&&t.match3&&($.textContent=E.isMaxed?`👑${E.maxStage}`:`${E.currentStage}/${E.maxStage}`);const F=e.root.querySelector("#lblArcadeTowerLv");if(F){const W=Math.max(0,l.cleared-E.clearedStages),X=Be*5;F.textContent=W>=X?`👑${X}`:`${W}/${X}`}e.root.querySelector("#lblSand").textContent=t.sandboxMode?"∞":String(t.timeSand),e.root.querySelector("#lblWonder").textContent=e.sim.getParkWonderScore().toFixed(1);const O=e.sim.getActiveStoryQuest(),G=e.sim.getReadyOwlOrdersCount(),U=e.sim.getGardenQuestSummary(),x=(O?.completed?1:0)+U.readyCount+t.owlQuests.filter(W=>W.completed&&!W.claimed).length+t.dailyQuests.filter(W=>W.completed&&!W.claimed).length,N=G+x,I=N>0?N:r.owlOrders.length,j=e.root.querySelector("#badgeQuestCount");I>0?(j.textContent=String(I),j.classList.toggle("is-ready-green",G>0),j.classList.remove("hidden")):j.classList.add("hidden"),j.closest("button")?.setAttribute("aria-label",N>0?`Đơn Hàng Cú & Nhiệm Vụ · ${N} xong`:I>0?`Đơn Hàng Cú & Nhiệm Vụ · ${I} đơn`:"Đơn Hàng Cú & Nhiệm Vụ");const Q=e.sim.ensureMarketFairState().deals.filter(W=>!W.claimed&&(t.sandboxMode||e.sim.getFarmItemCount(W.inputItemId)>=W.inputQty)).length,Y=t.supply.cargoCrates.filter(W=>e.sim.getCargoCrateStockInfo(W).canFulfill).length+Q,ae=e.root.querySelector("#badgeWorkshopCount");ae&&(Y>0?(ae.textContent=String(Y),ae.classList.remove("hidden")):ae.classList.add("hidden"));const ie=e.sim.getClaimableRetentionCount().total,pe=e.root.querySelector("#badgeCardCount");pe&&(ie>0?(pe.textContent=String(ie),pe.classList.remove("hidden")):pe.classList.add("hidden")),e.refreshSuitcaseBadge();const Se=la(t,e.sim.isHeadmasterPreview).eventsAndSocial,Te=e.root.querySelector("#badgeSuitcaseCount"),$e=Se&&Te&&!Te.classList.contains("hidden")?Math.max(0,Number.parseInt(Te.textContent||"0",10)||0):0,ve=Se?e.sim.getClaimableHarvestFeastCount():0,Ce=Dn(e.sim),he=Rn(e.sim),ze=Nn(_n(e.sim)),ke=(W,X)=>{const re=e.root.querySelector(W);re&&(X>0?(re.textContent=String(X),re.classList.remove("hidden")):re.classList.add("hidden"))};ke("#badgeProphetCount",Ce),ke("#badgeExpressCount",he),ke("#badgeDobbyCount",ze);const _e=e.root.querySelector("#badgeManageMenuDot");if(_e){const X=(Se?Y:0)+ie+ve+$e+Ce+he+(ze>0?1:0);X>0?(_e.textContent=String(X),_e.classList.remove("hidden")):_e.classList.add("hidden")}ws(e);const Ue=e.root.querySelector("#btnCycleHeatmap");if(Ue){const W=ht.find(re=>re.mode===e.sim.heatmapMode)??ht[0],X=e.sim.heatmapMode!=="none";Ue.textContent=W.label,Ue.dataset.active=String(X),Ue.setAttribute("aria-pressed",String(X))}Wi(e)}function ws(e){const t=e.sim.state,i=la(t,e.sim.isHeadmasterPreview),s=(t.match3?.hearts??Nt)>=Nt&&!t.sandboxMode;e.sim.getActiveConstructions(Date.now()).length>0,e.root.querySelector("#btnHudHeartChip")?.classList.toggle("hidden",s),e.root.querySelector("#btnOpenPuzzleArcade")?.classList.remove("hidden"),e.root.querySelector("#btnOpenSuitcase")?.classList.remove("hidden");const n=e.root.querySelector("#hgMenuNextUnlock"),a=e.root.querySelector("#hgMenuNextUnlockText");if(n)if(i.nextUnlock){const o=`✨ Cấp ${i.nextUnlock.unlockLevel} mở khóa: ${i.nextUnlock.titleVi}`;a?a.textContent=o:n.textContent=o,n.classList.remove("hidden")}else n.classList.add("hidden");if(e.root.querySelectorAll("[data-unlock-feature]")?.forEach(o=>{const l=o.dataset.unlockFeature;if(!l)return;const S=!rn(t,l,e.sim.isHeadmasterPreview),R=`Cấp ${o.dataset.unlockLevel||String(cn(l).unlockLevel)}`;o.classList.toggle("is-tier-preview",S),S?(o.dataset.unlockBadge=R,o.style&&(o.style.opacity="0.82")):(delete o.dataset.unlockBadge,o.style&&(o.style.opacity=""));const r=o.querySelector(".hg-tier-lock-pill");r&&(r.textContent=R,r.classList.toggle("hidden",!S))}),i.eventsAndSocial||(e.root.querySelector("#badgeFeastCount")?.classList.add("hidden"),e.root.querySelector("#badgeManageFeastCount")?.classList.add("hidden"),e.root.querySelector("#badgeNeighborCount")?.classList.add("hidden"),e.root.querySelector("#badgeManageNeighborCount")?.classList.add("hidden"),e.root.querySelector("#badgeSuitcaseCount")?.classList.add("hidden")),e.sim.isHeadmasterPreview&&e.minimapCollapsed){e.minimapCollapsed=!1,e.minimapHudVisible=!0,e.minimapCanvas?.classList.remove("hidden");const o=e.root.querySelector("#btnToggleMinimap");o&&(o.textContent="–",o.setAttribute("aria-expanded","true"))}}function Qi(e){const t=e.root.querySelector("#questTrackerBody");if(!t)return;const i=e.sim.state,s=e.sim.getRequiredLevelTrial();e.sim.isCurrentLevelTrialPassed(),e.sim.isWaitingOnLevelTrial();const n=e.sim.getActiveStoryQuest(),a=e.sim.getGardenQuestSummary(),p=[...a.quests].sort((l,g)=>Number(g.completed&&!g.claimed)-Number(l.completed&&!l.claimed)).slice(0,2);let o="";if(s&&!i.sandboxMode&&!e.sim.isHeadmasterPreview){const l=e.sim.getWinsProgressForCurrentLevel(),g=e.sim.getDisciplineStageInfo(s.kind);o+=`
        <div class="quest-card-mini trial-quest-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:12px;font-weight:700;">
            <span>🔥 ${s.icon} ${d(s.shortVi)} (${g.currentStage}/${g.maxStage}) • ${l.current}/${l.required}</span>
            <button type="button" data-open-trial="${s.kind}" class="brass-btn gold-cta" style="padding:3px 8px;font-size:12px;">
              ▶️ Chơi
            </button>
          </div>
        </div>
      `}if(n){const l=Math.min(100,Math.round(n.progress/Math.max(1,n.targetAmount)*100)),g=e.sim.getStoryAutoActionPreview();o+=`
        <div class="quest-card-mini" style="border-color:var(--brand-color);background:var(--quest-accent-bg);">
          <div style="font-size:12px;font-weight:700;color:var(--ink);">${d(n.giverEmoji)} ${d(n.title)}</div>
          <div class="quest-bar"><div class="quest-bar-fill" style="width:${l}%"></div></div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;flex-wrap:wrap;font-size:12px;font-weight:700;">
            <span>${Math.min(n.progress,n.targetAmount)}/${n.targetAmount}</span>
            ${n.completed?`<button type="button" data-claim="${d(n.id)}" class="brass-btn gold-cta" style="padding:3px 8px;font-size:12px;">🎁 +${n.rewardSickle} Sickle</button>`:`<button type="button" data-star-story="1" class="brass-btn gold-cta" style="padding:3px 8px;font-size:12px;" title="${d(g.longLabel)}">${d(g.shortLabel)}</button>`}
          </div>
        </div>
      `}if(a.dailyLimitReached)o+=`
        <div class="quest-card-mini" style="font-size:12px;font-weight:700;color:var(--ink-soft);">
          🌾 Làm Vườn: Đã xong ${a.dailyClaimed}/${a.dailyLimit} hôm nay · ⏳ 00:00
        </div>
      `;else for(const l of p){const g=Math.min(100,Math.round(l.progress/Math.max(1,l.targetAmount)*100));o+=`
          <div class="quest-card-mini">
            <div style="font-size:12px;font-weight:700;">${d(l.giverEmoji)} ${d(l.title)}</div>
            <div class="quest-bar"><div class="quest-bar-fill" style="width:${g}%"></div></div>
            <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;">
              <span>${Math.min(l.progress,l.targetAmount)}/${l.targetAmount}</span>
              ${l.completed?`<button type="button" data-claim="${d(l.id)}" class="brass-btn gold-cta" style="padding:3px 8px;font-size:12px;">🎁 Nhận</button>`:`<span>+${l.rewardSickle}🪙 +${l.rewardXp}⭐</span>`}
            </div>
          </div>
        `}t.innerHTML=o,t.querySelectorAll("[data-claim]").forEach(l=>{l.addEventListener("click",()=>{e.sim.claimQuest(l.dataset.claim)})}),t.querySelectorAll("[data-open-trial]").forEach(l=>{l.addEventListener("click",()=>{e.openTrialMinigame(l.dataset.openTrial)})}),t.querySelectorAll("[data-star-story]").forEach(l=>{l.addEventListener("click",()=>{const g=e.sim.completeStoryStepWithStar();e.handleStoryStepResult(g,!1)})})}function cs(e){const t=(u,D)=>{u&&(u.setAttribute("data-active",String(D)),u.setAttribute("aria-pressed",String(D)))},i=e.activeCategory==="decor"&&!!e.christmasTabActive;e.root.querySelectorAll("[data-cat]").forEach(u=>{const D=u.dataset.cat,C=D===e.activeCategory&&!(D==="decor"&&i);t(u,C)}),e.root.querySelectorAll("[data-decor-event]").forEach(u=>{t(u,i)}),t(e.root.querySelector("#btnMoveTool"),e.moveModeActive),t(e.root.querySelector("#btnBulldoze"),e.bulldozerActive);const s=e.root.querySelector("#btnRotate");if(s){const u=(e.rotation??0)*90;s.textContent=u>0?`🔄 Xoay ${u}°`:"🔄 Xoay"}const n=e.root.querySelector("#btnMenuRotateCam");if(n){const u=e.cam.viewRot??0;n.textContent=yt[u]}t(e.root.querySelector("#btnMenuCutaway"),!!e.sim.state.settings.cutawayMode),t(e.root.querySelector("#btnMenuGrid"),e.sim.state.settings.showGrid);const a=e.sim.isLayoutEditModeActive();t(e.root.querySelector("#btnToggleLayoutEdit"),a),t(e.root.querySelector("#btnMenuLayoutEdit"),a),t(e.root.querySelector("#btnMenuStrollMode"),e.sim.strollModeActive);const p=e.root.querySelector("#layoutEditBar");if(p){p.classList.toggle("hidden",!a||e.photoModeActive||e.sim.isVisitingNeighbor);const u=p.querySelector("#btnEditQuickStash");if(u){const O=!!e.quickStashBrushActive;u.classList.toggle("gold-cta",O),u.setAttribute("aria-pressed",String(O))}const D=p.querySelector("#btnEditOpenStash");if(D){const O=Object.values(e.sim.state.stashedDecorInventory??{}).reduce((G,U)=>G+(Number(U)||0),0);D.textContent=`🎒 Kho (${O})`}const C=p.querySelector("#btnEditUndo"),P=p.querySelector("#btnEditRedo"),$=!e.sim.isVisitingNeighbor&&(typeof e.sim.canUndoBuild=="function"?e.sim.canUndoBuild():!1),F=!e.sim.isVisitingNeighbor&&(typeof e.sim.canRedoBuild=="function"?e.sim.canRedoBuild():!1);C&&(C.disabled=!$),P&&(P.disabled=!F),p.querySelectorAll("[data-edit-preset]").forEach(O=>{const G=O.dataset.editPreset,U=e.sim.activePresetSlot===G,x=e.sim.state.layoutPresets?.[G],N=!!x;O.classList.toggle("gold-cta",U),O.setAttribute("aria-pressed",String(U));const I=G==="layout_1"?1:G==="layout_2"?2:3;O.textContent=N?`Bản ${I} ✓`:`Bản ${I}`,O.title=x?`${x.label} (${x.placements.length} công trình) — nhấn để áp dụng`:`Bản ${I} (chưa lưu) — nhấn để lưu bố cục hiện tại`})}const o=e.root.querySelector("#btnBuildUndo"),l=e.root.querySelector("#btnBuildRedo"),g=e.sim.isVisitingNeighbor||(typeof e.sim.canUndoBuild=="function"?!e.sim.canUndoBuild():!0),S=e.sim.isVisitingNeighbor||(typeof e.sim.canRedoBuild=="function"?!e.sim.canRedoBuild():!0);o&&o.setAttribute("aria-disabled",String(g)),l&&l.setAttribute("aria-disabled",String(S));const v=e.root.querySelector("#btnAccioAll");v&&(v.disabled=e.sim.isVisitingNeighbor);const R=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded,r=e.root.querySelector("#secondaryMapToolsBar");r&&r.classList.toggle("hidden",!R);const y=R||!!e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive;e.root.querySelector("#bottomDockWrap")?.classList.toggle("ts-dock-open",R),Vt(e),t(e.root.querySelector("#btnToggleBuildDock"),y);const H=e.root.querySelector("#buildDrawer"),w=e.root.querySelector("#buildDrawerSwipeBar"),h=e.root.querySelector("#decorCollectionFilterBar"),T=e.root.querySelector("#minimapWrap");if(!e.activeCategory||!Pt.includes(e.activeCategory)){e.activeCategory=null,e.drawerEdgeObserver?.disconnect(),e.drawerEdgeObserver=null,H.classList.add("hidden"),w?.classList.add("hidden"),h?.classList.add("hidden"),T.classList.toggle("hidden",e.photoModeActive||!e.minimapHudVisible);return}H.classList.remove("hidden"),H.dataset&&(H.dataset.christmasDrawer=String(i)),T.classList.add("hidden");const E=e.recentDecorIds??[],b=new Map(E.map((u,D)=>[u,D])),k=new Map;for(const u of e.sim.state.buildings)k.set(u.itemId,(k.get(u.itemId)??0)+1);let _=0;for(const u of Object.values(e.sim.state.tileOverrides))u?.zooFence&&_++;_>0&&k.set("burrow_stone_rune_fence",_);const A=nt.reduce((u,D)=>D.category==="decor"&&!D.isThemeParkLegacy&&Ie(D)?u+st(e.sim,D):u,0),c=nt.reduce((u,D)=>D.category==="decor"&&!D.isThemeParkLegacy&&!Ie(D)?u+st(e.sim,D):u,0);if(h)if(e.activeCategory==="decor"&&i){h.classList.remove("hidden");const u=E.filter($=>{const F=J($);return!!(F&&Ie(F))}).length,D=nt.filter($=>$.category==="decor"&&!$.isThemeParkLegacy&&Ie($)).length,C=e.activeChristmasFilter??"all",P=[{id:"all",label:`✨ Tất cả (${D})`},{id:"recent",label:u>0?`Gần đây (${u})`:"Gần đây"},{id:"stashed",label:A>0?`📦 Trong kho (${A})`:"📦 Trong kho"},{id:"vietnam_noel",label:"🏮 Noel Việt Nam"},{id:"yule_trees",label:"🌲 Cây tuyết"},{id:"yule_flowers",label:"🌺 Hoa đông"},{id:"modular",label:"❄️ Hàng rào"},{id:"landmarks",label:"🏰 Địa danh"},{id:"hogwarts_crests",label:"🦁 4 Nhà"},{id:"burrow",label:"Hang Sóc"},{id:"hogwarts",label:"🕯️ Dạ vũ"},{id:"hogsmeade",label:"🍺 Hogsmeade"},{id:"express",label:"🚂 Cú & Tàu"},{id:"creatures",label:"🦌 Sinh vật"},{id:"book_lore",label:"📖 Điển tích"}];h.innerHTML=P.map($=>{const F=C===$.id;return`<button type="button" role="tab" aria-selected="${F}" data-decor-filter="${$.id}" class="decor-filter-chip ${F?"active is-active":""}">${$.label}</button>`}).join(""),h.querySelectorAll("[data-decor-filter]").forEach($=>{$.addEventListener("click",()=>{e.activeChristmasFilter=$.dataset.decorFilter??"all",H.scrollLeft=0,cs(e)})})}else if(e.activeCategory==="decor"){h.classList.remove("hidden");const u=E.filter($=>{const F=J($);return!!(F&&F.category==="decor"&&F.id!=="farmland_plot"&&!Ie(F))}).length,C=["all","recent","stashed","nature","fences","lights","landmarks"].includes(e.activeDecorFilter)?e.activeDecorFilter:"all",P=[{id:"all",label:"✨ Tất cả"},{id:"recent",label:u>0?`Gần đây (${u})`:"Gần đây"},{id:"stashed",label:c>0?`📦 Trong kho (${c})`:"📦 Trong kho"},{id:"nature",label:"🌿 Cây & Hoa"},{id:"fences",label:"🚧 Rào & Cổng"},{id:"lights",label:"🕯️ Đèn & Ghế"},{id:"landmarks",label:"⛲ Tiểu cảnh"}];h.innerHTML=P.map($=>{const F=C===$.id;return`<button type="button" role="tab" aria-selected="${F}" data-decor-filter="${$.id}" class="decor-filter-chip ${F?"active is-active":""}">${$.label}</button>`}).join(""),h.querySelectorAll("[data-decor-filter]").forEach($=>{$.addEventListener("click",()=>{e.activeDecorFilter=$.dataset.decorFilter??"all",H.scrollLeft=0,cs(e)})})}else h.classList.add("hidden");const f=e.activeCategory==="decor"&&(i?(e.activeChristmasFilter??"all")==="recent":e.activeDecorFilter==="recent"),m=e.activeCategory==="decor"&&(i?(e.activeChristmasFilter??"all")==="stashed":e.activeDecorFilter==="stashed"),M=["farmland_plot","burrow_animal_pasture","burrow_flower_garden","burrow_chicken_coop","burrow_pumpkin_gnomes","burrow_apple_orchard"],B=nt.filter(u=>{if(u.category==="terrain"||u.isThemeParkLegacy)return!1;if(e.activeCategory==="creature")return u.category==="creature"||M.includes(u.id);if(u.category!==e.activeCategory)return!1;if(e.activeCategory==="decor"){const D=Ie(u);if(i){if(!D)return!1;const P=e.activeChristmasFilter??"all";return P==="recent"?b.has(u.id):P==="stashed"?st(e.sim,u)>0:P==="all"?!0:u.id==="snowy_pines"?P==="yule_trees"||P==="hogsmeade":u.yuleCollection===P}if(D||u.id==="farmland_plot")return!1;const C=e.activeDecorFilter;return C==="recent"?b.has(u.id):C==="stashed"?st(e.sim,u)>0:C==="nature"||C==="fences"||C==="lights"||C==="landmarks"?Pi(u)===C:!0}return!0});f?B.sort((u,D)=>(b.get(u.id)??999)-(b.get(D.id)??999)):e.activeCategory==="creature"&&B.sort((u,D)=>{const C=M.indexOf(u.id),P=M.indexOf(D.id);return C!==-1||P!==-1?(C===-1?999:C)-(P===-1?999:P):u.unlockLevel-D.unlockLevel});const q=e.sim.state.sandboxMode,z=e.sim.state.match3?.stars??0,V=e.sim.state.galleons;if(B.length===0&&(f||m)){H.innerHTML=`
        <div class="catalog-empty-hint">
          ${m?"Kho Trang Trí hiện đang trống — bấm vào món trang trí ngoài sân rồi chọn <strong>Cất</strong> để lưu giữ nhé!":"Chưa có vật phẩm vừa đặt gần đây — hãy chọn một món trong <strong>✨ Tất cả</strong> nhé!"}
        </div>
      `,Zs(e,H);return}H.innerHTML=B.map(u=>{const D=st(e.sim,u),C=D===0&&!e.sim.isCatalogItemUnlocked(u),P=e.selectedCatalogItem?.id===u.id,$=u.elevationDelta?u.elevationDelta>0?"⛰️":"⛏️":u.isCoasterTrackPiece?"🛤️":u.isZooFence?"🚧":u.isBench?"🪑":u.category==="path"?"🛣️":u.category==="terrain"?"🌿":"🕯️",F=ya(u),O=F?`<img src="${F}" alt="${d(u.name)}" class="catalog-card-img" />`:`<div style="height:64px;display:flex;align-items:center;justify-content:center;font-size:28px;">${$}</div>`,G=e.sim.getEffectiveItemStarCost(u),x=G>0&&!u.connectableGroup&&u.category!=="decor"&&e.sim.state.buildings.some(Se=>Se.itemId===u.id),N=D===0&&!q&&!C&&G>0&&z<G,I=D===0&&!q&&!C&&G===0&&V<u.cost,j=D===0&&(N&&!x||I),K=Ka(u),Q=K>0?` • ⏱️ ${de(K)}`:"",Y=G>0?`🌟 ${G}`:`🪙 ${u.cost.toLocaleString("vi-VN")} Sickle`,ae=D>0?`📦 Kho: ${D} • 0 Sickle`:C?`🔒 Cấp ${u.unlockLevel} • ${Y}${Q}`:x?N?`✅ Đã xây • 🌟 ${z}/${G}`:`✅ Đã xây • 🌟 ${G}`:N?`🌟 ${z}/${G}${Q}`:G>0?`🌟 ${G}${Q}`:I?`🪙 ${V.toLocaleString("vi-VN")}/${u.cost.toLocaleString("vi-VN")} Sickle${Q}`:`🪙 ${u.cost.toLocaleString("vi-VN")} Sickle${Q}`,ie=i&&Ie(u),pe=k.get(u.id)??0,xe=pe>0&&(!x||pe>1)?`<span class="catalog-card-placed-badge">Đã đặt ${pe}</span>`:"";return`
          <button
            type="button"
            class="catalog-card ${ie?"yule-festive-card":""} ${C?"locked":""} ${j?"short-resource":""}"
            data-item-id="${u.id}"
            data-selected="${P}"
            aria-pressed="${P}"
            ${C||j?'aria-disabled="true"':""}
          >
            ${xe}
            ${ie?'<span class="yule-card-twinkle" aria-hidden="true">❄</span>':""}
            ${O}
            <div class="catalog-card-title">${d(u.name)}</div>
            <div class="catalog-card-sub ${j?"is-short":""}">${ae}</div>
          </button>
        `}).join(""),H.querySelectorAll("[data-item-id]").forEach(u=>{u.addEventListener("click",()=>{const D=J(u.dataset.itemId);if(!D)return;const C=e.sim.getEffectiveItemStarCost(D),P=e.sim.state.match3?.stars??0,$=st(e.sim,D)>0;if(!$&&!e.sim.isCatalogItemUnlocked(D)){const G=e.sim.getWinsProgressForCurrentLevel();let U=Math.max(1,G.required-G.current);for(let N=e.sim.state.level+1;N<D.unlockLevel;N++)U+=Qa(N);const x=C>0?` hoặc ${C} Sao (${P}/${C})`:"";Ne(e,`Mở ở Cấp ${D.unlockLevel}${x} · cần thêm ${U.toLocaleString("vi-VN")} màn.`,"🔒");return}if(!$&&!e.sim.state.sandboxMode&&C>0&&P<C){const G=!D.connectableGroup&&D.category!=="decor"?e.sim.state.buildings.find(x=>x.itemId===D.id):void 0;if(G){oe(e),e.inspectSelection={kind:"building",uid:G.uid},we(e.cam,G.gx+D.width*.5,G.gy+D.height*.5),e.onCameraJump?.(),Ze(e),ft(e),Ne(e,`Đã chọn "${D.name}" · bấm "✋ Dời" để đổi vị trí.`,"✋");return}const U=C-P;Ne(e,`Thiếu ${U} Sao (${P}/${C}).`,"🌟");return}if(!$&&!e.sim.state.sandboxMode&&C===0&&e.sim.state.galleons<D.cost){const G=D.cost-e.sim.state.galleons;Ne(e,`🪙 Thiếu ${G.toLocaleString("vi-VN")} Sickle (hiện có ${e.sim.state.galleons.toLocaleString("vi-VN")}/${D.cost.toLocaleString("vi-VN")} Sickle) để dựng "${D.name}"!`,"🪙");return}oe(e),e.selectedCatalogItem=D,e.inspectSelection=null,Ze(e),ft(e),e.onSelectCatalogItem?.(D);const F=ki(D),O=typeof window<"u"&&!!window.matchMedia?.("(pointer: coarse)")?.matches;Ne(e,F?`🏗️ Đã chọn "${D.name}" — Chạm hoặc kéo liên tục trên bản đồ để đặt!`:O?`🏗️ Đã chọn "${D.name}" — Kéo/chạm ô chỉnh vị trí rồi bấm ✓ Đặt (hoặc bấm ⚡ Đặt Ngay)!`:`🏗️ Đã chọn "${D.name}" — Chạm một lần vào ô xanh để đặt ngay (hoặc bấm ⚡ Đặt Ngay)!`,"🔨")})}),Zs(e,H)}function Xi(e,t){const i=[{key:"caretaker",icon:"🧹",name:"Lao Công Phép Thuật",desc:"Tự động dọn vũng bùa chú lỗi và giữ đường đi sạch đẹp.",baseCost:mt.caretaker},{key:"artificer",icon:"🔧",name:"Phù Thủy Bảo Trì",desc:"Tự động niệm Reparo sửa trò chơi hỏng và bảo trì đường ray.",baseCost:mt.artificer},{key:"magizoologist",icon:"🥩",name:"Nhà Sinh Vật Học",desc:"Tự động cho Niffler, Bằng Mã & Rồng ăn khi chúng đói.",baseCost:mt.magizoologist},{key:"auror",icon:"⚡",name:"Thần Sáng Bảo An",desc:"Đuổi bắt thú sổng chuồng và thu hồi vàng Sickle về két.",baseCost:mt.auror},{key:"house_elf",icon:"🧦",name:"Gia Tinh Tình Nguyện",desc:"Tự gom bong bóng vàng trên mái nhà cả khi Online lẫn Offline!",baseCost:mt.house_elf}],s=new Set(e.sim.state.unlockedZones),n=o=>`<option value="all" ${o==="all"?"selected":""}>🗺️ Toàn công viên</option>`+Qe.filter(l=>e.sim.state.sandboxMode||s.has(l.id)).map(l=>`<option value="${l.id}" ${o===l.id?"selected":""}>📍 ${l.name}</option>`).join(""),a=i.map(o=>{const l=e.sim.state.staffHired[o.key],g=l>=At,S=o.baseCost*(1+l);return`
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
              ${g?`✓ ${At}/${At}`:`+ 🪙 ${S}`}
            </button>
            ${l>0?`<button type="button" data-dismiss="${o.key}" class="brass-btn" style="width:100%;margin-top:4px;padding:4px 8px;font-size:12px;">Cho nghỉ</button>`:""}
          </div>
        `}).join(""),p=e.sim.staff.map(o=>{const l=e.sim.state.staffPatrolZones?.[o.id]??o.patrolZoneId??"all";return`
          <div class="catalog-card catalog-card-static" style="flex:0 0 170px;background:rgba(254,243,199,0.92);">
            <div style="font-size:12px;font-weight:700;color:#7c2d12;">🧙 <span class="hs-raw">${d(o.name)}</span></div>
            <select data-patrol-staff="${d(o.id)}" aria-label="Khu tuần tra" style="width:100%;margin-top:2px;padding:3px 5px;border-radius:6px;border:1px solid #9a5b1e;font-size:12px;background:#fffdf7;color:#3a2615;">
              ${n(l)}
            </select>
            <button type="button" data-pick-staff="${d(o.id)}" class="brass-btn" style="width:100%;padding:4px 8px;font-size:12px;">
              🤏 Gắp
            </button>
          </div>
        `}).join("");t.innerHTML=a+p,t.querySelectorAll("[data-hire]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.hire;e.sim.hireStaff(l)&&(Ze(e),ft(e),Ne(e,"Đã đón nhân sự mới gia nhập công viên!","🧙"))})}),t.querySelectorAll("[data-dismiss]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.dismiss;e.sim.dismissStaff(l)&&(ft(e),Xi(e,t),Ne(e,"Đã cho phụ tá tạm nghỉ ngơi!","🧙"))})}),t.querySelectorAll("[data-patrol-staff]").forEach(o=>{o.addEventListener("change",()=>{const l=o.dataset.patrolStaff;e.sim.setStaffPatrolZone(l,o.value),Ne(e,"Đã cập nhật khu vực tuần tra cho nhân sự!","📍")})}),t.querySelectorAll("[data-pick-staff]").forEach(o=>{o.addEventListener("click",()=>{const l=e.sim.staff.find(g=>g.id===o.dataset.pickStaff);l&&(oe(e),e.pincerActive=!0,e.pincerPicked={kind:"staff",id:l.id,label:l.name},Ze(e),ft(e),Ne(e,`Đang gắp ${l.name} — Chạm vào ô bất kỳ trên bản đồ để thả xuống!`,"🤏"))})})}const Yi={path:"🛣️ Đường Đá & Lối Dạo",shop:"🏠 Nhà & Xưởng Chế Biến",creature:"🌾 Sản Xuất, Đồng Cỏ & Thú",decor:"🌳 Vườn Hoa & Trang Trí",staff:"🧙 Phụ Tá Điền Trang"};function Zs(e,t){const i=e.root.querySelector("#buildDrawerSwipeBar"),s=e.root.querySelector("#buildDrawerCatLabel"),n=e.root.querySelector("#btnDrawerScrollPrev"),a=e.root.querySelector("#btnDrawerScrollNext"),p=e.root.querySelector("#buildDrawerSwipeHint");e.drawerEdgeObserver?.disconnect(),e.drawerEdgeObserver=null;const o=Array.from(t.querySelectorAll(".catalog-card"));if(!i||o.length===0||!e.activeCategory){i?.classList.add("hidden");return}if(s){const y=e.activeCategory==="decor"&&e.christmasTabActive?"🎄 Giáng Sinh & Mùa Đông":Yi[e.activeCategory]??"🏗️ Danh Mục Xây Dựng",L=e.sim.state.sandboxMode?"∞":String(e.sim.state.match3?.stars??0),H=e.sim.state.sandboxMode?"∞":`${e.sim.state.galleons.toLocaleString("vi-VN")} Sickle`;s.textContent=`${y} (${o.length}) • 🌟 ${L} • 🪙 ${H}`}i.classList.remove("hidden");const l=t.querySelector('.catalog-card[data-selected="true"]');l&&typeof l.scrollIntoView=="function"&&l.scrollIntoView({block:"nearest",inline:"nearest",container:"nearest"});const g=o[0],S=o[o.length-1];let v=!0,R=o.length<=2;const r=()=>{const y=!v||!R||t.scrollWidth>t.clientWidth+6;n&&(n.disabled=v,n.classList.toggle("hidden",!y)),a&&(a.disabled=R,a.classList.toggle("hidden",!y)),p&&p.classList.toggle("hidden",!y),t.dataset.scrollStart=String(!v),t.dataset.scrollEnd=String(!R)};if(typeof IntersectionObserver<"u"){const y=new IntersectionObserver(L=>{for(const H of L)H.target===g&&(v=H.intersectionRatio>=1),H.target===S&&(R=H.intersectionRatio>=1);r()},{root:t,threshold:1,rootMargin:"2px"});y.observe(g),S!==g&&y.observe(S),e.drawerEdgeObserver=y}r()}function al(e){const t=e.buildSheetOpen||!!e.activeCategory||e.mapToolsExpanded,i=e.root.querySelector("#secondaryMapToolsBar");i&&i.classList.toggle("hidden",!t)}function ee(e){e.syncContextualMapToolsBar();const t=e.root.querySelector("#inspectorPanel");if(!e.inspectSelection){e.lastInspectedKey="",e.inspectorCollapsed=!1,delete t.dataset.inspSig,t.classList.add("hidden"),t.classList.remove("inspector-collapsed"),e.syncHudFocusVisibility();return}const i=e.inspectSelection.kind==="building"?`b:${e.inspectSelection.uid}`:e.inspectSelection.kind==="staff"?`s:${e.inspectSelection.id}`:`z:${e.inspectSelection.zoneId}`,s=i===e.lastInspectedKey;if(s||(e.lastInspectedKey=i),e.inspectorCollapsed=!1,t.classList.remove("inspector-collapsed"),e.inspectSelection.kind==="building"){const n=e.inspectSelection.uid,a=e.sim.state.buildings.find(x=>x.uid===n);if(!a){e.inspectSelection=null,delete t.dataset.inspSig,t.classList.add("hidden"),e.syncHudFocusVisibility();return}const p=J(a.itemId),o=Date.now(),l=o<a.constructEndsAt,g=Math.max(0,Math.ceil((a.constructEndsAt-o)/1e3)),S=e.sim.getBuildingProductionPerCycle(a,p),v=Si(p,a.stars),R=(e.sim.rideQueues.get(a.uid)??[]).length,r=e.sim.isBuildingConnected(a.uid),y=e.sim.activeSynergies.buildingGoldMult.get(a.uid)??1,L=p.category==="ride"&&!p.isCoasterTrackPiece,H=!!p.isCustomCoasterStation&&!l;let w="none",h="",T=0;if(p.isFarmlandPlot&&!l){const x=e.sim.getPlotEffectiveSoilTier(a),N=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),j=e.sim.getPlotSoilUpgradeCostInfo(a.uid)?.canAfford?1:0;if(a.cropId){const K=ue[a.cropId],Q=a.cropReadyAt??o,Y=e.sim.state.cropMastery?.[K.id]??0,ae=Bt(0,!1,Y,K.growSec).growSec,ie=a.cropPlantedAt??Q-ae*1e3,pe=Math.max(0,Math.ceil((Q-o)/1e3)),xe=pe<=0;T=xe?100:Math.max(6,Math.min(98,Math.round((o-ie)/Math.max(1e3,Q-ie)*100))),h=`${xe?"Chín":se(pe)}${a.cropRotatedBonus?" · ×2":""}`,w=`${K.id}:${xe?1:0}:${a.cropWateredBoost?1:0}:${a.cropRotatedBonus?1:0}:${x}:${a.cropCompostBoost?1:0}:${N}:${j}:${e.sim.state.morningDewPhials??0}:${a.cropFavoriteLock?1:0}:${a.cropVariant??"normal"}:${(a.cropMutations??[]).join(".")}:${a.cropBatchIndex??0}`}else{const K=e.sim.state.plotSoilState?.[`${a.gx},${a.gy}`],Q=Object.keys(ue).map(Y=>e.sim.getSeedCount(Y)).join(".");w=`empty:${e.seedFilterMode}:${e.activeSeedCropId??""}:${K?.lastFamily??""}:${a.harvestCycleCount??0}:${x}:${a.cropCompostBoost?1:0}:${N}:${j}:${Q}`}}let E="none",b="",k=0;if(p.isAnimalPasturePlot&&!l)if(!a.pastureAnimalId)E="empty";else{const x=Re[a.pastureAnimalId],N=a.pastureReadyAt??o,I=a.pastureStockedAt??N-x.cycleSec*1e3,j=Math.max(0,Math.ceil((N-o)/1e3)),K=j<=0;k=K?100:Math.max(6,Math.min(98,Math.round((o-I)/Math.max(1e3,N-I)*100)));const Q=x.goodId?le(x.goodId):null,Y=a.pastureGourmetBoost?2:1,ae=a.pastureGourmetBoost?1.5:1,ie=Math.round(x.sellValue*ae),pe=x.yieldQty*Y,xe=a.pastureGourmetBoost?2:1;b=K?`🧺 +${ie} Sickle${Q?` +${pe} ${Q.name}`:""} +${xe} 🌿`:`⏱️ ${se(j)}${a.pastureGourmetBoost?" · 🌽 ×2":""}`;const Se=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),Te=e.sim.getAvailableGourmetFeedCrop()??"none";E=`${a.pastureAnimalId}:${K?1:0}:${a.pastureFedBoost?1:0}:${a.pastureGourmetBoost?1:0}:${Se}:${Te}:${e.sim.state.morningDewPhials??0}`}let _="none",A="";if(p.workshopGroupId&&!l){const x=e.sim.getWorkshopRecipesForBuilding(p),N=a.workshopQueue??[],I=a.readyFarmGoods??[],j=x.map($e=>{const ve=!e.sim.state.sandboxMode&&e.sim.state.level<$e.unlockLevel,Ce=!ve&&(e.sim.state.sandboxMode||$e.inputs.every(he=>e.sim.getFarmItemCount(he.itemId)>=he.qty));return`${$e.id}:${ve?"L":Ce?"Y":"N"}:${$e.inputs.map(he=>e.sim.state.sandboxMode?"X":e.sim.getFarmItemCount(he.itemId)).join(".")}`}).join(","),K=N[0],Q=K?Math.max(0,Math.ceil((K.endsAt-o)/1e3)):0,Y=a.itemId==="burrow_cider_apiary"?e.sim.computeApiaryPollinationInfo(a.uid).reductionPct:0,ae=e.sim.getActiveSeasonFarmSynergy().seasonId,ie=e.sim.getCurrentWeather(o).kind,pe=e.sim.state.workshopMastery?.[p.workshopGroupId]??0,xe=e.sim.getHarvestFeastActivePerks().workshopSpeedMult,Se=I.length>=Lt?1:0,Te=K&&Q<=0?1:0;A=K?se(Q):"Trống",_=`${I.join(",")}|${N.map($e=>`${$e.goodId}:${$e.recipeId??""}`).join(",")}|${e.sim.state.morningDewPhials??0}|${Y}|${ae}|${ie}|${a.harvestCycleCount??0}|${pe}|${xe}|${Se}:${Te}|${j}`}let c="done",f=100,m="",M="";if(l){const x=Math.max(0,a.buildReducedSec??0),N=Math.max(1e3,p.buildDurationSec*1e3,a.constructEndsAt-(a.placedAt||o-1e3)+x*1e3);f=Math.max(1,Math.min(99,Math.floor((1-(a.constructEndsAt-o)/N)*100)));const I=e.sim.getBuildingMinFloorSec(a),j=Math.max(0,g-I),K=j<=0&&e.sim.getActiveConstructions(o).some(Y=>Y.uid!==a.uid&&Math.ceil((Y.constructEndsAt-o)/1e3)>e.sim.getBuildingMinFloorSec(Y)),Q=j>0||K;m=`${se(g)}${x>0?` (−${de(x)})`:""}`,M=`${f}%`,c=`1:${x}:${j>0?1:0}:${Q?1:0}:${e.sim.state.morningDewPhials??0}`}let B="";if(!l&&!a.awaitingUnveil&&p.baseIncome>0&&p.cycleSec>0&&!p.isFarmlandPlot&&!p.isAnimalPasturePlot){const x=e.sim.getActiveFestival()==="quidditch_cup"?.85:1,N=qs(a,p),I=Math.max(1,N*x),j=Math.max(0,(o-(a.lastTickAt||o))/1e3),K=Math.max(1,Math.ceil(I-j%I));B=se(K)}const q=p.isCreatureHabitat?e.sim.biomeCache.get(a.uid):void 0,z=p.isBackstage?e.sim.backstageCache.get(a.uid):void 0,V=[a.uid,a.itemId,a.stars,a.rotation,a.awaitingUnveil?1:0,r?1:0,y.toFixed(2),a.visitorsServed,R,a.storedSickle,S.galleons,S.xp,Math.round(a.durability),a.isBrokenDown?1:0,a.needsTreeRevival?1:0,a.lastPlantedCropId??"",(a.readyFruitCrops??[]).length,a.creatureBondLevel??1,a.creatureStage??"",Math.round(a.creatureHunger??90),q?.score??50,z?`${z.shieldCount}/${z.needed}`:"",e.sim.state.level,e.sim.state.sandboxMode?1:0,e.sim.isVisitingNeighbor?1:0,!l&&e.sim.canStashBuilding(a.uid)?1:0,e.sim.getActiveFestival(),c,w,E,_].join("#");if(!t.classList.contains("hidden")&&t.dataset.inspSig===V){const x=(N,I)=>{const j=t.querySelector(`[data-insp-live="${N}"]`);j&&j.textContent!==I&&(j.textContent=I)};if(h){x("crop-timer",h);const N=t.querySelector('[data-insp-live="crop-bar"]');N&&(N.style.width=`${T}%`)}if(b){x("pasture-timer",b);const N=t.querySelector('[data-insp-live="pasture-bar"]');N&&(N.style.width=`${k}%`)}if(_!=="none"&&x("ws-timer",A),l){x("build-timer",m),x("build-pct",M);const N=t.querySelector('[data-insp-live="build-bar"]');N&&(N.value=f)}B&&x("prod-cycle",B);return}t.dataset.inspSig=V;const u={egg:"🥚 Trứng",baby:"🐣 Non",adult:"🦄 Trưởng thành",legendary:"🌟 Huyền thoại"};$i(p),e.sim.getEffectivePrice(a,p),e.sim.getPriceValueVerdict(a,p);const D=p.isFarmlandPlot&&!l?(()=>{const x=e.sim.getPlotEffectiveSoilTier(a),N=tn(x),I=e.sim.getPlotSoilUpgradeCostInfo(a.uid),j=e.sim.getActiveSeasonFarmSynergy(),K=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),Q=!a.cropCompostBoost&&(!!e.sim.state.sandboxMode||K>=1),Y=`
                <div class="soil-tier-banner">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                    <strong>🌱 Bậc ${N.labelRom} · ${d(N.nameVi)}</strong>
                    <span class="hs-stat-pill" title="Phân Ủ Thảo Dược hiện có trong kho">🌿 ×${e.sim.state.sandboxMode?"∞":K}</span>
                  </div>
                  <div class="hs-stat-pills">
                    <span class="hs-stat-pill" title="Sản lượng cộng thêm mỗi vụ">🌱 +${N.yieldBonus}</span>
                    <span class="hs-stat-pill" title="Hệ số thưởng Sickle và XP khi thu hoạch">🪙 ×${N.harvestGoldXpMult.toFixed(2)}</span>
                    <span class="hs-stat-pill hs-season-synergy-pill" title="Lợi Thế Mùa (${d(j.nameVi)}): ${d(j.cropBonusSummaryVi)}">${d(j.shortBadgeVi)}</span>
                    ${N.rejuvenateOnRotate?'<span class="hs-stat-pill" title="Luân canh khác họ giúp hồi sức đất">🍀 Hồi đất</span>':""}
                    ${a.cropCompostBoost?'<span class="hs-stat-pill is-active" title="Đã bón Phân Ủ Thảo Dược: cộng 2 nông sản vụ này">🌿 +2</span>':""}
                  </div>
                  <div class="soil-tier-actions">
                    ${I?.nextTier&&I.nextMeta?`<button type="button" class="brass-btn ${I.canAfford?"gold-cta":""}" data-insp-upgrade-soil="1" title="${I.unlockedByLevel?`Nâng cấp lên Đất Bậc ${I.nextMeta.labelRom}`:`Mở khoá Đất Bậc ${I.nextMeta.labelRom} tại Cấp ${I.nextMeta.unlockLevel}`}" ${I.unlockedByLevel?"":"disabled"}>${I.unlockedByLevel?e.sim.state.sandboxMode?`Bậc ${I.nextMeta.labelRom} · 0 Sickle`:`Nâng Bậc ${I.nextMeta.labelRom} · ${I.compostCost}🌿 · 🪙${I.effectiveSickleCost.toLocaleString("vi-VN")}`:`🔒 Bậc ${I.nextMeta.labelRom} (Cấp ${I.nextMeta.unlockLevel})`}</button>`:'<span class="hs-stat-pill is-active" title="Đất canh tác đã đạt cấp tối đa Bậc V">⭐ Bậc V</span>'}
                    ${a.cropCompostBoost?'<span class="hs-stat-pill is-active" title="Thửa đất đã bón Phân Ủ vụ này">🌿 Đã bón</span>':`<button type="button" class="brass-btn" data-insp-compost-plot="1" title="Bón 1 Phân Ủ Thảo Dược: cộng 2 nông sản và xoá mỏi đất" ${Q?"":"disabled"}>🌿 Bón đất (+2)</button>`}
                  </div>
                </div>
              `;if(!a.cropId){const ke=e.sim.state.plotSoilState?.[`${a.gx},${a.gy}`],_e=Math.max(a.harvestCycleCount??0,ke?.fatigueStep??0),W=Object.values(ue).sort((ne,ye)=>ne.unlockLevel-ye.unlockLevel||ne.growSec-ye.growSec).filter(ne=>e.seedFilterMode==="flowers"?!!ne.isFlowerCrop:e.seedFilterMode==="crops"?!ne.isFlowerCrop:!0),X=[{id:"all",label:"Tất cả"},{id:"flowers",label:"Hoa"},{id:"crops",label:"Cây"}].map(ne=>`
                      <button
                        type="button"
                        class="seed-filter-pill ${e.seedFilterMode===ne.id?"active":""}"
                        data-insp-seed-filter="${ne.id}"
                        aria-pressed="${e.seedFilterMode===ne.id}"
                      >${ne.label}</button>
                    `).join(""),re=W.map(ne=>{const ye=!e.sim.state.sandboxMode&&e.sim.state.level<ne.unlockLevel,Je=e.sim.getPlantableSeedCount(ne.id),kt=Xa(ne.id),Ms=!!(ke&&ke.lastFamily!==kt),qa=e.sim.state.cropMastery?.[ne.id]??0,Ls=Bt(_e,Ms,qa,ne.growSec),Pa=`${de(Ls.growSec)}${Ls.isRotatedBonus?" · 🍀 ×2":""}`,As=e.activeSeedCropId===ne.id;return`
                      <div class="seed-card-slot ${ye?"locked":""} ${As?"selected":""} ${!ye&&Je<=0?"out-of-seeds":""}">
                        <button
                          type="button"
                          class="seed-card seed-tray-card ${ye?"locked":""} ${As?"selected":""} ${!ye&&Je<=0?"out-of-seeds":""}"
                          data-plant-crop="${ne.id}"
                          ${ye?"disabled":""}
                        >
                          <span class="seed-card-seed-badge ${ye?"is-locked":Je>0?"has-seed":"no-seed"}">
                            ${ye?`Cấp ${ne.unlockLevel}`:`×${Je}`}
                          </span>
                          <img src="${wt(ne.id)}" alt="${d(ne.name)}" class="seed-card-img" />
                          <span class="seed-card-name">${d(ne.name)}</span>
                          <span class="seed-card-meta">${Pa}</span>
                        </button>
                        ${ye?"":`<button type="button" class="seed-card-add-btn" data-insp-buy-seed="${ne.id}" aria-label="Mua 1 hạt ${d(ne.name)} (${ne.seedCost.toLocaleString("vi-VN")} Sickle)" title="Mua 1 hạt ${d(ne.name)} (${ne.seedCost.toLocaleString("vi-VN")} Sickle)">+ 🪙${e.sim.state.sandboxMode?"0":ne.seedCost.toLocaleString("vi-VN")}</button>`}
                      </div>
                    `}).join(""),ce={grain:"Lúa mạch/Ngũ cốc",produce:"Rau củ quả",flower:"Hoa cảnh",magical:"Thảo dược phép"},ge=ke?.lastFamily?`<div class="hs-insp-note">Luân canh ×2 · Khác họ <strong>${ce[ke.lastFamily]??ke.lastFamily}</strong></div>`:"",qe=a.lastPlantedCropId??e.sim.ensureFarmBarn().lastPlantedCropId,pt=qe?ue[qe]:null;return`
                  <div class="ws-inspector-board">
                    ${Y}
                    <div class="ws-board-title" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                      <span>Chọn hạt</span>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        ${pt?`<button id="btnInspReplantLast" type="button" class="brass-btn gold-cta" title="Gieo lại ${d(pt.name)}">🌱 Gieo lại ${d(pt.name)}</button>`:""}
                        <button id="btnInspOpenSeedQuiz" type="button" class="brass-btn sq-tray-quiz-cta">
                          Đố nhận hạt
                        </button>
                      </div>
                    </div>
                    ${ge}
                    <div class="seed-filter-bar" role="group" aria-label="Bộ lọc hạt giống" style="margin-bottom:6px;">${X}</div>
                    <div class="seed-picker-grid">${re}</div>
                  </div>
                `}const ae=ue[a.cropId],ie=a.cropReadyAt??o,pe=e.sim.state.cropMastery?.[ae.id]??0,xe=Bt(0,!1,pe,ae.growSec).growSec,Se=a.cropPlantedAt??ie-xe*1e3,Te=Math.max(0,Math.ceil((ie-o)/1e3)),$e=Te<=0,ve=sn(pe),Ce=Math.max(0,e.sim.state.morningDewPhials??0),he=ae.yieldQty*(a.cropRotatedBonus?2:1)+N.yieldBonus+(a.cropRotatedBonus?N.extraRotateYield:0)+(a.cropCompostBoost?2:0),ze=$e?100:Math.max(6,Math.min(98,Math.round((o-Se)/Math.max(1e3,ie-Se)*100)));return`
                <div class="ws-inspector-board">
                  ${Y}
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                    <img src="${wt(ae.id)}" alt="${d(ae.name)}" style="width:40px;height:40px;object-fit:contain;" />
                    <div style="flex:1;min-width:0;">
                      <div class="hs-insp-name">${d(ae.name)} <span class="hs-insp-meta">· Bậc ${ve.labelRom}</span></div>
                      <div class="hs-insp-stat" data-insp-live="crop-timer">
                        ${$e?"Chín":se(Te)}${a.cropRotatedBonus?" · ×2":""}
                      </div>
                      <div class="hs-insp-meta">${pe} vụ${typeof a.cropWeightKg=="number"&&a.cropWeightKg>0?` · ⚖️ ${a.cropWeightKg.toFixed(2)} kg`:""}${a.cropVariant&&a.cropVariant!=="normal"?` · ✨ ${ga[a.cropVariant].labelVi}`:""}${a.cropMutations&&a.cropMutations.length>0?` · ${a.cropMutations.map(ke=>os[ke].labelVi).join(", ")}`:""}${ae.multiHarvest?` · ♻️ Nhiều vụ (${a.cropBatchIndex??0})`:""}</div>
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
                    ${$e?`
                          <button id="btnInspHarvestCrop" type="button" class="owl-green-send-btn" style="width:100%;">
                            <img src="/game/trang-trai-hang-soc/sprites/ui_icon_golden_sickle.webp" alt="" style="width:18px;height:18px;object-fit:contain;vertical-align:-3px;margin-right:4px;" />
                            Gặt +${he}
                          </button>
                        `:a.cropWateredBoost?'<div class="hs-insp-meta" style="flex:1;text-align:center;padding:8px 4px;">Đã tưới</div>':`
                            <button id="btnInspWaterCrop" type="button" class="brass-btn gold-cta" style="flex:1;">
                              <img src="/game/trang-trai-hang-soc/sprites/ui_icon_watering_can.webp" alt="" style="width:18px;height:18px;object-fit:contain;vertical-align:-3px;margin-right:4px;" />
                              Tưới −30%
                            </button>
                          `}
                    ${!$e&&(Ce>0||e.sim.state.sandboxMode)?`<button type="button" class="brass-btn" data-use-morning-dew="1" style="flex:1;" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút">
                            Sương Mai ×${Ce}
                          </button>`:""}
                  </div>
                </div>
              `})():"",C=p.workshopGroupId&&!l?(()=>{const x=e.sim.getWorkshopRecipesForBuilding(p),N=a.workshopQueue??[],I=a.readyFarmGoods??[],j=e.sim.getEffectiveWorkshopQueueCapacity(a),K=e.sim.getNextWorkshopExtraSlotCost(a),Q=e.sim.getWorkshopMastery(p.workshopGroupId),Y=a.itemId==="burrow_cider_apiary"?e.sim.computeApiaryPollinationInfo(a.uid):null,ae=e.sim.getActiveSeasonFarmSynergy(),ie=e.sim.getSeasonWorkshopSpeedMult(p.workshopGroupId),pe=Q.nextTarget?Math.min(100,Math.round(Q.completedCount/Q.nextTarget*100)):100,xe=Math.max(0,Math.floor(e.sim.state.morningDewPhials??0)),Se=!e.sim.isVisitingNeighbor&&(xe>0||!!e.sim.state.sandboxMode),Te=`
                <div class="hs-stat-pills" style="margin-top:5px;">
                  ${Y?`<span class="hs-stat-pill hs-apiary-pill ${Y.reductionPct>0?"is-active":""}" title="${d(Y.summaryVi)}">🍯 Thụ Phấn −${Y.reductionPct}% (${Y.countedSources}/${Y.maxCountedSources})</span>`:""}
                  <span class="hs-stat-pill hs-season-synergy-pill ${ie<1?"is-active":""}" title="Lợi Thế Mùa (${d(ae.nameVi)}): ${d(ae.workshopBonusSummaryVi??ae.cropBonusSummaryVi)}">${d(ae.shortBadgeVi)}</span>
                </div>
              `,$e=`
                <div class="quest-card-mini" style="margin-bottom:8px;padding:7px 9px;font-size:12px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                    <strong>Thông Thạo Xưởng: <span class="hs-insp-stars-inline">${Q.starsLabel}</span></strong>
                    <span style="font-weight:700;opacity:0.86;">${Q.nextTarget?`${Q.completedCount}/${Q.nextTarget} mẻ`:`${Q.completedCount} mẻ · Tối đa`}</span>
                  </div>
                  <div class="quest-bar" style="height:6px;margin:5px 0 4px;">
                    <div class="quest-bar-fill" style="width:${pe}%"></div>
                  </div>
                  <div style="font-size:11px;opacity:0.84;">${d(Q.perkSummaryVi)}</div>
                  ${Te}
                </div>
              `,ve=I.length>0?`
                    <div class="ws-ready-shelf">
                      <div class="ws-ready-icons">
                        ${I.slice(0,5).map(W=>{const X=Ve[W];return`<img src="/game/trang-trai-hang-soc/sprites/${X.iconKey}.webp" alt="${d(X.name)}" title="${d(X.name)}" class="ws-ready-good-img" />`}).join("")}
                        ${I.length>5?`<span class="hs-glance-chip" style="font-size:11px;padding:1px 6px;">+${I.length-5}</span>`:""}
                      </div>
                      <button id="btnInspCollectGoods" type="button" class="owl-green-send-btn ws-collect-btn">
                        🧺 Thu (${I.length})
                      </button>
                    </div>
                  `:"",Ce=x.map(W=>{const X=Ve[W.goodId],re=W.name??X.name,ce=W.name&&W.name!==X.name?`title="Ra lò thành phẩm: ${d(X.name)}"`:"",ge=!e.sim.state.sandboxMode&&e.sim.state.level<W.unlockLevel,qe=!ge&&(e.sim.state.sandboxMode||W.inputs.every(ye=>e.sim.getFarmItemCount(ye.itemId)>=ye.qty)),pt=W.inputs.map(ye=>{const Je=le(ye.itemId),kt=e.sim.getFarmItemCount(ye.itemId);return`<span class="ws-ing-chip ${e.sim.state.sandboxMode||kt>=ye.qty?"ok":"lack"}">${d(Je.name)} ${e.sim.state.sandboxMode?"∞":kt}/${ye.qty}</span>`}).join(" "),ne=W.chainTier===3?'<span class="ws-chain-badge is-tier3" title="Công thức Chuỗi Nghệ Nhân Bậc 3: +40% Sickle/XP &amp; +2 mẻ Thông Thạo">Chuỗi Bậc 3 (+40%)</span>':W.chainTier===2?'<span class="ws-chain-badge is-tier2" title="Công thức Chuỗi Nghệ Nhân Bậc 2: +25% Sickle/XP &amp; +2 mẻ Thông Thạo">Chuỗi Bậc 2 (+25%)</span>':"";return`
                    <button
                      type="button"
                      class="ws-recipe-card ${qe?"craftable":""} ${ge?"locked":""} ${W.chainTier?"is-chain-recipe":""}"
                      data-ws-enqueue="${W.id}"
                      ${ce}
                      ${ge?"disabled":""}
                    >
                      ${ne}
                      <div class="ws-recipe-name">${d(re)}</div>
                      <div class="ws-recipe-art-wrap">
                        <img src="/game/trang-trai-hang-soc/sprites/${X.iconKey}.webp" alt="${d(re)}" class="ws-recipe-img" />
                        ${qe?'<span class="ws-check-dot">✓</span>':""}
                      </div>
                      <div class="ws-recipe-ings">
                        ${ge?`🔒 Lv.${W.unlockLevel}`:pt}
                      </div>
                      <div class="ws-recipe-time">⏱️ ${de(e.sim.getWorkshopRecipeDurationSec(a.uid,W.id,o))}</div>
                    </button>
                  `}).join(""),he=N[0],ze=he?Math.max(0,Math.ceil((he.endsAt-o)/1e3)):0,ke=he?Ve[he.goodId]:null,_e=Array.from({length:Math.max(1,j-1)},(W,X)=>{const re=X+1,ce=N[re];if(ce){const ge=Ve[ce.goodId];return`
                    <div class="ws-slot-card filled has-cancel" title="Đang chờ khay #${re+1}: ${d(ge.name)}">
                      <img src="/game/trang-trai-hang-soc/sprites/${ge.iconKey}.webp" alt="${d(ge.name)}" class="ws-slot-img" />
                      ${e.sim.isVisitingNeighbor?'<span class="ws-check-dot">✓</span>':`<button type="button" class="ws-slot-cancel-btn" data-ws-cancel-slot="${re}" title="Huỷ khay chờ #${re+1} — hoàn 100% nguyên liệu vào Kho Đỏ" aria-label="Huỷ khay chờ ${re+1} (hoàn 100%)">✕ Huỷ</button>`}
                      <div class="ws-slot-bar"></div>
                    </div>
                  `}return X===N.length-(he?1:0)?`
                    <div class="ws-slot-plus" title="Thêm vào khay">
                      <span>+</span>
                    </div>
                  `:`
                  <div class="ws-slot-card empty" title="Trống">
                    <span style="font-size:11px;font-weight:700;opacity:0.65;">Trống</span>
                  </div>
                `}).join(""),Ue=K!==null&&!e.sim.isVisitingNeighbor?`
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
                  ${$e}
                  ${ve}
                  <div class="ws-recipe-grid">${Ce}</div>
                  <div class="ws-oven-strip">
                    <div class="ws-oven-hearth ${he?"baking":""}">
                      <div class="ws-oven-arch">
                        ${ke?`<img src="/game/trang-trai-hang-soc/sprites/${ke.iconKey}.webp" alt="${d(ke.name)}" class="ws-oven-good-img" />`:'<span style="font-size:18px;">🪵</span>'}
                      </div>
                      <div class="ws-oven-caption">
                        ${he?`<strong data-insp-live="ws-timer">${se(ze)}</strong>`:'<strong data-insp-live="ws-timer">Trống</strong>'}
                      </div>
                      ${he?I.length>=Lt?`<div class="ws-hearth-actions">
                                <span class="hs-glance-chip" title="Thu hoạch bớt thành phẩm trên khay trước khi ra lò mẻ tiếp theo">🥧 Khay đầy ${Lt}/${Lt}</span>
                              </div>`:ze>0?`<div class="ws-hearth-actions">
                                  <button id="btnInspSpeedSlot" type="button" class="ws-speed-pill" title="Dùng 1 Cát">⚡ 1⏳</button>
                                  ${Se?'<button type="button" class="ws-dew-pill" data-use-morning-dew="1" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút mẻ đang chế biến">🧪 Sương Mai (−15p)</button>':""}
                                </div>`:"":""}
                    </div>
                    <div class="ws-queue-slots">${_e}${Ue}</div>
                  </div>
                </div>
              `})():"",P=p.isAnimalPasturePlot&&!l?(()=>{if(!a.pastureAnimalId)return`
                  <div class="ws-inspector-board">
                    <div class="ws-board-title">
                      <span>Chọn thú</span>
                    </div>
                    <div class="seed-picker-grid">${Object.values(Re).map(ve=>{const Ce=!e.sim.state.sandboxMode&&e.sim.state.level<ve.unlockLevel;return`
                      <button
                        type="button"
                        class="seed-card ${Ce?"locked":""}"
                        data-stock-animal="${ve.id}"
                        ${Ce?"disabled":""}
                      >
                        <span class="seed-card-seed-badge ${Ce?"is-locked":"has-seed"}">
                          ${Ce?`Cấp ${ve.unlockLevel}`:`🪙${ve.cost.toLocaleString("vi-VN")}`}
                        </span>
                        <img src="/game/trang-trai-hang-soc/sprites/${ve.spritePair[0]}.webp" alt="${d(ve.name)}" class="seed-card-img pasture-card-img" />
                        <span class="seed-card-name">${d(ve.name)}</span>
                        <span class="seed-card-meta">${de(ve.cycleSec)} · +🪙${ve.sellValue}</span>
                      </button>
                    `}).join("")}</div>
                  </div>
                `;const x=Re[a.pastureAnimalId],N=a.pastureReadyAt??o,I=a.pastureStockedAt??N-x.cycleSec*1e3,j=Math.max(0,Math.ceil((N-o)/1e3)),K=j<=0,Q=K?100:Math.max(6,Math.min(98,Math.round((o-I)/Math.max(1e3,N-I)*100))),Y=x.goodId?le(x.goodId):null,ae=e.sim.getAvailableGourmetFeedCrop(),ie=ae?ue[ae]:null,pe=Math.max(0,Math.floor(e.sim.state.herbalCompost??0)),xe=a.pastureGourmetBoost?2:1,Se=Math.round(x.sellValue*(a.pastureGourmetBoost?1.5:1)),Te=a.pastureGourmetBoost?2:1;return`
                <div class="ws-inspector-board">
                  <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
                    <img src="/game/trang-trai-hang-soc/sprites/${x.spritePair[0]}.webp" alt="${d(x.name)}" style="width:46px;height:46px;object-fit:contain;" />
                    <div style="flex:1;">
                      <div class="hs-insp-title">${d(x.name)}</div>
                      <div style="font-size:12px;font-weight:700;opacity:0.86;" data-insp-live="pasture-timer">
                        ${K?`🧺 +${Se} Sickle${Y?` +${x.yieldQty*xe} ${d(Y.name)}`:""} +${Te} 🌿`:`⏱️ ${se(j)}${a.pastureGourmetBoost?" · 🌽 ×2":""}`}
                      </div>
                      <div class="hs-stat-pills">
                        <span class="hs-stat-pill" title="Thu hoạch nhận thêm Phân Ủ Thảo Dược">🌿 +${Te} (Kho: ×${e.sim.state.sandboxMode?"∞":pe})</span>
                      </div>
                    </div>
                  </div>
                  <div class="quest-bar" style="height:8px;margin-bottom:8px;">
                    <div class="quest-bar-fill" data-insp-live="pasture-bar" style="width:${Q}%"></div>
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    ${K?`
                          <button id="btnInspHarvestPasture" type="button" class="owl-green-send-btn" style="flex:1;padding:8px 12px;font-size:13px;">
                            🧺 Thu (+${Se} Sickle · +${Te}🌿)
                          </button>
                        `:`
                          ${a.pastureFedBoost?'<span class="hs-stat-pill is-active" style="flex:1;justify-content:center;" title="Đã cho thú ăn cỏ thường">🌾 Đã cho ăn</span>':`
                                <button id="btnInspFeedPasture" type="button" class="brass-btn gold-cta" style="flex:1;" title="Cho thú ăn cỏ giúp rút ngắn 35% thời gian chờ">
                                  🌾 Cho ăn (-35%)
                                </button>
                              `}
                          ${a.pastureGourmetBoost?'<span class="hs-stat-pill is-active" style="flex:1;justify-content:center;" title="Đã cho ăn khẩu phần thượng hạng: nhân đôi sản vật và nhận 2 Phân Ủ">🌿 Đã ăn (×2 · +2🌿)</span>':`<button id="btnInspFeedPastureGourmet" type="button" class="brass-btn ${ie||e.sim.state.sandboxMode?"gold-cta":""}" style="flex:1;" title="Cho ăn ${e.sim.state.sandboxMode?0:Ya} nông sản để nhân đôi sản vật và nhận 2 Phân Ủ">${ie?ie.emoji:"🌽"} Thượng hạng (×2 · +2🌿)</button>`}
                        `}
                    <button id="btnInspClearPasture" type="button" class="brass-btn" title="Đổi thú">
                      🔄 Đổi
                    </button>
                    ${!K&&((e.sim.state.morningDewPhials??0)>0||e.sim.state.sandboxMode)?`<button type="button" class="brass-btn" data-use-morning-dew="1" style="flex:1;" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút">
                            🧪 -15p (×${e.sim.state.morningDewPhials??0})
                          </button>`:""}
                  </div>
                </div>
              `})():"",$=`${p.isFarmlandPlot?"Ruộng":p.isAnimalPasturePlot?"Đồng cỏ":p.connectableGroup==="flower_garden"?"Vườn hoa":p.workshopGroupId?"Xưởng":`${a.visitorsServed} lượt`}${L?` · ${R}/${wi}`:""}`;t.classList.remove("hidden"),t.classList.toggle("inspector-wide-ws",!!((p.workshopGroupId||p.isFarmlandPlot||p.isAnimalPasturePlot)&&!l)),e.syncHudFocusVisibility();const F=ya(p),O=s?t.scrollTop:0;t.innerHTML=`
        <div class="inspector-header-bar">
          <div class="hs-insp-head-main">
            ${F?`<img src="${F}" alt="${d(p.name)}" class="inspector-thumb" />`:""}
            <div class="hs-insp-head-copy">
              <div class="hs-insp-title">${d(p.name)}</div>
              <div class="hs-insp-meta"><span class="hs-insp-stars-inline">${"★".repeat(a.stars)}${"☆".repeat(5-a.stars)}</span> · ${$}${r?"":' · <span class="hs-insp-warn">Chưa nối đường</span>'}${y>1?` · +${Math.round((y-1)*100)}%`:""}</div>
            </div>
          </div>
          <button id="btnCloseInsp" type="button" class="brass-btn hs-insp-icon-btn" aria-label="Đóng bảng chi tiết">✕</button>
        </div>

        ${D}
        ${P}
        ${C}
        ${p.id==="burrow_apple_orchard"&&!l?a.needsTreeRevival?`<div class="quest-card-mini" style="margin-bottom:6px;font-size:12px;">
                  <div style="font-weight:700;margin-bottom:6px;">🍎 Cây táo cần hồi sinh sau 3 vụ (bón 1 🌿 Phân Ủ hoặc nhờ bạn bè chăm giúp)</div>
                  <button id="btnInspReviveTree" type="button" class="owl-green-send-btn" style="width:100%;padding:6px 10px;font-size:12px;">🌿 Hồi sinh Vườn Táo (+2 🍎)</button>
                </div>`:`<div class="hs-insp-drop-meta">🍎 Mùa trái cây lâu năm: còn <strong>${Math.max(0,3-(a.orchardHarvestsUsed??0))}/3</strong> vụ trước khi cần hồi sinh</div>`:""}

        ${p.producesIngredient&&!l?`<div class="hs-insp-drop-meta">Rơi: <strong>${ss[p.producesIngredient].name}</strong></div>`:""}

        ${l?(()=>{const x=Math.max(0,a.buildReducedSec??0),N=Math.max(1e3,p.buildDurationSec*1e3,a.constructEndsAt-(a.placedAt||o-1e3)+x*1e3),I=Math.max(1,Math.min(99,Math.floor((1-(a.constructEndsAt-o)/N)*100))),j=e.sim.getBuildingMinFloorSec(a),K=Math.max(0,g-j),Q=K<=0&&e.sim.getActiveConstructions(o).some(ie=>ie.uid!==a.uid&&Math.ceil((ie.constructEndsAt-o)/1e3)>e.sim.getBuildingMinFloorSec(ie)),Y=K>0||Q,ae=p.isCreatureHabitat?"Tiến độ ấp trứng":"Tiến độ xây dựng";return`
                  <div class="hs-insp-build-wrap">
                    <div class="hs-insp-build-head">
                      <span>${p.isCreatureHabitat?"Đang ấp":"Đang xây"} · <strong data-insp-live="build-timer">${se(g)}${x>0?` (−${de(x)})`:""}</strong></span>
                      <span data-insp-live="build-pct">${I}%</span>
                    </div>
                    <progress class="ts-build-progress" data-insp-live="build-bar" max="100" value="${I}" aria-label="${ae}"></progress>
                    <div class="hs-insp-actions-row">
                      <button id="btnInspPlayMinigameSpeed" type="button" class="brass-btn gold-cta hs-insp-speed-btn" ${Y?"":"disabled"} title="Thắng 1 màn trừ 30–75p giờ xây">Khảo thí −30p</button>
                      <button id="btnInspQuizSpeed" type="button" class="brass-btn hs-insp-speed-btn" ${Y?"":"disabled"} title="Đố ngoại ngữ trừ 10–25p giờ xây">Thần chú −10p</button>
                      ${K>0&&((e.sim.state.morningDewPhials??0)>0||e.sim.state.sandboxMode)?`<button type="button" class="brass-btn" data-use-morning-dew="1" title="Dùng 1 Bình Sương Mai rút ngắn 15 phút">−15p ×${e.sim.state.morningDewPhials??0}</button>`:""}
                      ${e.sim.state.sandboxMode?'<button id="btnFinishNowSand" type="button" class="brass-btn" title="Hoàn tất ngay">Xong</button>':K>0&&(e.sim.state.timeSand??0)>0?`<button id="btnUseOneSand" type="button" class="brass-btn" title="Dùng 1 Cát Xoay Thời Gian rút ngắn 15 phút">⏳ −15p (×${e.sim.state.timeSand})</button>`:""}
                    </div>
                  </div>
                `})():a.awaitingUnveil?`
                <div class="hs-insp-actions-row">
                  <button id="btnInspUnveilBuilding" type="button" class="brass-btn gold-cta" style="flex:1;">Cắt băng khánh thành</button>
                </div>
              `:p.baseIncome>0?(()=>{const x=e.sim.getActiveFestival()==="quidditch_cup"?.85:1,N=qs(a,p),I=p.isAnimalPasturePlot&&a.pastureAnimalId?Re[a.pastureAnimalId]:null,j=Math.max(1,N*x),K=Math.max(0,(o-(a.lastTickAt||o))/1e3),Q=Math.max(1,Math.ceil(j-K%j));return`
                    <div class="hs-insp-prod-row">
                      <div class="hs-insp-prod-copy">
                        <strong id="lblBuildingProdVal">+${I?.sellValue??S.galleons}🪙 +${I?.xp??S.xp}⭐</strong> / ${de(I?.cycleSec??N)}${p.cycleSec>0&&!p.isFarmlandPlot&&!p.isAnimalPasturePlot?` · <span data-insp-live="prod-cycle">${se(Q)}</span>`:""} · Kho: <strong>${a.storedSickle}🪙</strong>
                      </div>
                      ${a.storedSickle>0?`<button id="btnCollectSingle" type="button" class="brass-btn gold-cta">Thu +${a.storedSickle} Sickle</button>`:""}
                    </div>
                  `})():""}

        ${L&&!l&&!p.isFlooPortal&&a.isBrokenDown?`
              <div class="quest-card-mini" style="margin-bottom:6px;font-size:12px;">
                <div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:4px;">
                  <span>Độ bền</span>
                  <span style="color:${a.isBrokenDown?"#dc2626":a.durability<50?"#b45309":"#15803d"};">${Math.round(a.durability)}%</span>
                </div>
                <progress max="100" value="${Math.round(a.durability)}" aria-label="Độ bền"></progress>
                ${a.isBrokenDown||a.durability<98?`<button id="btnRepairRide" type="button" class="brass-btn ${a.isBrokenDown?"gold-cta":""}" style="width:100%;margin-top:6px;">Sửa (0 Sickle)</button>`:""}
              </div>
            `:""}

        

        ${p.isCustomCoasterStation&&a.coasterStats&&!l?`
              <div class="hs-insp-prod-row">
                <span class="hs-insp-prod-copy">Ray ${a.coasterStats.lengthMeters}m · Hứng khởi ${a.coasterStats.excitement}/10</span>
                <button id="btnAutoLoopCoaster" type="button" class="brass-btn gold-cta">Tự lắp ray</button>
              </div>
            `:""}

        ${H?`
              <button id="btnEnterRideCam" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:6px;">Ride Cam</button>
            `:""}

        ${(p.isWorkshopBrewery||p.producesIngredient||p.isFireworksLauncher)&&!l?`
              <div class="hs-insp-actions-row" style="margin-bottom:6px;">
                <button id="btnInspOpenWorkshop" type="button" class="brass-btn gold-cta" style="flex:1;">Xưởng</button>
                ${p.isFireworksLauncher?'<button id="btnInspFireworks" type="button" class="brass-btn" style="flex:1;">Pháo hoa</button>':""}
              </div>
            `:""}

        ${p.isCreatureHabitat&&!l?`
              <div class="quest-card-mini" style="margin-bottom:6px;font-size:12px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                  <strong>${d(a.creatureNickname||p.creatureName||p.name)}</strong>
                  <span class="morph-pill ${a.creatureMorph==="radiant"?"radiant":a.creatureMorph==="mystic"?"mystic":""}">
                    ${Za[a.creatureMorph??"normal"].badge}
                  </span>
                </div>
                <div>Lv.${a.creatureBondLevel??1}/${Ja} · ${u[a.creatureStage??"baby"]} · Môi trường ${q?.score??50}% · No ${Math.round(a.creatureHunger??90)}%</div>
                <div class="hs-insp-actions-row" style="margin-top:6px;">
                  <button id="btnFeedBeast" type="button" class="brass-btn" style="flex:1;">Cho ăn</button>
                  <button id="btnInspOpenSuitcase" type="button" class="brass-btn gold-cta" style="flex:1;">Vali</button>
                </div>
              </div>
            `:""}

        ${p.isBackstage&&z&&!l?`
              <div class="hs-insp-drop-meta" style="color:${z.isShielded?"#15803d":"#dc2626"};">
                Che chắn: ${z.shieldCount}/${z.needed} ${z.isShielded?"✓ (+25% Sickle)":""}
              </div>
            `:""}

        ${p.id==="burrow_honeydukes_canon"&&!l?`
              <button id="btnInspOpenHoneydukesMatch3" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:6px;">Vào Bùa Gặt Honeydukes</button>
            `:""}

        ${(p.id==="burrow_owl_post"||p.id==="eeylops_owl_emporium")&&!l?'<button id="btnInspOpenOwlOrders" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:8px;">Mở Bảng Đơn Hàng Cú</button>':""}
        ${p.id==="burrow_feast_marquee"&&!l?'<button id="btnInspOpenFeastMarquee" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:8px;">Mở Đại Tiệc Mùa Gặt</button>':""}
        ${p.id==="floo_fireplace_gate"&&!l?'<button id="btnInspOpenNeighbors" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:8px;">Mở Sổ Hàng Xóm &amp; Cổng Floo</button>':""}
        ${p.id==="hp_shipping_bin_stall"&&!l?`<div class="hs-insp-actions-row" style="margin-bottom:8px;">
                <button id="btnInspOpenGardenScale" type="button" class="brass-btn gold-cta" style="flex:1;">✨ Quầy Cân &amp; Sạp 5p</button>
                <button id="btnInspOpenMineForge" type="button" class="brass-btn" style="flex:1;">📦 Thùng Xuất Hàng</button>
              </div>`:""}
        ${p.id==="hp_mineral_mine_entrance"&&!l?'<button id="btnInspOpenMineForge" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:8px;">⛏ Vào Hầm Mỏ 2 Tầng &amp; Lò Rèn 6 Bậc</button>':""}
        ${p.id==="hp_lotus_koi_pavilion"&&!l?`<div class="hs-insp-actions-row" style="margin-bottom:8px;">
                <button id="btnInspOpenLotusFishing" type="button" class="brass-btn gold-cta" style="flex:1;">🐟 Câu Cá Hồ Sen Ngọc</button>
                <button id="btnInspOpenMineForge" type="button" class="brass-btn" style="flex:1;">🪷 Hồ Tiên Sen Ngọc</button>
              </div>`:""}
        ${p.id==="hp_seaside_harbor_pier"&&!l?'<button id="btnInspOpenSeaFishing" type="button" class="brass-btn gold-cta" style="width:100%;margin-bottom:8px;">⚓ Câu Cá Biển Cornish &amp; Lồng Tôm Hùm</button>':""}
        ${p.id==="hp_cornish_lighthouse"&&!l?`<div class="hs-insp-actions-row" style="margin-bottom:8px;">
                <button id="btnInspOpenSeaFishing" type="button" class="brass-btn gold-cta" style="flex:1;">🌊 Câu Biển Cornish</button>
                <button id="btnInspOpenGardenScale" type="button" class="brass-btn" style="flex:1;">☄️ Quầy Đột Biến</button>
              </div>`:""}
        ${l?"":`<div class="hs-insp-actions-row">
                ${a.stars<5?`<button id="btnUpgStar" type="button" class="brass-btn hs-insp-upg-btn">${p.workshopGroupId?`Nâng ${a.stars+1}★ (+1 khay, −8% giờ lò)`:`Nâng ${a.stars+1}★`} · 🌟${en(a.stars)} + 🪙${v.toLocaleString("vi-VN")}</button>`:'<span class="hs-insp-max-stars">5★ Tối đa</span>'}
              </div>`}
        ${!a.isIndestructible&&!e.sim.isVisitingNeighbor?`<div class="inspector-build-actions ${!l&&e.sim.canStashBuilding(a.uid)?"has-stash":""}" role="group" aria-label="Thao tác công trình">
                <button id="btnMoveThis" type="button" class="brass-btn hs-insp-move-btn" title="Dời công trình miễn phí (0 Sickle)">Dời</button>
                <button id="btnRotateThis" type="button" class="brass-btn" title="Xoay hướng công trình 90°">Xoay</button>
                ${!l&&e.sim.canStashBuilding(a.uid)?'<button id="btnStashThis" type="button" class="brass-btn hs-insp-stash-btn" title="Cất vào Kho Trang Trí (đặt lại miễn phí 0 Sickle)">Cất</button>':""}
                <button id="btnDeleteThis" type="button" class="brass-btn inspector-delete-btn" title="Xóa công trình">Xóa</button>
              </div>`:""}
      `,O>0&&(t.scrollTop=O);const G=t.querySelector("#inpBuildingPrice");G&&(e.wireRangeProgressFallback(G),G.addEventListener("input",()=>{const x=Number(G.value);e.sim.setBuildingCustomPrice(a.uid,x);const N=e.sim.getEffectivePrice(a,p),I=t.querySelector("#lblBuildingPriceVal");I&&(I.textContent=`${N} Sickle`);const j=e.sim.getPriceValueVerdict(a,p),K=t.querySelector("#lblPriceVerdict");K&&(K.textContent=j.label,K.style.color=j.color);const Q=e.sim.getBuildingProductionPerCycle(a,p),Y=t.querySelector("#lblBuildingProdVal");Y&&(Y.textContent=`+${Q.galleons} 🪙 & +${Q.xp} ⭐`)})),t.querySelector("#btnCloseInsp")?.addEventListener("click",()=>{e.inspectSelection=null,ee(e)}),t.querySelector("#btnInspUnveilBuilding")?.addEventListener("click",()=>{e.sim.unveilBuilding(a.uid),e.inspectSelection=null,e.refreshAll()}),t.querySelector("#btnInspPlayMinigameSpeed")?.addEventListener("click",()=>{e.sim.preferredSpeedupBuildingUid=a.uid,e.inspectSelection=null,e.refreshAll(),e.openTrialMinigame()}),t.querySelector("#btnInspQuizSpeed")?.addEventListener("click",()=>{e.sim.preferredSpeedupBuildingUid=a.uid,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(e.activeSeedCropId??"ottery_wheat")}),t.querySelector("#btnFinishNowSand")?.addEventListener("click",()=>{e.sim.speedUpWithTimeSand(a.uid,!0),ee(e)}),t.querySelector("#btnUseOneSand")?.addEventListener("click",()=>{e.sim.speedUpWithTimeSand(a.uid,!1),ee(e),e.refreshHeader()}),t.querySelectorAll("[data-use-morning-dew]").forEach(x=>{x.addEventListener("click",()=>{const N=e.sim.useMorningDewPhial(a.uid);e.showToast(N.msg,N.ok?"🧪":"⏳"),ee(e),e.refreshHeader()})}),t.querySelector("#btnCollectSingle")?.addEventListener("click",()=>{e.sim.harvestBuildingBubble(a.uid),ee(e)}),t.querySelector("#btnInspOpenSeedQuiz")?.addEventListener("click",()=>{const x=a.uid;e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(e.activeSeedCropId??"ottery_wheat",x)}),t.querySelector("#btnInspReplantLast")?.addEventListener("click",()=>{const x=e.sim.replantPlotLastCrop(a.uid);if(x.needSeedAcquire&&x.cropId){const N=a.uid;e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(x.cropId,N);return}e.showToast(x.msg,x.ok?"🌱":"🪙"),x.ok?(e.inspectSelection=null,e.refreshAll()):ee(e)}),t.querySelector("#btnInspReviveTree")?.addEventListener("click",()=>{const x=e.sim.reviveFruitTree(a.uid);e.showToast(x.msg,x.ok?"🍎":"🌿"),ee(e),e.refreshHeader()}),t.querySelectorAll("[data-plant-crop]").forEach(x=>{x.addEventListener("click",()=>{const N=x.dataset.plantCrop,I=e.sim.plantCropOnPlot(a.uid,N);if(I.needSeedAcquire){const j=a.uid;e.activeSeedCropId=null,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(N,j);return}if(e.showToast(I.msg,I.ok?"🌱":"🪙"),I.ok){const j=!!e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(N)>0;e.activeSeedCropId=j?N:null,e.seedTrayOpen=!1,e.inspectSelection=null,e.refreshAll();return}ee(e),e.renderSeedTray(),e.refreshFloatingBanner()})}),t.querySelectorAll("[data-insp-buy-seed]").forEach(x=>{x.addEventListener("click",N=>{N.stopPropagation();const I=x.dataset.inspBuySeed,j=e.sim.buyCropSeedWithGold(I,1);e.showToast(j.msg,j.ok?"🌱":"🪙"),j.ok&&(e.activeSeedCropId=I,ee(e),e.renderSeedTray(),e.refreshHeader(),e.refreshFloatingBanner())})}),t.querySelectorAll("[data-insp-seed-filter]").forEach(x=>{x.addEventListener("click",()=>{const N=x.dataset.inspSeedFilter;(N==="all"||N==="flowers"||N==="crops")&&(e.seedFilterMode=N,ee(e))})}),t.querySelectorAll("[data-stock-animal]").forEach(x=>{x.addEventListener("click",()=>{const N=x.dataset.stockAnimal,I=e.sim.stockAnimalOnPasture(a.uid,N);if(e.showToast(I.msg,I.ok?Re[N]?.emoji??"🐾":"🪙"),I.ok){e.activePastureAnimalId=null,e.pastureTrayOpen=!1,e.inspectSelection=null,e.refreshAll();return}ee(e)})}),t.querySelector("#btnInspFeedPasture")?.addEventListener("click",()=>{const x=e.sim.feedAnimalPasture(a.uid);e.showToast(x.msg,x.ok?"🌾":"⏳"),ee(e)}),t.querySelector("#btnInspFeedPastureGourmet")?.addEventListener("click",()=>{const x=e.sim.feedAnimalPastureGourmet(a.uid);e.showToast(x.msg,x.ok?"🌽":"🧺"),ee(e),e.refreshHeader()}),t.querySelectorAll("[data-insp-upgrade-soil]").forEach(x=>{x.addEventListener("click",()=>{const N=e.sim.upgradePlotSoilTier(a.uid);e.showToast(N.msg,N.ok?"🌱":"🪙"),ee(e),e.refreshHeader()})}),t.querySelectorAll("[data-insp-compost-plot]").forEach(x=>{x.addEventListener("click",()=>{const N=e.sim.fertilizeCropPlotWithCompost(a.uid);e.showToast(N.msg,N.ok?"🌿":"🧺"),ee(e),e.refreshHeader()})}),t.querySelector("#btnInspHarvestPasture")?.addEventListener("click",()=>{const x=e.sim.harvestAnimalPasture(a.uid);e.showToast(x.msg,x.ok?"🧺":"⏳"),ee(e)}),t.querySelector("#btnInspClearPasture")?.addEventListener("click",()=>{const x=e.sim.clearAnimalFromPasture(a.uid);e.showToast(x.msg,x.ok?"🐾":"⚠️"),ee(e)}),t.querySelector("#btnInspWaterCrop")?.addEventListener("click",()=>{const x=e.sim.waterCropPlot(a.uid);e.showToast(x.msg,x.ok?"💧":"⏳"),ee(e)}),t.querySelector("#btnInspHarvestCrop")?.addEventListener("click",()=>{const x=e.sim.harvestCropPlot(a.uid);e.showToast(x.msg,x.ok?"🌾":"🏡"),ee(e)}),t.querySelector("#btnInspCollectGoods")?.addEventListener("click",()=>{e.sim.harvestBuildingBubble(a.uid),ee(e)}),t.querySelectorAll("[data-ws-enqueue]").forEach(x=>{x.addEventListener("click",()=>{const N=x.dataset.wsEnqueue,I=e.sim.enqueueWorkshopRecipe(a.uid,N);e.showToast(I.msg,I.ok?"🔥":"🧺"),ee(e)})}),t.querySelector("#btnInspSpeedSlot")?.addEventListener("click",()=>{e.sim.speedUpWorkshopSlot(a.uid),ee(e)}),t.querySelectorAll("[data-ws-cancel-slot]").forEach(x=>{x.addEventListener("click",N=>{N.stopPropagation();const I=Number(x.dataset.wsCancelSlot);if(!Number.isInteger(I)||I<1)return;const j=e.sim.cancelWorkshopQueueSlot(a.uid,I);j.ok||e.showToast(j.msg,"⚠️"),ee(e),e.refreshHeader()})}),t.querySelector("#btnInspExpandWsSlot")?.addEventListener("click",()=>{const x=e.sim.expandWorkshopQueueSlot(a.uid);x.ok||e.showToast(x.msg,"🪙"),ee(e),e.refreshHeader()}),t.querySelector("#btnRepairRide")?.addEventListener("click",()=>{e.sim.repairBuilding(a.uid),ee(e)}),t.querySelector("#btnAutoLoopCoaster")?.addEventListener("click",()=>{e.sim.autoBuildCoasterForStation(a.uid),ee(e)}),t.querySelector("#btnEnterRideCam")?.addEventListener("click",()=>{e.rideCamUid=a.uid,e.inspectSelection=null,ee(e),e.refreshFloatingBanner(),e.showToast(`🎥 Đang ngồi thử trên "${p.name}"! Nhấn Esc hoặc nút Rời Tàu để thoát.`,"🎢")}),t.querySelector("#btnInspOpenWorkshop")?.addEventListener("click",()=>{e.openWorkshopDialog("brew")}),t.querySelector("#btnInspFireworks")?.addEventListener("click",()=>{e.sim.launchFireworksShow(10),e.showToast("🎆 Rồng Lửa bay vút lên bầu trời đêm!","🎆")}),t.querySelector("#btnFeedBeast")?.addEventListener("click",()=>{e.sim.feedCreature(a.uid),ee(e)}),t.querySelector("#btnInspOpenSuitcase")?.addEventListener("click",()=>{e.openSuitcaseDialog("care",a.uid)}),t.querySelector("#btnInspOpenHoneydukesMatch3")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openMatch3Dialog()}),t.querySelector("#btnInspOpenOwlOrders")?.addEventListener("click",()=>{e.inspectSelection=null,e.activeQuestTab="orders",e.refreshAll(),e.renderQuestDialog(),e.root.querySelector("#questDialog")?.showModal()}),t.querySelector("#btnInspOpenFeastMarquee")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openHarvestFeastDialog()}),t.querySelector("#btnInspOpenNeighbors")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openNeighborDialog("friends")}),t.querySelector("#btnInspTogglePlotLock")?.addEventListener("click",()=>{const x=On(e.sim,a.uid);e.showToast(x.msg,x.locked?"🔒":"🔓"),ee(e)}),t.querySelector("#btnInspOpenGardenScale")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openWorkshopDialog("garden")}),t.querySelector("#btnInspOpenMineForge")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openWorkshopDialog("mine")}),t.querySelector("#btnInspOpenLotusFishing")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openRiverFishingDialog("lotus_lake")}),t.querySelector("#btnInspOpenSeaFishing")?.addEventListener("click",()=>{e.inspectSelection=null,e.refreshAll(),e.openRiverFishingDialog("cornish_sea")}),t.querySelector("#btnUpgStar")?.addEventListener("click",()=>{const x=e.sim.upgradeBuildingStar(a.uid);e.showToast(x.msg,x.ok?"🌟":"🪙"),ee(e)}),t.querySelector("#btnMoveThis")?.addEventListener("click",()=>{oe(e),e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!1,e.movingBuildingUid=a.uid,e.rotation=a.rotation,e.inspectSelection=null,e.collapseBuildDock(),e.onStartMoveBuilding?.(a.uid),e.refreshAll(),e.showToast(`✋ Đang nhấc "${p.name}" — chạm ô đất mới trên bản đồ để đặt xuống!`,"✋")}),t.querySelector("#btnStashThis")?.addEventListener("click",()=>{const x=e.sim.stashBuilding(a.uid);x.ok&&(e.inspectSelection=null,e.refreshAll()),e.showToast(x.msg,x.ok?"📦":"⚠️")}),t.querySelector("#btnRotateThis")?.addEventListener("click",()=>{const x=e.sim.rotatePlacedBuilding(a.uid);if(!x.ok){e.showToast(x.reason??"Không thể xoay công trình tại vị trí này!","⚠️");return}e.rotation=x.newRotation??a.rotation,ee(e),e.refreshHeader(),e.refreshDock(),e.showToast(`🔄 Đã xoay "${p.name}" (${(x.newRotation??0)*90}°)`,"🔄")}),t.querySelector("#btnDeleteThis")?.addEventListener("click",()=>{const x=e.sim.getRemovalLossText(a.gx,a.gy);x?e.askConfirm(x).then(N=>{N&&U()}):U()});const U=()=>{e.sim.beginBuildStroke();let x=!1;try{x=e.sim.removeAtTile(a.gx,a.gy)}finally{e.sim.commitBuildStroke()}x&&(e.inspectSelection=null,e.refreshAll(),e.showToast(`🧹 Đã xóa "${p.name}" (có thể bấm ↶ Hoàn tác trong Xây Dựng nếu nhầm).`,"🧹"))};return}if(e.inspectSelection.kind==="staff"){delete t.dataset.inspSig;const n=e.inspectSelection.id,a=e.sim.staff.find(l=>l.id===n);if(!a){e.inspectSelection=null,t.classList.add("hidden"),e.syncHudFocusVisibility();return}const p=e.sim.state.staffPatrolZones?.[a.id]??a.patrolZoneId??"all",o=new Set(e.sim.state.unlockedZones);t.classList.remove("hidden"),t.classList.remove("inspector-wide-ws"),e.syncHudFocusVisibility(),t.innerHTML=`
        <div class="inspector-header-bar">
          <div class="hs-insp-title">${d(a.name)}</div>
          <button id="btnCloseInsp" type="button" class="brass-btn hs-insp-icon-btn" aria-label="Đóng bảng chi tiết">✕</button>
        </div>

        <div class="hs-insp-drop-meta">"${d(a.actionText)}"</div>

        <div class="hs-insp-actions-row">
          <select id="selInspPatrolZone" aria-label="Khu vực tuần tra" style="flex:1;min-height:40px;padding:6px 8px;border-radius:8px;border:1px solid var(--hs-brass);background:#fffdf7;color:#3a2615;font-weight:700;">
            <option value="all" ${p==="all"?"selected":""}>Toàn bộ</option>
            ${Qe.filter(l=>e.sim.state.sandboxMode||o.has(l.id)).map(l=>`<option value="${l.id}" ${p===l.id?"selected":""}>${l.name}</option>`).join("")}
          </select>
          <button id="btnPickInspStaff" type="button" class="brass-btn gold-cta">Gắp</button>
        </div>
      `,t.querySelector("#btnCloseInsp")?.addEventListener("click",()=>{e.inspectSelection=null,ee(e)}),t.querySelector("#selInspPatrolZone")?.addEventListener("change",l=>{const g=l.currentTarget.value;e.sim.setStaffPatrolZone(a.id,g),e.showToast(`Đã phân công ${a.name}.`,"📍")}),t.querySelector("#btnPickInspStaff")?.addEventListener("click",()=>{oe(e),e.pincerActive=!0,e.pincerPicked={kind:"staff",id:a.id,label:a.name},e.inspectSelection=null,e.refreshAll()});return}if(e.inspectSelection.kind==="zone"){delete t.dataset.inspSig;const n=oa(e.inspectSelection.zoneId),a=fs(n),p=n.unlockCost>0?` · ${n.unlockCost.toLocaleString("vi-VN")} Sickle`:"",o=e.sim.state.level>=n.unlockLevel||e.sim.state.sandboxMode;t.classList.remove("hidden"),t.classList.remove("inspector-wide-ws"),e.syncHudFocusVisibility(),t.innerHTML=`
        <div class="inspector-header-bar">
          <div>
            <div class="hs-insp-title">${d(n.name)}</div>
            <div class="hs-insp-meta">Cấp ${n.unlockLevel} · 🌟 ${a}${p}</div>
          </div>
          <button id="btnCloseInsp" type="button" class="brass-btn hs-insp-icon-btn" aria-label="Đóng bảng chi tiết">✕</button>
        </div>
        <button id="btnConfirmUnlockZone" type="button" class="brass-btn ${o?"gold-cta":""}" style="width:100%;">Mở khu vực · 🌟 ${a}${p}</button>
      `,t.querySelector("#btnCloseInsp")?.addEventListener("click",()=>{e.inspectSelection=null,ee(e)}),t.querySelector("#btnConfirmUnlockZone")?.addEventListener("click",()=>{const l=e.sim.unlockZone(n.id);e.showToast(l.msg,l.ok?"✨":"🔒"),l.ok&&(e.inspectSelection=null,e.refreshAll())})}}const bt=300,Zi=[1,2,3,4,5,6,7];function xs(e,t=Date.now()){const i=e.sim.ensureCountyFair(t),s=e.sim.ensureMultitaskBoard(t),n=!!e.sim.state.sandboxMode;let a=0;for(const l of i.baskets)!l.fulfilled&&(n||e.sim.getFarmItemCount(l.itemId)>=l.qty)&&(a+=1);for(const l of ra)!i.claimedRibbonTiers.includes(l.tier)&&(n||i.dailyRibbons>=l.ribbonsRequired)&&(a+=1);for(const l of ca)!i.claimedStampMilestones.includes(l.dayTarget)&&(n||i.calendarStamps>=l.dayTarget)&&(a+=1);const p=da(s,n);let o=0;for(const l of s.slots)!!!(l.trashedUntilAt&&l.trashedUntilAt>t)&&(n||l.progress>=l.target)&&(o+=1);return a+=n?o:Math.min(o,p.dailyRemaining),a}function Ji(e,t=Date.now()){const i=e.sim.ensureCountyFair(t),s=e.sim.ensureMultitaskBoard(t),n=!!e.sim.state.sandboxMode,a=Math.max(0,Math.floor(i.dailyRibbons??0)),p=Math.min(100,Math.round(a/bt*100)),o=i.dailyStampedDayKey===i.dayKey,l=ra.map(w=>{const h=i.claimedRibbonTiers.includes(w.tier),T=n||a>=w.ribbonsRequired,E=!h&&T,b=h?"is-claimed":E?"is-ready":"is-locked",k=h?"✓ Đã nhận":E?"🎁 Nhận":`🔒 ${w.ribbonsRequired} 🎀`;return`
      <button
        type="button"
        class="hs-cf-ms-pill ${b}"
        data-cf-claim-ribbon="${w.tier}"
        ${E?"":"disabled"}
        title="${d(w.labelVi)}: ${d(w.rewardLabelVi)}"
      >
        <span class="hs-cf-ms-tier">${w.ribbonsRequired} 🎀 Ruy-băng</span>
        <span class="hs-cf-ms-rew">${d(w.rewardLabelVi)}</span>
        <span class="hs-cf-ms-cta">${k}</span>
      </button>
    `}).join(""),g=i.baskets.map(w=>{const h=le(w.itemId),T=e.sim.getFarmItemCount(w.itemId),E=!w.fulfilled&&(n||T>=w.qty),b=n?`∞/${w.qty}`:`${T}/${w.qty}`,k=w.fulfilled?'<span class="hs-cf-done-pill">✓ Đã giao xong</span>':E?`<button type="button" class="hs-cf-btn is-green" data-cf-fulfill-basket="${d(w.id)}">🎁 Giao Giỏ</button>`:`<button type="button" class="hs-cf-btn is-paper" data-cf-find-item="${d(w.itemId)}" title="Đi tới ruộng hoặc xưởng sản xuất ${d(h.name)}">→ Tìm nguồn</button>`;return`
        <article class="hs-cf-basket-card ${w.fulfilled?"is-done":E?"is-ready":""}">
          <div class="hs-cf-basket-head">
            <span class="hs-cf-basket-title">${d(w.titleVi)}</span>
            <span class="hs-cf-ribbon-tag">+${w.rewardRibbons} 🎀</span>
          </div>
          <div class="hs-cf-basket-item">
            <img src="${h.iconSrc}" alt="${d(h.name)}" class="hs-cf-basket-img" draggable="false" />
            <div class="hs-cf-basket-meta">
              <div class="hs-cf-basket-name">${d(h.name)}</div>
              <div class="hs-cf-basket-stock ${E||w.fulfilled?"is-ok":"is-lack"}">Kho: ${b}</div>
            </div>
          </div>
          <div class="hs-cf-rew-row">
            <span class="hs-cf-rew-chip">+🪙${w.rewardSickle} Sickle</span>
            <span class="hs-cf-rew-chip">+⭐${w.rewardXp}</span>
          </div>
          <div class="hs-cf-basket-cta">${k}</div>
        </article>
      `}).join(""),S=Zi.map(w=>{const h=w<=i.calendarStamps,T=!h&&w===i.calendarStamps+1,E=w===3||w===5||w===7;return`
      <div class="hs-cf-stamp-cell ${h?"is-stamped":""} ${T?"is-next":""} ${E?"is-milestone":""}" role="listitem">
        <span class="hs-cf-stamp-day">Ngày ${w}</span>
        <span class="hs-cf-stamp-mark" aria-hidden="true">${h?"✓":E?"🎁":"·"}</span>
      </div>
    `}).join(""),v=ca.map(w=>{const h=i.claimedStampMilestones.includes(w.dayTarget),T=!h&&(n||i.calendarStamps>=w.dayTarget);return`
      <div class="hs-cf-stamp-chest ${h?"is-claimed":T?"is-ready":"is-locked"}">
        <div class="hs-cf-stamp-chest-info">
          <div class="hs-cf-stamp-chest-title">🏆 Mốc Ngày ${w.dayTarget}</div>
          <div class="hs-cf-stamp-chest-rew">${d(w.rewardLabelVi)}</div>
        </div>
        ${h?'<span class="hs-cf-done-pill">✓ Đã mở</span>':`<button type="button" class="hs-cf-btn ${T?"is-gold":"is-muted"}" data-cf-claim-stamp="${w.dayTarget}" ${T?"":"disabled"}>${T?"🎁 Mở rương":`🔒 ${i.calendarStamps}/${w.dayTarget}`}</button>`}
      </div>
    `}).join(""),R=da(s,n),r=s.slots.filter(w=>!(w.trashedUntilAt&&w.trashedUntilAt>t)).length,y=s.slots.filter(w=>!!!(w.trashedUntilAt&&w.trashedUntilAt>t)&&(n||w.progress>=w.target)).length,L=n?y:Math.min(y,R.dailyRemaining),H=s.slots.map(w=>{if(!!(w.trashedUntilAt&&w.trashedUntilAt>t)){const b=Math.max(1,Math.ceil((w.trashedUntilAt-t)/1e3));return`
          <article class="hs-mt-card is-trashed" data-mt-slot="${w.slotIndex}">
            <div class="hs-mt-head">
              <span class="hs-mt-slot-tag">Ô #${w.slotIndex+1}</span>
              <span class="hs-mt-cd-pill">⏳ <span data-mt-trash-end="${w.trashedUntilAt}">${se(b)}</span></span>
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
          <div class="hs-mt-title">${w.emoji} ${d(w.titleVi)}</div>
          <div class="hs-mt-bar" role="progressbar" aria-label="${d(w.titleVi)}" aria-valuemin="0" aria-valuemax="${w.target}" aria-valuenow="${Math.min(w.progress,w.target)}">
            <div class="hs-mt-bar-fill ${T?"is-done":""}" style="width:${E}%"></div>
          </div>
          <div class="hs-cf-rew-row">
            <span class="hs-cf-rew-chip is-ribbon">+${w.rewardRibbons} 🎀 Ruy-băng</span>
            <span class="hs-cf-rew-chip">+🪙${w.rewardSickle}</span>
            <span class="hs-cf-rew-chip">+⭐${w.rewardXp}</span>
          </div>
          <div class="hs-mt-actions">
            ${R.limitReached?'<span class="hs-mt-running-pill">⏳ Hẹn 00:00</span>':`${T?`<button type="button" class="hs-cf-btn is-green" data-mt-claim-slot="${w.slotIndex}">🎁 Nhận</button>`:'<span class="hs-mt-running-pill">Đang chạy song song</span>'}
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
              <span class="hs-glance-chip is-gold">🎀 Ruy-băng hôm nay ${a}/${bt}</span>
              <span class="hs-glance-chip ${o?"is-ok":""}">📅 Tem 7 ngày ${i.calendarStamps}/7</span>
            </div>
          </div>
          <div class="hs-cf-ribbon-counter">
            <strong class="hs-cf-ribbon-val">${a}/${bt}</strong>
            <span class="hs-cf-ribbon-unit">Ruy-băng</span>
          </div>
        </div>

        <div class="hs-cf-progress-wrap">
          <div class="hs-cf-progress-bar" role="progressbar" aria-label="Tiến độ Ruy-băng Hội Chợ" aria-valuemin="0" aria-valuemax="${bt}" aria-valuenow="${Math.min(a,bt)}">
            <div class="hs-cf-progress-fill" style="width:${p}%"></div>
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
        <div class="hs-cf-stamp-strip" role="list" aria-label="Lịch đóng dấu 7 ngày Hội Chợ">${S}</div>
        <div class="hs-cf-stamp-chests">${v}</div>
      </div>

      <div class="hs-cf-card hs-mt-section">
        <div class="hs-cf-header">
          <div class="hs-cf-header-copy">
            <h3 class="hs-cf-title">⭐ Bảng Sự Kiện Đa Nhiệm (4 Ô)</h3>
            <div class="hs-cf-sub hs-glance-strip" title="Tối đa ${R.dailyLimit} việc Đa Nhiệm/ngày (làm mới lúc 00:00 giờ VN) · Đổi việc miễn phí mỗi 5 phút">
              <span class="hs-glance-chip ${R.limitReached?"is-gold":"is-ok"}">⭐ Hôm nay ${n?"∞":`${R.dailyClaimed}/${R.dailyLimit}`}</span>
              <span class="hs-glance-chip">⚡ ${r}/4 ô</span>
            </div>
          </div>
          <span class="hs-cf-badge-pill ${L>0?"is-ready":""}">
            ${R.limitReached?"⏳ 00:00":L>0?`🎁 ${L} sẵn sàng`:`Tổng xong: ${s.completedCount}`}
          </span>
        </div>
        ${R.limitReached?`<div class="quest-card-mini" style="margin-bottom:8px;padding:8px 10px;font-size:12px;font-weight:700;color:var(--ink);">⏳ Đã hoàn thành đủ ${R.dailyLimit}/${R.dailyLimit} việc Đa Nhiệm hôm nay · Làm mới sau ${se(as(t))}</div>`:""}
        <div class="hs-mt-grid">${H}</div>
      </div>
    </section>
  `}function eo(e,t=Date.now()){const i=e.sim.getRiverBoatForecastInfo(t),s=!!e.sim.state.sandboxMode,n=i.boatArrivedAt+i.earlyBirdWindowSec*1e3,a=i.earlyBirdActive?`
      <div class="hs-boat-early-pill is-active">
        <span>⚡ Xuất Bến Sớm (${d(i.earlyBirdBonusLabelVi)})</span>
        <strong class="hs-boat-early-cd">⏳ <span data-boat-early-end="${n}">${se(i.earlyBirdLeftSec)}</span></strong>
      </div>
    `:`
      <div class="hs-boat-early-pill is-expired" title="Đã qua khung Xuất Bến Sớm 2 giờ — chuyến kế tiếp sẽ mở lại thưởng +30% Sickle và +1 Phân Ủ">
        <span>⏳ Hết khung 2h · Chuyến sau: +30% 🪙 +1 🌿</span>
      </div>
    `,p=i.nextCargoPreview.map(l=>{const g=s||l.haveInBarn>=l.qtyRequired;return`
        <div class="hs-boat-forecast-item ${g?"is-ok":""}">
          <img src="${l.iconSrc}" alt="${d(l.nameVi)}" class="hs-boat-forecast-img" draggable="false" />
          <div class="hs-boat-forecast-copy">
            <div class="hs-boat-forecast-name">${d(l.nameVi)} ×${l.qtyRequired}</div>
            <div class="hs-boat-forecast-stock ${g?"is-ok":"is-short"}">
              Kho: ${s?"∞":l.haveInBarn}/${l.qtyRequired}
            </div>
          </div>
          ${g?'<span class="hs-boat-forecast-ok">✓ Đủ</span>':`<button type="button" class="brass-btn hs-boat-prep-btn" data-jump-cargo-item="${d(l.farmItemId)}" title="Chuẩn bị trước ${d(l.nameVi)} cho chuyến tàu sau">→ Chuẩn bị</button>`}
        </div>
      `}).join(""),o=`
    <section class="hs-boat-forecast-card" aria-label="Dự báo hàng chuyến tàu kế tiếp">
      <div class="hs-boat-forecast-head">
        <strong class="hs-boat-forecast-title">🗺️ Dự Báo Tàu #${i.nextTrainIndex}</strong>
        <span class="hs-boat-forecast-sub" title="Chuẩn bị sẵn hàng trong Kho Đỏ để ăn trọn thưởng Xuất Bến Sớm (+30% Sickle và +1 Phân Ủ)">⚡ Gom sớm → +30% 🪙 +1 🌿</span>
      </div>
      <div class="hs-boat-forecast-grid">${p}</div>
    </section>
  `;return{earlyBirdBannerHtml:a,forecastSectionHtml:o}}function wa(e,t,i){if(e.dataset.cfFulfillBasket){const s=t.sim.fulfillCountyFairBasket(e.dataset.cfFulfillBasket);return s.ok||t.showToast(s.msg,"📦"),i(),t.refreshHeader(),t.refreshHarvestFeastBadges(),!0}if(e.dataset.cfFindItem){const s=e.dataset.cfFindItem;return t.root.querySelector("#harvestFeastDialog")?.close(),t.root.querySelector("#workshopDialog")?.close(),t.jumpToMissingFarmItem(s),!0}if(e.dataset.cfClaimRibbon){const s=Number(e.dataset.cfClaimRibbon);if(s===100||s===200||s===300){const n=t.sim.claimCountyFairRibbonMilestone(s);n.ok||t.showToast(n.msg,"🎁"),i(),t.refreshHeader(),t.refreshHarvestFeastBadges()}return!0}if(e.dataset.cfClaimStamp){const s=Number(e.dataset.cfClaimStamp);if(s===3||s===5||s===7){const n=t.sim.claimCountyFairStampMilestone(s);n.ok||t.showToast(n.msg,"🏆"),i(),t.refreshHeader(),t.refreshHarvestFeastBadges()}return!0}if(e.dataset.mtClaimSlot!==void 0){const s=Number(e.dataset.mtClaimSlot);if(Number.isInteger(s)){const n=t.sim.claimMultitaskSlot(s);n.ok||t.showToast(n.msg,"⭐"),i(),t.refreshHeader(),t.refreshHarvestFeastBadges()}return!0}if(e.dataset.mtTrashSlot!==void 0){const s=Number(e.dataset.mtTrashSlot);if(Number.isInteger(s)){const n=t.sim.trashMultitaskSlot(s);n.ok||t.showToast(n.msg,"🧹"),i(),t.refreshHarvestFeastBadges()}return!0}return!1}function to(e,t,i){typeof e.querySelectorAll=="function"&&e.querySelectorAll("[data-cf-fulfill-basket], [data-cf-find-item], [data-cf-claim-ribbon], [data-cf-claim-stamp], [data-mt-claim-slot], [data-mt-trash-slot]").forEach(s=>{s.addEventListener("click",()=>{s.disabled||wa(s,t,i)})})}function so(e,t,i=Date.now()){if(t.sim.tickMultitaskBoard(i))return!0;let s=!1;return e.querySelectorAll("[data-mt-trash-end]").forEach(n=>{const a=Number(n.dataset.mtTrashEnd);if(!Number.isFinite(a))return;const p=Math.max(0,Math.ceil((a-i)/1e3));n.textContent=se(p),p<=0&&(s=!0)}),s}function Js(e,t,i=Date.now()){let s=!1;return t.activeWorkshopTab==="market"?so(e,t,i):(t.activeWorkshopTab==="cargo"&&e.querySelectorAll("[data-boat-early-end]").forEach(n=>{const a=Number(n.dataset.boatEarlyEnd);if(!Number.isFinite(a))return;const p=Math.max(0,Math.ceil((a-i)/1e3));n.textContent=se(p),p<=0&&(s=!0)}),s)}const Dt="/game/trang-trai-hang-soc/sprites/";function ao(e,t=Date.now()){const i=e.sim,s=i.state,n=$s(i),a=Fn(i,t),p=Vn(i,t),o=vi(t),l=i.getCurrentWeather(t),g=n.trophyHarvests.filter(h=>!h.locked),S=g.reduce((h,T)=>h+_s(T.cropId,T.weightKg,T.variant,T.mutations,s.level),0),v=a.offers.map(h=>{const T=ue[h.cropId],E=!s.sandboxMode&&s.level<T.unlockLevel,b=!s.sandboxMode&&(!h.inStock||h.qtyLeft<=0),k=!E&&!b&&(s.sandboxMode||s.galleons>=h.unitCost);return`
        <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <img src="${wt(h.cropId)}" alt="${d(T.name)}" style="width:36px;height:36px;object-fit:contain;" />
            <div style="flex:1;min-width:0;">
              <div class="hs-card-title" style="font-size:13px;">${d(T.name)}</div>
              <div style="font-size:11px;opacity:0.82;">
                ${h.isRareMultiHarvest?"♻️ Thu nhiều vụ":"🌱 Một vụ"} · Còn <strong>${s.sandboxMode?"∞":h.qtyLeft}/${h.qtyTotal}</strong>
              </div>
            </div>
          </div>
          <button
            type="button"
            class="brass-btn ${k?"gold-cta":""}"
            data-gg-buy-seed="${h.cropId}"
            ${E||b?"disabled":""}
            style="width:100%;padding:5px 8px;font-size:12px;"
          >
            ${E?`🔒 Mở ở Cấp ${T.unlockLevel}`:b?"Hết lô phiên này":`🪙 Mua 1 hạt (${s.sandboxMode?"0":h.unitCost.toLocaleString("vi-VN")} Sickle)`}
          </button>
        </div>
      `}).join(""),R=p.offers.map(h=>{const T=jt[h.kind],E=n.gearInventory[h.kind]??0,b=!s.sandboxMode&&s.level<T.unlockLevel,k=!s.sandboxMode&&(!h.inStock||h.qtyLeft<=0),_=!b&&!k&&(s.sandboxMode||s.galleons>=h.unitCost),A=h.kind==="sprinkler_basic"||h.kind==="sprinkler_silver"||h.kind==="sprinkler_master"||h.kind==="lightning_rod"||h.kind==="star_caller";return`
        <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <img src="${Dt}${T.iconKey}.webp" alt="${d(T.nameVi)}" style="width:36px;height:36px;object-fit:contain;" />
            <div style="flex:1;min-width:0;">
              <div class="hs-card-title" style="font-size:13px;">${d(T.nameVi)}</div>
              <div style="font-size:11px;opacity:0.82;">${d(T.descVi)}</div>
              <div style="font-size:11px;font-weight:700;color:#92400e;">Túi: ×${E} · Kho phiên: ${s.sandboxMode?"∞":h.qtyLeft}/${h.qtyTotal}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button
              type="button"
              class="brass-btn ${_?"gold-cta":""}"
              data-gg-buy-gear="${h.kind}"
              ${b||k?"disabled":""}
              style="flex:1;padding:5px 8px;font-size:12px;"
            >
              ${b?`🔒 Cấp ${T.unlockLevel}`:k?"Hết":`🪙 ${s.sandboxMode?"0":h.unitCost.toLocaleString("vi-VN")}`}
            </button>
            ${A&&(E>0||s.sandboxMode)?`<button type="button" class="brass-btn" data-gg-deploy-gear="${h.kind}" style="padding:5px 8px;font-size:12px;" title="Đặt nhanh cạnh luống đất">📍 Đặt ruộng</button>`:""}
          </div>
        </div>
      `}).join(""),r=n.placedGear.length===0?'<div style="font-size:12px;opacity:0.78;">Chưa đặt Vòi Phun / Cột Thu Sét / Đèn Sao Băng nào trên vườn. Mua ở Sạp Dụng Cụ rồi bấm "Đặt ruộng"!</div>':`<div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${n.placedGear.map(h=>{const T=jt[h.kind],E=h.expiresAt>0?de(Math.max(0,Math.ceil((h.expiresAt-t)/1e3))):`${h.chargesLeft} lần`;return`<span class="hs-glance-chip is-ok">${d(T.nameVi)} (${h.gx},${h.gy}) · ${E}</span>`}).join("")}
        </div>`,y=n.trophyHarvests.length===0?`<div class="quest-card-mini" style="font-size:12px;opacity:0.84;">
          Tủ Quý đang trống. Khi thu hoạch cây có <strong>Đột Biến thời tiết</strong>, <strong>Biến Thể (Bạc/Hoàng Kim/Cầu Vồng)</strong> hoặc <strong>Quả Ngoại Cỡ</strong>, nông sản sẽ tự cân ký (kg) và trưng bày tại đây!
        </div>`:`<div class="grid-2col">
          ${n.trophyHarvests.map(h=>{const T=ue[h.cropId],E=Gn(h.variant,h.mutations),b=_s(h.cropId,h.weightKg,h.variant,h.mutations,s.level),k=ga[h.variant],_=h.mutations.map(A=>`<span class="hs-glance-chip" style="border-color:${os[A].color};">${d(os[A].labelVi)}</span>`).join("");return`
                <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
                  <div style="display:flex;align-items:flex-start;gap:8px;">
                    <img src="${wt(h.cropId)}" alt="${d(T.name)}" style="width:40px;height:40px;object-fit:contain;" />
                    <div style="flex:1;min-width:0;">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                        <span class="hs-card-title" style="font-size:13px;">${d(T.name)}</span>
                        <span style="font-size:11px;font-weight:700;color:#b45309;">${h.weightKg.toFixed(2)} kg</span>
                      </div>
                      <div class="hs-glance-strip" style="margin-top:4px;">
                        <span class="hs-glance-chip is-gold">${d(zn(h.sizeRank))}</span>
                        ${h.variant!=="normal"?`<span class="hs-glance-chip is-gold">${d(k.labelVi)} ×${k.mult}</span>`:""}
                        <span class="hs-glance-chip">Hệ số ×${E}</span>
                        ${_}
                      </div>
                    </div>
                  </div>
                  <div style="display:flex;gap:5px;flex-wrap:wrap;">
                    <button type="button" class="brass-btn" data-gg-lock-trophy="${d(h.id)}" style="padding:4px 8px;font-size:11px;" title="Khóa chống bán nhầm">
                      ${h.locked?"🔒 Đã khóa":"🔓 Khóa"}
                    </button>
                    <button type="button" class="brass-btn" data-gg-seedmaker-trophy="${d(h.id)}" data-gg-seedmaker-crop="${h.cropId}" ${h.locked?"disabled":""} style="padding:4px 8px;font-size:11px;" title="Ép thành 3 hạt mang Gen Tinh Tuyển">
                      🌱 Ép 3 hạt
                    </button>
                    <button type="button" class="brass-btn" data-gg-contest-trophy="${d(h.id)}" style="padding:4px 8px;font-size:11px;" title="Đem trái này dự Hội Thi Mùa Vụ">
                      🏆 Dự thi
                    </button>
                    <button type="button" class="brass-btn gold-cta" data-gg-sell-trophy="${d(h.id)}" ${h.locked?"disabled":""} style="flex:1;padding:4px 8px;font-size:12px;">
                      🪙 Bán +${b.toLocaleString("vi-VN")}
                    </button>
                  </div>
                </div>
              `}).join("")}
        </div>`,L=Un.filter(h=>(n.gearInventory[h]??0)>0),H=L.length>0?L.map(h=>`${jt[h].nameVi} ×${n.gearInventory[h]}`).join(" · "):"Chưa có dụng cụ dự trữ",w=Object.values(n.cropMaxWeightKg).reduce((h,T)=>Math.max(h,Number(T)||0),0);return`
    <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
      <div>
        <div class="hs-card-title">✨ Quầy Cân Đột Biến &amp; Sạp Hạt 5 Phút (Grow a Garden)</div>
        <div style="font-size:12px;opacity:0.84;">
          Thời tiết: <strong>${d(l.labelVi)}</strong> ·
          ${o.active?`<strong style="color:#7c3aed;">☄️ Mưa Sao Băng đang rơi (${se(o.remainingSec)})!</strong>`:`Đổi kho Sạp Hạt &amp; Dụng Cụ sau <strong>${se(a.remainingSec)}</strong>`}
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
        <div class="hs-card-title">🏆 Tủ Nông Sản Quý &amp; Quầy Cân (${n.trophyHarvests.length}/${jn})</div>
        <button
          type="button"
          class="brass-btn ${g.length>0?"gold-cta":""}"
          data-gg-sell-all="1"
          ${g.length===0?"disabled":""}
          style="padding:5px 10px;font-size:12px;"
        >
          🪙 Bán tất cả chưa khóa (${g.length} món · +${S.toLocaleString("vi-VN")} Sickle)
        </button>
      </div>
      ${y}
    </div>

    <div class="quest-card-mini">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
        <div class="hs-card-title">🌱 Sạp Hạt Xoay Vòng 5 Phút (gồm Cây Thu Nhiều Vụ)</div>
        <span class="hs-glance-chip">⏱️ Làm mới sau ${se(a.remainingSec)}</span>
      </div>
      <div class="grid-2col">${v}</div>
    </div>

    <div class="quest-card-mini">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
        <div class="hs-card-title">⚡ Tiệm Dụng Cụ &amp; Vòi Phun (${n.placedGear.length}/${Wn} đang đặt)</div>
        <span style="font-size:11px;opacity:0.82;">${d(H)}</span>
      </div>
      <div class="grid-2col" style="margin-bottom:8px;">${R}</div>
      ${r}
    </div>
  `}function no(e,t=Date.now()){const i=e.sim,s=i.state,n=ma(i),a=$s(i),p=Kn(i,t),o=ba(n),l=Math.max(0,Math.min(100,Math.round(p.current/Math.max(1,o)*100))),g=Math.max(0,Math.ceil((Qn-(t-n.lastHotSpringAt))/1e3)),S=s.sandboxMode||g<=0,v=s.sandboxMode||s.unlockedZones.includes("ho_sen_ngoc")||s.level>=12,R=Os.map(c=>{const f=Wt[c],m=n.ores[c]??0;return`
      <span class="hs-glance-chip ${m>0?"is-gold":""}">
        <img src="${Dt}ui_icon_mineral_ore.webp" alt="${d(f.nameVi)}" style="width:16px;height:16px;vertical-align:middle;" />
        ${d(f.nameVi)}: <strong>×${m}</strong>
      </span>
    `}).join(""),r=Object.keys(Fs).filter(c=>s.sandboxMode||i.getFarmItemCount(c)>0).slice(0,4),y=r.length>0?r.map(c=>{const f=Ve[c],m=Fs[c]??20,M=i.getFarmItemCount(c);return`
              <button type="button" class="brass-btn" data-hm-eat-dish="${c}" style="padding:4px 8px;font-size:12px;">
                🥧 ${d(f.name)} (+${m}⚡ · ×${s.sandboxMode?"∞":M})
              </button>
            `}).join(""):'<span style="font-size:11px;opacity:0.78;">Nấu đặc sản ở Lò Bánh / Quán Biển để ăn hồi Thể Lực Hầm Mỏ!</span>',L=Object.keys(Vs).map(c=>{const f=n.powerBerries.includes(c),m=Vs[c];return`
        <span class="hs-glance-chip ${f?"is-ok":""}" title="${d(m.hintVi)}">
          <img src="${Dt}ui_icon_power_berry.webp" alt="${d(m.nameVi)}" style="width:15px;height:15px;vertical-align:middle;opacity:${f?"1":"0.35"};" />
          ${f?"✓ ":""}${d(m.nameVi)}
        </span>
      `}).join(""),H=Xn.map(c=>{const f=Yn[c],m=n.toolTiers[c],M=hi(m),B=fi(m),q=!!M&&(s.sandboxMode||s.galleons>=(M?.sickleCost??0)&&(!M?.oreId||(n.ores[M.oreId]??0)>=M.oreQty));return`
      <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
        <div style="display:flex;align-items:center;gap:8px;">
          <img src="${Dt}${f.iconKey}.webp" alt="${d(f.nameVi)}" style="width:36px;height:36px;object-fit:contain;" />
          <div style="flex:1;min-width:0;">
            <div class="hs-card-title" style="font-size:13px;">${d(f.nameVi)}</div>
            <div style="font-size:12px;font-weight:700;color:#b45309;">${d(Zn[m])} ${c!=="fishing_rod"?`· Vùng ${B.labelVi}`:""}</div>
            <div style="font-size:11px;opacity:0.82;">${d(f.benefitSummaryVi)}</div>
          </div>
        </div>
        ${M?`<button type="button" class="brass-btn ${q?"gold-cta":""}" data-hm-upgrade-tool="${c}" style="width:100%;padding:5px 8px;font-size:12px;">
                🔨 ${d(M.labelVi)} (${s.sandboxMode?"0":M.sickleCost.toLocaleString("vi-VN")} Sickle${M.oreId?` + ${M.oreQty} ${d(Wt[M.oreId].nameVi)}`:""})
              </button>`:'<div style="font-size:12px;font-weight:700;color:#15803d;text-align:center;">✓ Đạt cấp Thần Khí Tối Thượng!</div>'}
      </div>
    `}).join(""),w=Object.keys(ue).filter(c=>s.sandboxMode||i.getFarmItemCount(c)>0).slice(0,4),h=w[0]??"ottery_wheat",T=ue[h],E=n.shippingBin.length===0?'<div style="font-size:12px;opacity:0.78;">Thùng Xuất Hàng đang trống. Bỏ nông sản hoặc quặng vào để chốt sổ cuối ngày (+15% giá bán Sickle)!</div>':`<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
          ${n.shippingBin.map(c=>`<span class="hs-glance-chip is-gold">${d(c.labelVi)} ×${c.qty} (${(c.qty*c.unitSickle).toLocaleString("vi-VN")} Sickle)</span>`).join("")}
        </div>`,b=[];for(const c of w.slice(0,3))b.push({id:c,label:ue[c].name,qty:i.getFarmItemCount(c)});for(const c of Os){const f=n.ores[c]??0;if((f>0||s.sandboxMode)&&(b.push({id:c,label:Wt[c].nameVi,qty:f}),b.length>=5))break}const k=Jn(i),_=a.trophyHarvests[0]??null,A=ua.slice(0,6).map(c=>{const f=c.id,m=ei(i,f),M=ti(i,f),B=si[f],q=[3,6,10].find(V=>!n.claimedHeartEvents.includes(`${f}:${V}`)),z=!!(q&&(s.sandboxMode||m>=q));return`
        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
          <div>
            <div class="hs-card-title" style="font-size:13px;">
              ${d(c.nameVi)} ${M?'<span class="hs-glance-chip is-gold">🎁 Sinh nhật ×3!</span>':""}
            </div>
            <div style="font-size:11px;opacity:0.84;">
              ❤ ${m}/10 Tim ${B?`· ${d(B.heartPerkVi)}`:""}
            </div>
          </div>
          ${q?`<button type="button" class="brass-btn ${z?"gold-cta":""}" data-hm-heart-event="${f}:${q}" ${z?"":"disabled"} style="padding:4px 8px;font-size:11px;">
                  ❤ Mở Sự Kiện ${q} Tim
                </button>`:'<span class="hs-glance-chip is-ok">✓ Đủ 10 Tim</span>'}
        </div>
      `}).join("");return`
    <div class="quest-card-mini">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
        <div class="hs-card-title">⛏ Hầm Mỏ 2 Tầng &amp; Thể Lực Hầm Mỏ (Harvest Moon)</div>
        <div class="hs-glance-strip">
          <span class="hs-glance-chip is-gold">⚡ Thể lực: ${p.current}/${o}</span>
          <span class="hs-glance-chip">⛏ Đã đào: ${n.totalOresMined} quặng</span>
        </div>
      </div>
      <div class="quest-bar" style="height:9px;margin-bottom:8px;">
        <div class="quest-bar-fill" style="width:${l}%;"></div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
        <button type="button" class="brass-btn gold-cta" data-hm-mine="spring_mine" style="flex:1;padding:6px 10px;font-size:12px;">
          ⛏ Đào Mỏ Mùa Xuân · Tầng ${n.springMineFloor} (−${Gs}⚡)
        </button>
        <button type="button" class="brass-btn ${v?"gold-cta":""}" data-hm-mine="lake_abyss_mine" ${v?"":"disabled"} style="flex:1;padding:6px 10px;font-size:12px;">
          ${v?`❄️ Đào Mỏ Hồ Băng · Tầng ${n.lakeMineFloor} (−${Gs}⚡)`:"🔒 Mỏ Hồ Băng (Mở Hồ Sen Cấp 12)"}
        </button>
        <button type="button" class="brass-btn ${S?"gold-cta":""}" data-hm-hotspring="1" ${S?"":"disabled"} style="padding:6px 10px;font-size:12px;">
          💧 ${S?"Ngâm Suối Nước Nóng (+50%⚡)":`Suối chờ ${de(g)}`}
        </button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">${R}</div>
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
            ${b.map(c=>`<button type="button" class="brass-btn" data-hm-ship-add="${c.id}" style="padding:4px 8px;font-size:11px;">+1 ${d(c.label)} (×${s.sandboxMode?"∞":c.qty})</button>`).join("")}
          </div>
        </div>
        <button type="button" class="owl-green-send-btn" data-hm-ship-settle="1" ${n.shippingBin.length===0?"disabled":""} style="width:100%;padding:7px 10px;font-size:12px;">
          🪙 Chốt Sổ Xuất Hàng (${n.shippingBin.reduce((c,f)=>c+f.qty*f.unitSickle,0).toLocaleString("vi-VN")} Sickle)
        </button>
      </div>

      <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
        <div>
          <div class="hs-card-title">🪷 Hồ Tiên Sen Ngọc &amp; 🌱 Máy Ép Hạt</div>
          <div style="font-size:12px;opacity:0.84;margin:4px 0;">
            Lễ vật dâng Hồ Tiên: <strong>${n.goddessOfferingsCount}/10</strong> (đủ 10 nhận Quả Sức Mạnh Hồ Tiên!)
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <button type="button" class="brass-btn gold-cta" data-hm-goddess-offer="${h}" style="flex:1;padding:5px 8px;font-size:12px;">
              🪷 Dâng 1 ${d(T.name)}
            </button>
            <button type="button" class="brass-btn" data-hm-seedmaker-crop="${h}" style="flex:1;padding:5px 8px;font-size:12px;">
              🌱 Ép 1 ${d(T.name)} → +2 hạt
            </button>
          </div>
          <div class="hs-card-title" style="font-size:13px;">🏆 ${d(k.festival.titleVi)}</div>
          <div style="font-size:11px;opacity:0.84;margin:3px 0;">
            ${d(k.seasonNameVi)} · Ngày ${k.dayInSeason}/15 · Đã đoạt giải: <strong>${n.contestWinsCount}</strong> lần
          </div>
          ${n.lastContestResult?`<div style="font-size:11px;font-weight:700;color:#15803d;">Kết quả gần nhất: ${d(n.lastContestResult.entryLabelVi)} (${n.lastContestResult.score}/100)</div>`:""}
        </div>
        <button
          type="button"
          class="brass-btn gold-cta"
          data-hm-enter-contest="${_?`trophy:${_.id}`:`crop:${h}`}"
          style="width:100%;padding:6px 10px;font-size:12px;"
        >
          🏆 Dự Thi Bằng ${_?d(ue[_.cropId].name)+` (${_.weightKg.toFixed(1)}kg)`:d(T.name)}
        </button>
      </div>
    </div>

    <div class="quest-card-mini">
      <div class="hs-card-title" style="margin-bottom:6px;">❤ Dân Làng 10 Tim &amp; Sinh Nhật Bốn Mùa (Tặng quà ngày sinh nhật ×3 Tim!)</div>
      <div class="grid-2col">${A}</div>
    </div>
  `}function io(e,t,i){const s=t.sim;if(e.dataset.ggBuySeed){const n=ai(s,e.dataset.ggBuySeed);return t.showToast(n.msg,n.ok?"🌱":"🪙"),i(),t.refreshHeader(),!0}if(e.dataset.ggBuyGear){const n=ni(s,e.dataset.ggBuyGear);return t.showToast(n.msg,n.ok?"⚡":"🪙"),i(),t.refreshHeader(),!0}if(e.dataset.ggDeployGear){const n=e.dataset.ggDeployGear;if(n==="sprinkler_basic"||n==="sprinkler_silver"||n==="sprinkler_master"||n==="lightning_rod"||n==="star_caller"){const a=ii(s,n);t.showToast(a.msg,a.ok?"📍":"⚠️"),i()}return!0}if(e.dataset.ggLockTrophy){const n=oi(s,e.dataset.ggLockTrophy);return t.showToast(n.msg,n.locked?"🔒":"🔓"),i(),!0}if(e.dataset.ggSellTrophy){const n=li(s,e.dataset.ggSellTrophy);return t.showToast(n.msg,n.ok?"🪙":"🔒"),i(),t.refreshHeader(),!0}if(e.dataset.ggSellAll){const n=ri(s);return t.showToast(n.msg,n.ok?"🪙":"🔒"),i(),t.refreshHeader(),!0}if(e.dataset.ggSeedmakerTrophy&&e.dataset.ggSeedmakerCrop){const n=zs(s,e.dataset.ggSeedmakerCrop,e.dataset.ggSeedmakerTrophy);return t.showToast(n.msg,n.ok?"🌱":"⚠️"),i(),!0}if(e.dataset.ggContestTrophy){const n=Kt(s,{trophyId:e.dataset.ggContestTrophy});return t.showToast(n.msg,n.ok?"🏆":"⚠️"),i(),t.refreshHeader(),!0}if(e.dataset.hmMine){const n=ci(s,e.dataset.hmMine);return t.showToast(n.msg,n.ok?"⛏":"⚡"),i(),t.refreshHeader(),!0}if(e.dataset.hmHotspring){const n=di(s);return t.showToast(n.msg,n.ok?"💧":"⏱️"),i(),!0}if(e.dataset.hmEatDish){const n=pi(s,e.dataset.hmEatDish);return t.showToast(n.msg,n.ok?"🥧":"⚠️"),i(),!0}if(e.dataset.hmUpgradeTool){const n=gi(s,e.dataset.hmUpgradeTool);return t.showToast(n.msg,n.ok?"🔨":"⚠️"),i(),t.refreshHeader(),!0}if(e.dataset.hmShipAdd){const n=mi(s,e.dataset.hmShipAdd,1);return t.showToast(n.msg,n.ok?"📦":"⚠️"),i(),!0}if(e.dataset.hmShipSettle){const n=bi(s);return t.showToast(n.msg,n.ok?"🪙":"⚠️"),i(),t.refreshHeader(),!0}if(e.dataset.hmGoddessOffer){const n=ui(s,e.dataset.hmGoddessOffer);return t.showToast(n.msg,n.ok?"🪷":"⚠️"),i(),!0}if(e.dataset.hmSeedmakerCrop){const n=zs(s,e.dataset.hmSeedmakerCrop);return t.showToast(n.msg,n.ok?"🌱":"⚠️"),i(),!0}if(e.dataset.hmEnterContest){const n=e.dataset.hmEnterContest,a=n.startsWith("trophy:")?Kt(s,{trophyId:n.slice(7)}):Kt(s,{cropId:n.slice(5)});return t.showToast(a.msg,a.ok?"🏆":"⚠️"),i(),t.refreshHeader(),!0}if(e.dataset.hmHeartEvent){const[n,a]=e.dataset.hmHeartEvent.split(":"),p=Number(a),o=yi(s,n,p);return t.showToast(o.msg,o.ok?"❤":"⚠️"),i(),t.refreshHeader(),!0}return!1}function ds(e,t){t&&(e.activeWorkshopTab=t),te(e);const i=e.root.querySelector("#workshopDialog");i.open||i.showModal()}function oo(e,t,i){e.collapseBuildDock(),St(e),oe(e),e.inspectSelection=null,e.pendingSowPlotUid=i??null,e.seedTrayOpen=!0,t&&(e.activeSeedCropId=t),e.refreshAll()}function lt(e){e.seedTrayOpen=!1,e.activeSeedCropId=null,e.pendingSowPlotUid=null}function nl(e){e.seedTrayOpen?(lt(e),e.refreshAll()):oo(e,e.activeSeedCropId??void 0)}function lo(e,t,i){e.collapseBuildDock(),lt(e),oe(e),e.inspectSelection=null,e.pendingStockPastureUid=i??null,e.pastureTrayOpen=!0,t&&(e.activePastureAnimalId=t),e.refreshAll()}function St(e){e.pastureTrayOpen=!1,e.activePastureAnimalId=null,e.pendingStockPastureUid=null}function il(e){e.pastureTrayOpen?(St(e),e.refreshAll()):lo(e,e.activePastureAnimalId??void 0)}function ro(e){const t=e.root.querySelector("#seedBrushTray"),i=e.root.querySelector("#btnOpenSeedSilo");if(i){const b=e.seedTrayOpen||!!e.activeSeedCropId;i.dataset.active=String(b),i.setAttribute("aria-pressed",String(b))}if(!t)return;if(e.photoModeActive||!e.seedTrayOpen){t.classList.add("hidden"),e.syncHudFocusVisibility();return}t.classList.remove("hidden"),e.syncHudFocusVisibility();const s=e.sim.state.buildings.filter(b=>J(b.itemId)?.isFarmlandPlot&&!b.cropId&&Date.now()>=b.constructEndsAt).length,n=e.sim.state.buildings.filter(b=>J(b.itemId)?.isFarmlandPlot).length,a=e.activeSeedCropId?ue[e.activeSeedCropId]:null,o=Object.values(ue).sort((b,k)=>b.unlockLevel-k.unlockLevel||b.growSec-k.growSec).filter(b=>e.seedFilterMode==="flowers"?!!b.isFlowerCrop:e.seedFilterMode==="crops"?!b.isFlowerCrop:!0),l=[{id:"all",label:"Tất cả"},{id:"flowers",label:"Hoa"},{id:"crops",label:"Cây"}].map(b=>`
          <button
            type="button"
            class="seed-filter-pill ${e.seedFilterMode===b.id?"active":""}"
            data-seed-filter="${b.id}"
            aria-pressed="${e.seedFilterMode===b.id}"
          >${b.label}</button>
        `).join(""),g=o.map(b=>{const k=!e.sim.state.sandboxMode&&e.sim.state.level<b.unlockLevel,_=e.activeSeedCropId===b.id,A=e.sim.getPlantableSeedCount(b.id),c=e.sim.state.cropMastery?.[b.id]??0,f=Bt(0,!1,c,b.growSec).growSec,m=de(f);return`
          <div class="seed-card-slot ${k?"locked":""} ${_?"selected":""} ${!k&&A<=0?"out-of-seeds":""}">
            <button
              type="button"
              class="seed-card seed-tray-card ${k?"locked":""} ${_?"selected":""} ${!k&&A<=0?"out-of-seeds":""}"
              data-seed-brush="${b.id}"
              aria-pressed="${_}"
              ${k?"disabled":""}
            >
              <span class="seed-card-seed-badge ${k?"is-locked":A>0?"has-seed":"no-seed"}">
                ${k?`Cấp ${b.unlockLevel}`:`×${A}`}
              </span>
              <img src="${wt(b.id)}" alt="${d(b.name)}" class="seed-card-img" />
              <span class="seed-card-name">${d(b.name)}</span>
              <span class="seed-card-meta">${m}${b.multiHarvest?" · ♻️":""}</span>
            </button>
            ${k?"":`<button type="button" class="seed-card-add-btn" data-acquire-seed="${b.id}" aria-label="Mua 1 hạt ${d(b.name)} (${b.seedCost.toLocaleString("vi-VN")} Sickle)" title="Mua 1 hạt ${d(b.name)} (${b.seedCost.toLocaleString("vi-VN")} Sickle)">+ 🪙${e.sim.state.sandboxMode?"0":b.seedCost.toLocaleString("vi-VN")}</button>`}
          </div>
        `}).join(""),S=t.querySelector(".seed-tray-scroll")?.scrollLeft??0;t.innerHTML=`
      <div class="seed-tray-header">
        <div class="hs-tray-head">
          <div class="hs-tray-heading">
            <span class="seed-tray-title">${a?`${d(a.name)} · ×${e.sim.getPlantableSeedCount(a.id)}`:"Hạt Giống & Hoa"}</span>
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
            ${e.pendingSowPlotUid&&e.sim.state.buildings.some(b=>b.uid===e.pendingSowPlotUid&&!b.isIndestructible)?'<button id="btnSeedTrayMovePlot" type="button" class="brass-btn" title="Nhấc dời thửa đất này">Dời ô</button>':""}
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
    `;const v=t.querySelector(".seed-tray-scroll");v&&S>0&&(v.scrollLeft=S);const R=Date.now(),r=e.sim.state.buildings.filter(b=>J(b.itemId)?.isFarmlandPlot),y=r.map(b=>b.uid),L=r.filter(b=>b.cropId&&b.cropReadyAt&&R>=b.cropReadyAt),H=r.filter(b=>b.cropId&&b.cropReadyAt&&R<b.cropReadyAt&&!b.cropWateredBoost),w=r.filter(b=>!b.cropId&&Date.now()>=b.constructEndsAt),h=t.querySelector("#btnSeedTrayPlantAll"),T=t.querySelector("#btnSeedTrayWaterAll"),E=t.querySelector("#btnSeedTrayHarvestAll");if(h){const b=w.length;h.disabled=b===0,h.textContent=`Gieo tất cả${b?` (${b})`:""}`,h.addEventListener("click",()=>{const k=e.activeSeedCropId;if(!k){e.showToast("🌱 Chọn một hạt giống trước để Gieo Tất Cả!","🪄");return}const _=e.sim.batchPlantCropPlots(w.map(A=>A.uid),k);e.showToast(_.msg,_.ok?"🌱":"🪄"),e.activeSeedCropId=null,e.refreshAll()})}if(T){const b=H.length;T.disabled=b===0,T.textContent=`Tưới tất cả${b?` (${b})`:""}`,T.addEventListener("click",()=>{const k=e.sim.batchWaterCropPlots(y);e.showToast(k.msg,k.ok?"💧":"🌱"),e.refreshAll()})}if(E){const b=L.length;E.disabled=b===0,E.textContent=`Gặt tất cả${b?` (${b})`:""}`,E.addEventListener("click",()=>{const k=e.sim.batchHarvestCropPlots(y);e.showToast(k.msg,k.ok?"🌾":"🌱"),e.refreshAll()})}t.querySelector("#btnSeedTrayReplantLast")?.addEventListener("click",()=>{const b=e.sim.batchReplantLastCrops();e.showToast(b.msg,b.ok?"🌱":"🪙"),e.refreshAll()}),t.querySelectorAll("[data-seed-filter]").forEach(b=>{b.addEventListener("click",k=>{k.stopPropagation();const _=b.dataset.seedFilter;(_==="all"||_==="flowers"||_==="crops")&&(e.seedFilterMode=_,ro(e))})}),t.querySelectorAll("[data-acquire-seed]").forEach(b=>{b.addEventListener("click",k=>{k.stopPropagation();const _=b.dataset.acquireSeed,A=e.sim.buyCropSeedWithGold(_,1);e.showToast(A.msg,A.ok?"🌱":"🪙"),A.ok&&(e.activeSeedCropId=_,e.refreshAll())})}),t.querySelector("#btnSeedTrayOpenQuiz")?.addEventListener("click",()=>{const b=e.pendingSowPlotUid??(e.inspectSelection?.kind==="building"?e.inspectSelection.uid:null),k=e.activeSeedCropId??"ottery_wheat";e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(k,b)}),t.querySelectorAll("[data-seed-brush]").forEach(b=>{b.addEventListener("click",()=>{const k=b.dataset.seedBrush,_=ue[k],A=e.pendingSowPlotUid??(e.inspectSelection?.kind==="building"?e.inspectSelection.uid:null);if(!e.sim.state.sandboxMode&&e.sim.getPlantableSeedCount(k)<=0){e.activeSeedCropId=null,e.pendingSowPlotUid=null,e.seedTrayOpen=!1,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(k,A);return}if(e.pendingSowPlotUid=null,e.seedTrayOpen=!1,e.inspectSelection=null,A){const c=e.sim.state.buildings.find(f=>f.uid===A);if(c&&J(c.itemId)?.isFarmlandPlot&&!c.cropId){const f=e.sim.plantCropOnPlot(c.uid,k);if(f.needSeedAcquire){e.activeSeedCropId=null,e.refreshAll(),e.openSeedQuizDialog(k,c.uid);return}const m=!!e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(k)>0;e.activeSeedCropId=f.ok&&m?k:null,e.showToast(f.msg,f.ok?"🌱":"🪙"),e.refreshAll();return}}e.activeSeedCropId=k,e.refreshAll(),e.showToast(`${_.name} · ${e.sim.getPlantableSeedCount(k)} giống (gieo 1 thu 2)`,_.emoji)})}),t.querySelector("#btnSeedTrayMovePlot")?.addEventListener("click",()=>{const b=e.pendingSowPlotUid,k=b?e.sim.state.buildings.find(A=>A.uid===b):void 0;if(!k||k.isIndestructible)return;const _=J(k.itemId);lt(e),e.collapseBuildDock(),e.inspectSelection=null,e.moveModeActive=!0,e.movingBuildingUid=k.uid,e.rotation=k.rotation,e.pendingTouchTile=null,e.refreshAll(),e.showToast(`Đang nhấc "${_?.name??"Thửa đất"}" — Nhấp vào ô đất mới để đặt xuống!`,"✋")}),t.querySelector("#btnSeedTrayBuyPlot")?.addEventListener("click",()=>{const b=J("farmland_plot");b&&(lt(e),e.collapseBuildDock(),e.inspectSelection=null,e.selectedCatalogItem=b,e.refreshAll(),e.showToast(`Thửa đất · ${b.cost.toLocaleString("vi-VN")} Sickle/ô`,"🌱"))}),t.querySelector("#btnSeedTrayBuyFlowerGarden")?.addEventListener("click",()=>{const b=J("burrow_flower_garden");b&&(lt(e),e.collapseBuildDock(),e.inspectSelection=null,e.selectedCatalogItem=b,e.refreshAll(),e.showToast(`Vườn hoa · ${b.cost.toLocaleString("vi-VN")} Sickle/ô`,"🌸"))}),t.querySelector("#btnSeedTrayOpenGardenShop")?.addEventListener("click",()=>{e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.refreshAll(),ds(e,"garden")}),t.querySelector("#btnSeedTrayOpenBarn")?.addEventListener("click",()=>{e.seedTrayOpen=!1,e.pendingSowPlotUid=null,e.refreshAll(),ds(e,"barn")}),t.querySelector("#btnCloseSeedTray")?.addEventListener("click",()=>{const b=e.activeSeedCropId;if(b&&(e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(b)>0)){const k=e.pendingSowPlotUid;if(e.seedTrayOpen=!1,e.pendingSowPlotUid=null,k){const _=e.sim.state.buildings.find(A=>A.uid===k);if(_&&J(_.itemId)?.isFarmlandPlot&&!_.cropId){const A=e.sim.plantCropOnPlot(_.uid,b),c=!!e.sim.state.sandboxMode||e.sim.getPlantableSeedCount(b)>0;e.activeSeedCropId=A.ok&&c?b:null,e.showToast(A.msg,A.ok?"🌱":"🪙")}}e.refreshAll();return}lt(e),e.refreshAll()})}function ol(e){const t=e.root.querySelector("#pastureBrushTray"),i=e.root.querySelector("#btnOpenPastureTray");if(i){const r=e.pastureTrayOpen||!!e.activePastureAnimalId;i.dataset.active=String(r),i.setAttribute("aria-pressed",String(r))}if(!t)return;if(e.photoModeActive||!e.pastureTrayOpen){t.classList.add("hidden"),e.syncHudFocusVisibility();return}t.classList.remove("hidden"),e.syncHudFocusVisibility();const s=e.sim.state.buildings.filter(r=>J(r.itemId)?.isAnimalPasturePlot&&!r.pastureAnimalId&&Date.now()>=r.constructEndsAt).length,n=e.sim.state.buildings.filter(r=>J(r.itemId)?.isAnimalPasturePlot).length,a=e.activePastureAnimalId?Re[e.activePastureAnimalId]:null,p=Object.values(Re).map(r=>{const y=!e.sim.state.sandboxMode&&e.sim.state.level<r.unlockLevel,L=e.activePastureAnimalId===r.id;return`
          <div class="seed-card-slot pasture-card-slot ${y?"locked":""} ${L?"selected":""}">
            <button
              type="button"
              class="seed-card seed-tray-card ${y?"locked":""} ${L?"selected":""}"
              data-pasture-brush="${r.id}"
              aria-pressed="${L}"
              ${y?"disabled":""}
            >
              <span class="seed-card-seed-badge ${y?"is-locked":"has-seed"}">
                ${y?`Cấp ${r.unlockLevel}`:`🪙${r.cost.toLocaleString("vi-VN")}`}
              </span>
              <img src="/game/trang-trai-hang-soc/sprites/${r.spritePair[0]}.webp" alt="${d(r.name)}" class="seed-card-img pasture-card-img" />
              <span class="seed-card-name">${d(r.name)}</span>
              <span class="seed-card-meta">${de(r.cycleSec)} · +🪙${r.sellValue}</span>
            </button>
          </div>
        `}).join("");t.innerHTML=`
      <div class="seed-tray-header">
        <div class="hs-tray-head">
          <div class="hs-tray-heading">
            <span class="seed-tray-title">${a?d(a.name):"Chăn Thả"}</span>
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
      <div class="seed-tray-scroll pasture-tray-scroll">${p}</div>
    `;const o=e.sim.state.buildings.filter(r=>J(r.itemId)?.isAnimalPasturePlot).map(r=>r.uid),l=t.querySelector("#btnPastureFeedAll"),g=t.querySelector("#btnPastureCollectAll"),S=Date.now(),v=e.sim.state.buildings.filter(r=>J(r.itemId)?.isAnimalPasturePlot&&r.pastureAnimalId&&r.pastureReadyAt&&S<r.pastureReadyAt&&!r.pastureFedBoost).length,R=e.sim.state.buildings.filter(r=>J(r.itemId)?.isAnimalPasturePlot&&r.pastureAnimalId&&r.pastureReadyAt&&S>=r.pastureReadyAt).length;l&&(l.disabled=v===0,l.textContent=`Cho ăn tất cả${v?` (${v})`:""}`,l.addEventListener("click",()=>{const r=e.sim.batchFeedAnimalPastures(o);e.showToast(r.msg,r.ok?"🌾":"✨"),e.refreshAll()})),g&&(g.disabled=R===0,g.textContent=`Thu hoạch tất cả${R?` (${R})`:""}`,g.addEventListener("click",()=>{const r=e.sim.batchHarvestAnimalPastures(o);e.showToast(r.msg,r.ok?"🐾":"✨"),e.refreshAll()})),t.querySelectorAll("[data-pasture-brush]").forEach(r=>{r.addEventListener("click",()=>{const y=r.dataset.pastureBrush,L=Re[y];if(!L)return;const H=e.pendingStockPastureUid??(e.inspectSelection?.kind==="building"?e.inspectSelection.uid:null);if(e.pendingStockPastureUid=null,e.pastureTrayOpen=!1,e.inspectSelection=null,H){const w=e.sim.state.buildings.find(h=>h.uid===H);if(w&&J(w.itemId)?.isAnimalPasturePlot&&!w.pastureAnimalId){const h=e.sim.stockAnimalOnPasture(w.uid,y);e.activePastureAnimalId=null,e.showToast(h.msg,h.ok?L.emoji:"🪙"),e.refreshAll();return}}e.activePastureAnimalId=y,e.refreshAll(),e.showToast(`${L.name} · ${L.cost.toLocaleString("vi-VN")} Sickle/ô`,L.emoji)})}),t.querySelector("#btnPastureTrayMovePlot")?.addEventListener("click",()=>{const r=e.pendingStockPastureUid,y=r?e.sim.state.buildings.find(H=>H.uid===r):void 0;if(!y||y.isIndestructible)return;const L=J(y.itemId);St(e),e.collapseBuildDock(),e.inspectSelection=null,e.moveModeActive=!0,e.movingBuildingUid=y.uid,e.rotation=y.rotation,e.pendingTouchTile=null,e.refreshAll(),e.showToast(`Đang nhấc "${L?.name??"Đồng cỏ"}" — Nhấp vào ô đất mới để đặt xuống!`,"✋")}),t.querySelector("#btnPastureTrayBuyPlot")?.addEventListener("click",()=>{const r=J("burrow_animal_pasture");r&&(St(e),e.collapseBuildDock(),e.inspectSelection=null,e.selectedCatalogItem=r,e.refreshAll(),e.showToast(`Đồng cỏ · ${r.cost.toLocaleString("vi-VN")} Sickle/ô`,"🐾"))}),t.querySelector("#btnPastureTrayOpenBarn")?.addEventListener("click",()=>{e.pastureTrayOpen=!1,e.pendingStockPastureUid=null,e.refreshAll(),ds(e,"barn")}),t.querySelector("#btnClosePastureTray")?.addEventListener("click",()=>{St(e),e.refreshAll()})}function ll(e){const t=e.root.querySelector("#workshopDialogContent");if(!t)return;const i=e.sim.state,s=Date.now();if((i.supply.activeBrew?.goodId??null)!==e.lastWsBrewId){te(e);return}if(e.activeWorkshopTab==="cargo"){const a=i.supply.cargoCrates.map(p=>`${p.id}:${p.fulfilled?1:0}:${p.helpRequestedAt?1:0}:${p.helpedByNeighborName??""}`).join("|");if(t.dataset.cargoSig&&t.dataset.cargoSig!==a){te(e);return}if(Js(t,e,s)){te(e);return}}if(e.activeWorkshopTab==="market"&&Js(t,e,s)){te(e);return}if(e.activeWorkshopTab==="brew"){const a=t.querySelector("#btnWsQuickHerb");if(a){const l=Math.max(0,Math.ceil((2e4-(s-(i.supply.lastHerbPlotHarvestAt||0)))/1e3)),g=l===0||i.sandboxMode;a.classList.toggle("gold-cta",g),a.textContent=g?"🌿 Hái Thảo Dược":`🌱 (${de(l)})`}const p=t.querySelector("[data-ws-brew-left]");if(p&&i.supply.activeBrew){const l=Ht.find(S=>S.id===i.supply.activeBrew?.goodId),g=Math.max(0,Math.ceil((i.supply.activeBrew.endsAt-s)/1e3));l&&(p.textContent=`🔥 ${l.emoji} ${l.name} (còn ${se(g)})`)}const o=t.querySelector("[data-ws-buff-banner]");if(o){const l=Math.max(0,Math.ceil(((i.supply.butterbeerBoostEndsAt||0)-s)/1e3)),g=Math.max(0,Math.ceil(((i.supply.felixBoostEndsAt||0)-s)/1e3));if(l<=0&&g<=0)o.classList.add("hidden");else{o.classList.remove("hidden");const S=[];l>0&&S.push(`🍻 +85% Sickle (${se(l)})`),g>0&&S.push(`🧪 +35%XP (${se(g)})`),o.textContent=`✨ ${S.join(" • ")}`}}}}const Xt=new WeakMap;let Ke=5;function co(e,t){Xt.set(e,t),e.dataset.wsDelegated!=="1"&&(e.dataset.wsDelegated="1",e.addEventListener("change",i=>{const s=Xt.get(e);if(!s)return;const n=i.target;n&&n.id==="selStandItem"&&(s.selectedStandItemId=n.value,te(s))}),e.addEventListener("click",i=>{const s=Xt.get(e);if(!s)return;const a=i.target?.closest("button");if(!a||a.disabled)return;const p=s.sim.state;if(a.dataset.pouchHint){s.showToast(a.dataset.pouchHint,a.dataset.pouchIcon||"✨");return}if(!io(a,s,()=>te(s))){if(a.dataset.wsTab){s.activeWorkshopTab=a.dataset.wsTab,te(s),e.querySelector(`[data-ws-tab="${s.activeWorkshopTab}"]`)?.scrollIntoView?.({block:"nearest",inline:"nearest",container:"nearest"});return}if(a.dataset.openFeastTab){const o=a.dataset.openFeastTab==="fair"?"fair":"feast";s.root.querySelector("#workshopDialog")?.close(),s.openHarvestFeastDialog(o);return}if(a.dataset.starAlchemy){const o=a.dataset.starAlchemy,l=s.sim.transmuteMagicStars(o);s.showToast(l.msg,l.ok?"🌟":"🔒"),te(s),s.refreshHeader();return}if(a.dataset.sellSpotlight){const o=a.dataset.sellSpotlight==="good"?"good":"crop",l=s.sim.sellMarketSpotlightLot(o);l.ok||s.showToast(l.msg,"🎪"),te(s),s.refreshHeader();return}if(a.dataset.claimMarketDeal){const o=s.sim.fulfillMarketFairDeal(a.dataset.claimMarketDeal);o.ok||s.showToast(o.msg,"🎪"),te(s),s.refreshHeader();return}if(a.id==="btnRerollMarketFair"){const o=s.sim.rerollMarketFairDeals();o.ok||s.showToast(o.msg,"🎪"),te(s);return}if(!wa(a,s,()=>te(s))){if(a.id==="btnUpgradeFarmBarn"){const o=s.sim.upgradeFarmBarn();s.showToast(o.msg,o.ok?"🏡":"🔌"),te(s),s.refreshHeader();return}if(a.id==="btnCraftPhoenixTalisman"){const o=s.sim.craftPhoenixTalismanFromBarn();s.showToast(o.msg,o.ok?"🔥":"🧺"),te(s),s.refreshHeader();return}if(a.dataset.sellFarmItem){const o=s.sim.sellFarmItemFromBarn(a.dataset.sellFarmItem,1);o.ok||s.showToast(o.msg,"🧺"),te(s),s.refreshHeader();return}if(a.id==="btnWsQuickHerb"){const o=s.sim.quickHarvestHerbs();s.showToast(o.msg,o.ok?"🌿":"⏳"),te(s);return}if(a.id==="btnWsSpeedBrew"){s.sim.speedUpBrewing()&&te(s);return}if(a.dataset.brewGood){const o=s.sim.startBrewing(a.dataset.brewGood);s.showToast(o.msg,o.ok?"🧪":"⚠️"),te(s);return}if(a.dataset.useGood){const o=a.dataset.useGood,l=s.sim.useCraftedGood(o);l.ok?o==="dragon_firework"?s.root.querySelector("#workshopDialog")?.close():te(s):s.showToast(l.msg,"⚠️");return}if(a.dataset.fulfillCrate){const o=s.sim.fulfillCargoCrate(a.dataset.fulfillCrate);s.showToast(o.msg,o.ok?"📦":"⚠️"),te(s),s.refreshHeader();return}if(a.dataset.helpCargoCrate){const o=s.sim.requestCargoCrateHelp(a.dataset.helpCargoCrate);s.showToast(o.msg,o.ok?"🤝":"🚂"),te(s),s.refreshHeader();return}if(a.dataset.gotoBrew!==void 0){s.activeWorkshopTab="brew",te(s);return}if(a.dataset.jumpCargoItem){const o=a.dataset.jumpCargoItem;s.root.querySelector("#workshopDialog")?.close(),s.jumpToMissingFarmItem(o);return}if(a.dataset.activateHelper){const o=a.dataset.activateHelper,l=s.sim.activateFarmHelper(o);s.showToast(l.msg,l.ok?"🧙":"🪙"),te(s),s.refreshHeader();return}if(a.dataset.standTier){s.selectedStandPriceTier=a.dataset.standTier,te(s);return}if(a.dataset.standQtyCap){const o=Number(a.dataset.standQtyCap);(o===1||o===3||o===5||o===10)&&(Ke=o,te(s));return}if(a.dataset.standList){const o=Number(a.dataset.standList),l=s.sim.getFarmItemCount(s.selectedStandItemId),g=Math.max(1,Math.min(Ke,p.sandboxMode?Ke:l)),S=s.sim.listOnRoadsideStand(o,s.selectedStandItemId,g,s.selectedStandPriceTier);s.showToast(S.msg,S.ok?"🧺":"⚠️"),te(s),s.refreshHeader();return}if(a.dataset.standAdvertise){const o=Number(a.dataset.standAdvertise),l=s.sim.advertiseRoadsideStandSlot(o);s.showToast(l.msg,l.ok?"📰":"⏳"),te(s);return}if(a.dataset.standClaim){const o=Number(a.dataset.standClaim),l=s.sim.claimRoadsideStandSlot(o);s.showToast(l.msg,l.ok?"🪙":"🧺"),te(s),s.refreshHeader();return}if(a.dataset.visitorAccept){const o=s.sim.acceptFarmVisitorOffer(a.dataset.visitorAccept);o.ok||s.showToast(o.msg,"🧺"),te(s),s.refreshHeader();return}if(a.dataset.visitorDismiss){const o=s.sim.dismissFarmVisitorOffer(a.dataset.visitorDismiss);o.ok||s.showToast(o.msg,"🦉"),te(s);return}if(a.dataset.newspaperBuy){const o=s.sim.buyNewspaperClassifiedAd(a.dataset.newspaperBuy);o.ok||s.showToast(o.msg,"🪙"),te(s),s.refreshHeader();return}if(a.id==="btnNewspaperRefreshEarly"){const o=s.sim.refreshDailyProphetNewspaperEarly();o.ok||s.showToast(o.msg,"⏳"),te(s),s.refreshHeader()}}}}))}function po(e,t){if(t.activeWorkshopTab!=="barn"||e.dataset.activeWsTab!=="barn"||!e.querySelector('[data-barn-root="1"]'))return!1;const i=t.sim.state,s=Date.now(),n=t.sim.ensureFarmBarn(),a=t.sim.getEffectiveBarnCapacity(),p=t.sim.getBarnTotalUsed(),o=t.sim.ensureMarketFairState(),l=Math.max(0,Math.floor(i.herbalCompost??0)),g=Math.max(0,3-o.spotlightLotsSold),S=o.deals.filter(O=>!O.claimed&&(i.sandboxMode||t.sim.getFarmItemCount(O.inputItemId)>=O.inputQty)).length,v=g>0&&(i.sandboxMode||t.sim.getFarmItemCount(o.spotlightCropId)>=2||t.sim.getFarmItemCount(o.spotlightGoodId)>=1),R=S+(v?1:0),r=t.sim.ensureRoadsideStand(),y=r.slots.filter(O=>!!(O.itemId&&O.soldAt)).length,L=r.slots.filter(O=>!!O.itemId).length,H=i.supply.cargoCrates.filter(O=>O.fulfilled).length,w=t.sim.activeSynergies.activeIds.size,h=(O,G)=>{const U=e.querySelector(O);U&&U.textContent!==G&&(U.textContent=G)};h("#wsTabBarn .nb-tab-badge",`${p}/${a}`),h("#wsTabStand .nb-tab-badge",y>0?`${y} xong`:`${L}/${r.slots.length}`),h("#wsTabMarket .nb-tab-badge",R>0?`${R} sẵn`:`${g}/3`),h("#wsTabCargo .nb-tab-badge",`${H}/3`),h("#wsTabSynergy .nb-tab-badge",`${w}/12`);const T=t.sim.getHayDayWheatingProgress(),E=e.querySelector("[data-wheating-meter]");E&&(E.innerHTML=`<span class="hs-glance-chip is-gold">🌾 Lộc Mùa Vàng ${T.current}/${T.threshold}</span><span class="hs-glance-chip">🎁 ${Z("ui_icon_muggle_plug")}${Z("res_herb")}${Z("ui_icon_herb_elixir")}${Z("res_time_sand")}</span><span class="hs-glance-chip is-ok">✓ ×${T.totalDrops}</span>`);const b=Math.min(100,Math.round(p/Math.max(1,a)*100)),k=t.sim.getBarnUpgradeCostInfo(),_=i.sandboxMode?"+20 Ô (Miễn phí)":k.hasPlug?`+20 Ô (1 🔌 + ${k.baseGoldCost.toLocaleString("vi-VN")} Sickle)`:`+20 Ô (${k.effectiveGoldCost.toLocaleString("vi-VN")} Sickle)`,A=k.hasPlug?`🔌 ×${k.plugsInBarn}`:`🔌 ×0 (bù +${k.plugShortageBuyout.toLocaleString("vi-VN")} Sickle)`;h("[data-barn-cap-label]",`🏡 Kho Đỏ (${p}/${a})`),h("[data-barn-sub-meta]",`🦉 ${n.ordersDelivered} · ${A}`);const c=e.querySelector("[data-barn-cap-bar]");c&&(c.style.width=`${b}%`);const f=e.querySelector("#btnUpgradeFarmBarn");f&&(f.disabled=!k.canAfford,f.textContent=_,f.style.opacity=k.canAfford?"":"0.55",f.style.cursor=k.canAfford?"":"not-allowed");const m=t.sim.getPhoenixTalismanCount(),M=t.sim.getPhoenixTalismanDailyStatus(),B=t.sim.getCraftablePhoenixBarnGood(),q=B?le(B):null,z=i.sandboxMode||m<Xe&&!!B&&i.galleons>=_t,V={dew:i.sandboxMode?"∞":`×${Math.max(0,Math.floor(i.morningDewPhials??0))}`,compost:i.sandboxMode?"∞":`×${l}`,sand:i.sandboxMode?"∞":`×${Math.max(0,Math.floor(i.timeSand??0))}`,plug:i.sandboxMode?"∞":`×${k.plugsInBarn}`,talisman:i.sandboxMode?"∞":`${m}/${Xe}`,tokens:`×${Math.max(0,Math.floor(t.sim.ensureNeighborSocial().friendshipTokens??0))}`};for(const[O,G]of Object.entries(V))h(`[data-pouch-id="${O}"] [data-pouch-qty]`,G);const u=t.sim.getStarAlchemySummary(s),D=e.querySelector("[data-star-alchemy-root]");if(D){if(D.dataset.alchemyUnlocked==="1"!==u.unlocked)return!1;if(h("[data-star-alchemy-stars]",i.sandboxMode?"∞":u.starsAvailable.toLocaleString("vi-VN")),u.unlocked)for(const G of u.recipes){const U=D.querySelector(`[data-star-alchemy="${G.def.id}"]`);if(!U)continue;U.disabled=!G.canTransmute,U.classList.toggle("is-ready",G.canTransmute);const x=U.querySelector("[data-alchemy-quota]");x&&(x.textContent=G.atResourceCap?`Đầy ${G.currentResourceQty}/${G.resourceCap}`:`${G.remainingToday}/${G.def.dailyLimit} lượt`)}}const C=e.querySelector("[data-helper-status]");C&&(n.farmHelperEndsAt&&n.farmHelperEndsAt>s?C.innerHTML=`<span class="hs-glance-chip is-ok">✓ Trực ${de(Math.ceil((n.farmHelperEndsAt-s)/1e3))}</span>`:C.innerHTML='<span class="hs-glance-chip">💧 Tự tưới</span><span class="hs-glance-chip">🧺 Tự gom xưởng</span>');const P=e.querySelector('[data-activate-helper="free_daily"]');P&&n.farmHelperFreeDayKey===Ss()&&P.remove();const $=e.querySelector("[data-talisman-title]");$&&($.innerHTML=`${Z("beast_phoenix")} Bùa Phượng Hoàng (${i.sandboxMode?"∞":`${m}/${Xe}`})`),h("[data-talisman-sub]",`Hôm nay: ${M.usedCount}/${M.maxDaily} môn`);const F=e.querySelector("#btnCraftPhoenixTalisman");return F&&(F.disabled=!z,F.innerHTML=`${Z("beast_phoenix")} Rèn +1 (${q?`1 ${d(q.name)}`:"1 Đặc sản"} + ${_t.toLocaleString("vi-VN")} Sickle)`),e.querySelectorAll("[data-barn-card]").forEach(O=>{const G=O.dataset.barnCard,U=t.sim.getFarmItemCount(G),x=U>0||i.sandboxMode;O.classList.toggle("in-stock",U>0),O.classList.toggle("empty",U<=0);const N=O.querySelector("[data-barn-qty]"),I=`×${i.sandboxMode?"∞":U}`;N&&N.textContent!==I&&(N.textContent=I,O.classList.remove("is-patched-pop"),O.offsetWidth,O.classList.add("is-patched-pop"));const j=O.querySelector("[data-sell-farm-item]");j&&(j.disabled=!x,j.classList.toggle("gold-cta",x))}),!0}function te(e){const t=e.root.querySelector("#workshopDialogContent");if(!t||(co(t,e),po(t,e)))return;const i=t.dataset.activeWsTab??"",s=dt(t),n=e.sim.state,a=Date.now();e.lastWsBrewId=n.supply.activeBrew?.goodId??null;const p=e.sim.activeSynergies.activeIds.size,o=n.supply.cargoCrates.filter(c=>c.fulfilled).length,l=e.sim.ensureFarmBarn(),g=e.sim.getEffectiveBarnCapacity(),S=e.sim.getBarnTotalUsed(),v=e.sim.ensureMarketFairState(),R=Math.max(0,Math.floor(n.herbalCompost??0)),r=Math.max(0,3-v.spotlightLotsSold),y=v.deals.filter(c=>!c.claimed&&(n.sandboxMode||e.sim.getFarmItemCount(c.inputItemId)>=c.inputQty)).length,L=r>0&&(n.sandboxMode||e.sim.getFarmItemCount(v.spotlightCropId)>=2||e.sim.getFarmItemCount(v.spotlightGoodId)>=1),H=y+(L?1:0),w=e.sim.ensureRoadsideStand(),h=w.slots.filter(c=>!!(c.itemId&&c.soldAt)).length,T=w.slots.filter(c=>!!c.itemId).length,E=$s(e.sim),b=ma(e.sim),k=ba(b),_=`
      <div class="workshop-tabs" role="tablist" aria-label="Kho, Sạp Ngõ, Chợ Phiên, Quầy Cân, Hầm Mỏ &amp; Xưởng">
        <button type="button" role="tab" id="wsTabBarn" data-ws-tab="barn" data-active="${e.activeWorkshopTab==="barn"}" aria-selected="${e.activeWorkshopTab==="barn"}" class="brass-btn">
          <span class="nb-tab-ico">🏡</span> Kho <span class="nb-tab-badge">${S}/${g}</span>
        </button>
        <button type="button" role="tab" id="wsTabGarden" data-ws-tab="garden" data-active="${e.activeWorkshopTab==="garden"}" aria-selected="${e.activeWorkshopTab==="garden"}" class="brass-btn">
          <span class="nb-tab-ico">✨</span> <span class="hs-long">Quầy Cân</span><span class="hs-short">Đột biến</span> <span class="nb-tab-badge">${E.trophyHarvests.length}</span>
        </button>
        <button type="button" role="tab" id="wsTabMine" data-ws-tab="mine" data-active="${e.activeWorkshopTab==="mine"}" aria-selected="${e.activeWorkshopTab==="mine"}" class="brass-btn">
          <span class="nb-tab-ico">⛏</span> <span class="hs-long">Mỏ &amp; Rèn</span><span class="hs-short">Mỏ</span> <span class="nb-tab-badge">${b.mineStamina}/${k}</span>
        </button>
        <button type="button" role="tab" id="wsTabStand" data-ws-tab="stand" data-active="${e.activeWorkshopTab==="stand"}" aria-selected="${e.activeWorkshopTab==="stand"}" class="brass-btn">
          <span class="nb-tab-ico">🧺</span> <span class="hs-long">Sạp Ngõ</span><span class="hs-short">Sạp</span> <span class="nb-tab-badge">${h>0?`${h} xong`:`${T}/${w.slots.length}`}</span>
        </button>
        <button type="button" role="tab" id="wsTabMarket" data-ws-tab="market" data-active="${e.activeWorkshopTab==="market"}" aria-selected="${e.activeWorkshopTab==="market"}" class="brass-btn">
          <span class="nb-tab-ico">🎪</span> <span class="hs-long">Chợ Phiên</span><span class="hs-short">Chợ</span> <span class="nb-tab-badge">${H>0?`${H} sẵn`:`${r}/3`}</span>
        </button>
        <button type="button" role="tab" id="wsTabCargo" data-ws-tab="cargo" data-active="${e.activeWorkshopTab==="cargo"}" aria-selected="${e.activeWorkshopTab==="cargo"}" class="brass-btn">
          <span class="nb-tab-ico">🚂</span> Tàu <span class="nb-tab-badge">${o}/3</span>
        </button>
        <button type="button" role="tab" id="wsTabBrew" data-ws-tab="brew" data-active="${e.activeWorkshopTab==="brew"}" aria-selected="${e.activeWorkshopTab==="brew"}" class="brass-btn">
          <span class="nb-tab-ico">🧪</span> <span class="hs-long">Vạc Phép</span><span class="hs-short">Vạc</span>
        </button>
        <button type="button" role="tab" id="wsTabSynergy" data-ws-tab="synergy" data-active="${e.activeWorkshopTab==="synergy"}" aria-selected="${e.activeWorkshopTab==="synergy"}" class="brass-btn">
          <span class="nb-tab-ico">🌟</span> Combo <span class="nb-tab-badge">${p}/12</span>
        </button>
      </div>
    `;let A="";if(e.activeWorkshopTab==="barn"){const c=Math.min(100,Math.round(S/Math.max(1,g)*100)),f=e.sim.getBarnUpgradeCostInfo(),m=n.sandboxMode?"+20 Ô (Miễn phí)":f.hasPlug?`+20 Ô (1 🔌 + ${f.baseGoldCost.toLocaleString("vi-VN")} Sickle)`:`+20 Ô (${f.effectiveGoldCost.toLocaleString("vi-VN")} Sickle)`,M=f.hasPlug?`🔌 ×${f.plugsInBarn}`:`🔌 ×0 (bù +${f.plugShortageBuyout.toLocaleString("vi-VN")} Sickle)`,B=le(v.spotlightCropId),q=le(v.spotlightGoodId),z=U=>U.map(x=>{const N=le(x),I=e.sim.getFarmItemCount(x),j=e.sim.isItemMarketSpotlight(x);return`
              <div class="barn-stock-card ${I>0?"in-stock":"empty"}" data-barn-card="${x}">
                <img src="${N.iconSrc}" alt="${d(N.name)}" class="barn-stock-img" />
                <div class="barn-stock-name">${d(N.name)} ${j?'<span class="owl-spotlight-tag">🎪 Tiêu điểm</span>':""}</div>
                <div class="barn-stock-qty"><strong data-barn-qty>×${n.sandboxMode?"∞":I}</strong></div>
                <button
                  type="button"
                  class="brass-btn ${I>0||n.sandboxMode?"gold-cta":""}"
                  data-sell-farm-item="${x}"
                  ${I<=0&&!n.sandboxMode?"disabled":""}
                  style="width:100%;padding:4px 8px;font-size:12px;"
                >
                  🪙 +${N.sellValue} Sickle
                </button>
              </div>
            `}).join(""),V=e.sim.getPhoenixTalismanCount(),u=e.sim.getPhoenixTalismanDailyStatus(),D=e.sim.getCraftablePhoenixBarnGood(),C=D?le(D):null,P=n.sandboxMode||V<Xe&&!!D&&n.galleons>=_t,$=Math.max(0,Math.floor(n.morningDewPhials??0)),F=Math.max(0,Math.floor(n.timeSand??0)),O=Math.max(0,Math.floor(e.sim.ensureNeighborSocial().friendshipTokens??0)),G=[{id:"dew",icon:"💧",iconMarkup:Z("ui_icon_herb_elixir"),label:"Sương Mai",qty:n.sandboxMode?"∞":`×${$}`,hint:"Bình Sương Mai rút ngắn 15 phút giờ chờ xây dựng, ruộng & đồng cỏ — kiếm từ Hộp Mười Vụ, Hộp Quà Đồi Sương, Quà Dân Làng, Mốc Lễ Hội & Bách Khoa!"},{id:"compost",icon:"🌿",iconMarkup:Z("res_herb"),label:"Phân Ủ",qty:n.sandboxMode?"∞":`×${R}`,hint:"Phân Ủ Thảo Dược tăng +2 sản lượng thu hoạch & phục hồi đất/cây táo — kiếm từ Sạp Tiêu Điểm, Đơn Cú Tiêu Điểm, Hộp Mười Vụ & Kiện Hàng Chung!"},{id:"sand",icon:"⏳",iconMarkup:Z("res_time_sand"),label:"Cát",qty:n.sandboxMode?"∞":`×${F}`,hint:"Cát Xoay Thời Gian rút ngắn giờ chờ chế biến tại xưởng — kiếm từ Đại Tiệc, Chợ Phiên, Thành Tựu & Kiện Hàng Chung!"},{id:"plug",icon:"🔌",iconMarkup:Z("ui_icon_muggle_plug"),label:"Phích Cắm",qty:n.sandboxMode?"∞":`×${f.plugsInBarn}`,hint:"Phích Cắm Muggle mở rộng sức chứa Kho Đỏ — kiếm từ Đơn Cú, Kỷ Vật Ông Arthur & Thương Vụ Chợ Phiên!"},{id:"talisman",icon:"🌟",iconMarkup:Z("beast_phoenix"),label:"Bùa",qty:n.sandboxMode?"∞":`${V}/${Xe}`,hint:"Bùa Phượng Hoàng vượt nhanh 1 màn khảo thí — rèn ngay tại Kho Đỏ, nhận từ Đơn Cú, Rương Tình Bạn & Điểm Danh 7 Ngày!"},{id:"tokens",icon:"🍀",iconMarkup:Z("res_clover_luck"),label:"Tình Bạn",qty:`×${O}`,hint:"Huy Hiệu Tình Bạn (gom 10 cái mở Rương Tình Bạn) — kiếm từ Thăm Bạn Cổng Floo, Thả Tim, Kiện Hàng Chung & Bưu Thiếp!"}];A=`
        <div class="barn-header-card" data-barn-root="1">
          <div class="barn-head-row" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div class="barn-head-text">
              <div class="hs-card-title" data-barn-cap-label>🏡 Kho Đỏ (${S}/${g})</div>
              <div data-barn-sub-meta style="font-size:12px;font-weight:700;opacity:0.86;">
                🦉 ${l.ordersDelivered} · ${M}
              </div>
            </div>
            <button
              id="btnUpgradeFarmBarn"
              type="button"
              class="owl-green-send-btn"
              ${f.canAfford?"":"disabled"}
              style="padding:7px 14px;font-size:13px;${f.canAfford?"":"opacity:0.55;cursor:not-allowed;"}"
            >
              ${m}
            </button>
          </div>
          <div class="quest-bar" style="height:8px;margin-top:8px;">
            <div class="quest-bar-fill" data-barn-cap-bar style="width:${c}%"></div>
          </div>
          ${(()=>{const U=e.sim.getHayDayWheatingProgress();return`<div class="hs-glance-strip" data-wheating-meter style="margin-top:6px;" title="Mỗi ${U.threshold} lần thu hoạch ruộng rơi ngẫu nhiên Phích Cắm, Phân Ủ, Sương Mai hoặc Cát Thời Gian"><span class="hs-glance-chip is-gold">🌾 Lộc Mùa Vàng ${U.current}/${U.threshold}</span><span class="hs-glance-chip">🎁 ${Z("ui_icon_muggle_plug")}${Z("res_herb")}${Z("ui_icon_herb_elixir")}${Z("res_time_sand")}</span><span class="hs-glance-chip is-ok">✓ ×${U.totalDrops}</span></div>`})()}
        </div>

        <div class="hs-utility-pouch" role="group" aria-label="Túi Vật Tư Phép Thuật — bấm từng món xem cách kiếm">
          <div class="hs-utility-pouch-head">
            <span>${Z("ui_icon_suitcase")} Túi Vật Tư Phép Thuật</span>
            <span class="hs-glance-chip" title="Chạm từng vật tư để xem nguồn kiếm nhanh">💡 Chạm xem nguồn</span>
          </div>
          <div class="hs-utility-pouch-grid">
            ${G.map(U=>`
                <button
                  type="button"
                  class="hs-pouch-chip"
                  data-pouch-id="${U.id}"
                  data-pouch-hint="${d(U.hint)}"
                  data-pouch-icon="${U.icon}"
                  title="${d(U.hint)}"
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
                  <span class="hs-star-alchemy-title">${Z("m3_icon_star")} Đài Tinh Luyện Sao</span>
                  <span class="hs-star-alchemy-stars">${Z("ui_lock")} Chưa mở</span>
                </div>
                <div class="hs-star-alchemy-lock-note hs-glance-strip" title="Mở khoá khi đạt 1 trong 3 điều kiện: Cấp 50, mở đủ 10 vùng đất, hoặc vượt Màn 777 ở bất kỳ môn nào">
                  <span class="hs-glance-chip">⭐ Lv.${U.progress.level}/50</span>
                  <span class="hs-glance-chip">🗺️ ${U.progress.zonesUnlocked}/${Qe.length} vùng</span>
                  <span class="hs-glance-chip">👑 ${U.progress.maxClearedStage}/777 màn</span>
                </div>
              </section>
            `;const N=U.recipes.map(I=>{const j=I.atResourceCap?`Đầy ${I.currentResourceQty}/${I.resourceCap}`:`${I.remainingToday}/${I.def.dailyLimit} lượt`,K=I.atResourceCap?`${I.def.nameVi} đã đạt giới hạn tối đa (${I.resourceCap})`:I.atDailyCap?`Đã hết lượt tinh luyện ${I.def.nameVi} hôm nay`:`Đổi ${I.def.starCost} Sao Phép Thuật lấy ${I.def.rewardLabelVi}`;return`
                <button
                  type="button"
                  class="hs-star-alchemy-btn ${I.canTransmute?"is-ready":""}"
                  data-star-alchemy="${I.def.id}"
                  ${I.canTransmute?"":"disabled"}
                  title="${d(K)}"
                >
                  <span class="hs-star-alchemy-btn-top">
                    <span class="hs-star-alchemy-ico" aria-hidden="true">${Z(I.def.spriteKey)}</span>
                    <span class="hs-star-alchemy-rew">${d(I.def.rewardLabelVi)}</span>
                  </span>
                  <span class="hs-star-alchemy-btn-meta">
                    <span class="hs-star-alchemy-cost">${Z("m3_icon_star")} ${I.def.starCost}</span>
                    <span class="hs-star-alchemy-quota" data-alchemy-quota>${j}</span>
                  </span>
                </button>
              `}).join("");return`
            <section class="hs-star-alchemy-card" data-star-alchemy-root="1" data-alchemy-unlocked="1" aria-label="Đài Tinh Luyện Sao">
              <div class="hs-star-alchemy-head">
                <span class="hs-star-alchemy-title">${Z("m3_icon_star")} Đài Tinh Luyện Sao</span>
                <span class="hs-star-alchemy-stars hs-glance-strip">
                  <span class="hs-glance-chip is-gold">${Z("m3_icon_star")} <strong data-star-alchemy-stars>${x}</strong></span>
                  <span class="hs-glance-chip" title="Giới hạn lượt tinh luyện làm mới mỗi ngày theo giờ Việt Nam">📅 Theo ngày</span>
                </span>
              </div>
              <div class="hs-star-alchemy-grid">${N}</div>
            </section>
          `})()}

        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div style="flex:1 1 200px;min-width:0;font-size:12px;font-weight:700;white-space:normal;overflow-wrap:break-word;">
            🎪 <strong>Tiêu Điểm Hôm Nay:</strong> ${B.emoji} ${d(B.name)} &amp; ${q.emoji} ${d(q.name)}
          </div>
          <button type="button" class="brass-btn gold-cta" data-ws-tab="market" style="padding:5px 10px;font-size:12px;">
            🎪 Vào Chợ Phiên (+60%)
          </button>
        </div>

        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;" title="Tự động tưới luống mới và gom thành phẩm xưởng vào Kho Đỏ">
          <div style="flex:1 1 200px;min-width:0;font-size:12px;font-weight:700;">
            <div>🧙 <strong>Phụ Tá Gia Tinh</strong></div>
            <div class="hs-glance-strip" data-helper-status style="margin-top:4px;">${l.farmHelperEndsAt&&l.farmHelperEndsAt>a?`<span class="hs-glance-chip is-ok">✓ Trực ${de(Math.ceil((l.farmHelperEndsAt-a)/1e3))}</span>`:'<span class="hs-glance-chip">💧 Tự tưới</span><span class="hs-glance-chip">🧺 Tự gom xưởng</span>'}</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${l.farmHelperFreeDayKey!==Ss()?'<button type="button" class="brass-btn gold-cta" data-activate-helper="free_daily" style="padding:5px 10px;font-size:12px;">🎁 30p Miễn phí</button>':""}
            <button type="button" class="brass-btn" data-activate-helper="feast_points" style="padding:5px 10px;font-size:12px;">🍁 2h (20 điểm)</button>
            <button type="button" class="brass-btn" data-activate-helper="sickle" style="padding:5px 10px;font-size:12px;">🪙 2h (${dn.toLocaleString("vi-VN")} Sickle)</button>
          </div>
        </div>

        <div class="barn-talisman-forge">
          <div class="barn-talisman-forge-meta">
            <h3 class="barn-talisman-forge-title" data-talisman-title>
              ${Z("beast_phoenix")} Bùa Phượng Hoàng (${n.sandboxMode?"∞":`${V}/${Xe}`})
            </h3>
            <div class="barn-talisman-forge-sub" data-talisman-sub style="margin-top:2px;">
              Hôm nay: ${u.usedCount}/${u.maxDaily} môn
            </div>
          </div>
          <button
            id="btnCraftPhoenixTalisman"
            type="button"
            class="brass-btn pa-tool-btn talisman"
            ${P?"":"disabled"}
            style="padding:8px 12px;font-size:12px;"
          >
            ${Z("beast_phoenix")} Rèn +1 (${C?`1 ${d(C.name)}`:"1 Đặc sản"} + ${_t.toLocaleString("vi-VN")} Sickle)
          </button>
        </div>

        <h3 class="hs-section-title" style="margin:12px 0 6px;">Nông sản (${Object.keys(ue).length})</h3>
        <div class="barn-stock-grid">
          ${z(Object.keys(ue))}
        </div>

        <h3 class="hs-section-title" style="margin:14px 0 6px;">Đặc sản (${Object.keys(Ve).length})</h3>
        <div class="barn-stock-grid">
          ${z(Object.keys(Ve))}
        </div>
      `}else if(e.activeWorkshopTab==="stand"){const f=[...Object.keys(ue),...Object.keys(Ve)].filter(C=>n.sandboxMode||e.sim.getFarmItemCount(C)>0);f.length>0&&!f.includes(e.selectedStandItemId)&&(e.selectedStandItemId=f[0]);const m=le(e.selectedStandItemId),M=e.sim.getFarmItemCount(e.selectedStandItemId),B=pn(e.selectedStandItemId,e.selectedStandPriceTier),q=Math.max(1,Math.min(Ke,n.sandboxMode?Ke:M)),z=w.lastAdPublishedAt&&a-w.lastAdPublishedAt<Is?Math.ceil((Is-(a-w.lastAdPublishedAt))/1e3):0,V=e.sim.getFarmVisitors(a),u=e.sim.getDailyProphetNewspaper(a),D=Math.max(0,Math.ceil((u.nextRefreshAt-a)/1e3));A=`
        <div class="quest-card-mini">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
            <div class="hs-card-title">🧺 Sạp Đầu Ngõ</div>
            <div class="hs-glance-strip" title="Bày nông sản dư lấy Sickle — bấm Đăng báo miễn phí mỗi 3 phút để khách mua nhanh gấp 3 lần">
              <span class="hs-glance-chip">📦 ${w.slots.length} ô · ≤×10</span>
              <span class="hs-glance-chip ${z>0?"":"is-ok"}">📰 ${z>0?de(z):"×3 miễn phí"}</span>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <select id="selStandItem" aria-label="Chọn nông sản bày sạp" style="flex:1;min-width:160px;min-height:38px;padding:4px 8px;border-radius:8px;border:1px solid var(--hs-brass);background:#fffdf7;color:var(--ink);font-weight:700;">
              ${(f.length>0?f:["ottery_wheat"]).map(C=>{const P=le(C),$=e.sim.getFarmItemCount(C);return`<option value="${C}" ${C===e.selectedStandItemId?"selected":""}>${d(P.name)} (×${n.sandboxMode?"∞":$})</option>`}).join("")}
            </select>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">
              ${[1,3,5,10].map(C=>`<button type="button" data-stand-qty-cap="${C}" aria-pressed="${Ke===C}" class="brass-btn ${Ke===C?"gold-cta":""}" style="padding:4px 8px;font-size:12px;">×${C}</button>`).join("")}
            </div>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">
              ${[["bargain","Giá hời (nhanh)"],["fair","Chuẩn (+15%)"],["premium","Cao (+35%)"]].map(([C,P])=>`<button type="button" data-stand-tier="${C}" data-active="${e.selectedStandPriceTier===C}" aria-pressed="${e.selectedStandPriceTier===C}" class="brass-btn ${e.selectedStandPriceTier===C?"gold-cta":""}" style="padding:4px 8px;font-size:12px;">${P}</button>`).join("")}
            </div>
          </div>
          <div style="font-size:12px;font-weight:700;margin-top:6px;">
            Lô bày: <strong>${q} × ${d(m.name)}</strong> → <strong>+${B*q} Sickle</strong>${z>0?` · 📰 Đăng báo tiếp sau ${de(z)}`:" · 📰 Sẵn sàng Đăng báo ×3 miễn phí"}
          </div>
        </div>

        <div class="market-deal-grid" style="margin-top:8px;">
          ${w.slots.map(C=>{if(!C.itemId){const U=n.sandboxMode||M>=1;return`
                  <div class="market-deal-card">
                    <div class="hs-card-title">Ô Sạp #${C.slotIndex+1} · Trống</div>
                    <div style="font-size:12px;color:var(--ink-soft);margin:4px 0;">Sẵn sàng bày ${q} ${d(m.name)}</div>
                    <button type="button" data-stand-list="${C.slotIndex}" ${U?"":"disabled"} class="brass-btn ${U?"gold-cta":""}" style="width:100%;">
                      🧺 Bày bán (+${B*q} Sickle)
                    </button>
                  </div>
                `}const P=le(C.itemId),$=C.qty*C.unitPrice;if(C.soldAt)return`
                  <div class="market-deal-card">
                    <div class="hs-card-title">${C.buyerEmoji??"🍺"} ${d(C.buyerName??"Khách lữ hành")} đã mua!</div>
                    <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                      <img src="${P.iconSrc}" alt="${d(P.name)}" style="width:32px;height:32px;object-fit:contain;" />
                      <div style="font-size:13px;font-weight:700;">${C.qty} × ${d(P.name)}</div>
                    </div>
                    <button type="button" data-stand-claim="${C.slotIndex}" class="owl-green-send-btn" style="width:100%;padding:6px 10px;font-size:12px;">
                      🪙 Thu +${$} Sickle
                    </button>
                  </div>
                `;const F=gn(C.unitPrice,P.sellValue,!!C.advertised),O=Math.max(1,Math.ceil((C.listedAt+F-a)/1e3)),G=!C.advertised&&(n.sandboxMode||z<=0);return`
                <div class="market-deal-card">
                  <div class="hs-card-title">Ô Sạp #${C.slotIndex+1} · ${C.advertised?"📰 Đang lên báo ×3":"Đang rao"}</div>
                  <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                    <img src="${P.iconSrc}" alt="${d(P.name)}" style="width:32px;height:32px;object-fit:contain;" />
                    <div>
                      <div style="font-size:13px;font-weight:700;">${C.qty} × ${d(P.name)}</div>
                      <div style="font-size:12px;color:var(--ink-soft);">Giá ${$} Sickle · khách ghé ~${de(O)}</div>
                    </div>
                  </div>
                  ${C.advertised?'<div style="font-size:12px;font-weight:700;color:#15803d;">✓ Đã đăng lên Nhật Báo (tốc độ ×3)</div>':`<button type="button" data-stand-advertise="${C.slotIndex}" ${G?"":"disabled"} class="brass-btn ${G?"gold-cta":""}" style="width:100%;font-size:12px;padding:5px 8px;">
                          ${z>0&&!n.sandboxMode?`📰 Chờ ${de(z)}`:"📰 Đăng báo (×3 tốc độ)"}
                        </button>`}
                </div>
              `}).join("")}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin:14px 0 6px;">
          <h3 class="hs-section-title" style="margin:0;">🦉 Khách Dạo Cổng</h3>
          <span class="hs-glance-chip is-gold" title="Khách ghé cổng trả giá cao hơn giá gốc từ 18% đến 32%">🪙 +18%~+32%</span>
        </div>
        <div class="market-deal-grid">
          ${V.map(C=>{if(C.arrivesAt&&C.arrivesAt>a){const O=Math.max(1,Math.ceil((C.arrivesAt-a)/1e3));return`
                  <div class="market-deal-card" style="opacity:0.78;">
                    <div class="hs-card-title">🦉 Đang đón vị khách mới...</div>
                    <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;">Sẽ ghé cổng Hang Sóc sau ${se(O)}</div>
                  </div>
                `}const P=le(C.itemId),$=e.sim.getFarmItemCount(C.itemId),F=n.sandboxMode||$>=C.qty;return`
                <div class="market-deal-card">
                  <div class="hs-card-title">${C.visitorEmoji} ${d(C.visitorName)}</div>
                  <div style="font-size:12px;color:var(--ink-soft);margin:2px 0 6px;">"${d(C.quoteVi)}"</div>
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                    <img src="${P.iconSrc}" alt="${d(P.name)}" style="width:32px;height:32px;object-fit:contain;" />
                    <div style="font-size:13px;font-weight:700;">
                      Mua ${C.qty} ${d(P.name)} <span style="opacity:0.8;">(Kho: ${n.sandboxMode?"∞":$})</span>
                    </div>
                  </div>
                  <div style="display:flex;gap:6px;">
                    <button type="button" data-visitor-accept="${d(C.id)}" ${F?"":"disabled"} class="owl-green-send-btn" style="flex:1;padding:6px 8px;font-size:12px;${F?"":"opacity:0.55;"}">
                      ✓ Bán +🪙${C.offerSickle} · +⭐${C.offerXp}
                    </button>
                    <button type="button" data-visitor-dismiss="${d(C.id)}" class="brass-btn" style="padding:6px 10px;font-size:12px;" title="Hẹn dịp khác (đổi khách mới sau 90 giây)">
                      ✕
                    </button>
                  </div>
                </div>
              `}).join("")}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin:14px 0 6px;">
          <h3 class="hs-section-title" style="margin:0;">📰 Nhật Báo Tiên Tri — Số #${u.editionId} (đổi sau ${de(D)})</h3>
          <button id="btnNewspaperRefreshEarly" type="button" class="brass-btn" style="padding:4px 10px;font-size:12px;" title="Gọi Cú giao số báo mới sớm (1 Cát)">
            ⏳ Số mới (1 Cát)
          </button>
        </div>
        <div class="market-deal-grid">
          ${u.ads.map(C=>{const P=C.kind==="farm_item"&&C.itemId?`${C.qty} × ${le(C.itemId).name}`:C.kind==="muggle_plug"?`${C.qty} × 🔌 Bộ Phích Cắm Muggle`:C.kind==="compost"?`${C.qty} × 🌿 Phân Ủ Thảo Dược`:`${C.qty} × 🧪 Bình Sương Mai`,$=C.kind==="farm_item"&&C.itemId?`<img src="${le(C.itemId).iconSrc}" alt="${d(P)}" style="width:32px;height:32px;object-fit:contain;" />`:`<span style="font-size:24px;line-height:1;">${C.kind==="muggle_plug"?"🔌":C.kind==="compost"?"🌿":"🧪"}</span>`,F=!C.sold&&(n.sandboxMode||n.galleons>=C.priceSickle);return`
                <div class="market-deal-card ${C.sold?"claimed":""}" style="${C.isRareDeal?"border-color:#d97706;":""}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <div class="hs-card-title">${C.sellerEmoji} ${d(C.sellerName)}</div>
                    ${C.isRareDeal?'<span class="owl-spotlight-tag">✨ Hàng hiếm</span>':""}
                  </div>
                  <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                    ${$}
                    <div style="font-size:13px;font-weight:700;">${d(P)}</div>
                  </div>
                  <button type="button" data-newspaper-buy="${d(C.id)}" ${F?"":"disabled"} class="brass-btn ${F?"gold-cta":""}" style="width:100%;padding:5px 8px;font-size:12px;">
                    ${C.sold?"✓ Đã mua":`🪙 Mua (${C.priceSickle.toLocaleString("vi-VN")} Sickle)`}
                  </button>
                </div>
              `}).join("")}
        </div>
      `}else if(e.activeWorkshopTab==="market"){const c=le(v.spotlightCropId),f=le(v.spotlightGoodId),m=e.sim.getFarmItemCount(v.spotlightCropId),M=e.sim.getFarmItemCount(v.spotlightGoodId),B=Math.max(16,Math.round(c.sellValue*2*1.6)+12),q=Math.max(16,Math.round(f.sellValue*1*1.6)+12),z=r>0&&(n.sandboxMode||m>=2),V=r>0&&(n.sandboxMode||M>=1),u=Math.max(0,1-v.rerollsUsed),D=e.sim.ensureCountyFair(a),C=xs(e,a);A=`
        ${`
        <div class="hs-market-fair-hub-banner" data-market-fair-hub-banner="1">
          <div class="hs-market-fair-hub-copy">
            <div class="hs-market-fair-hub-title" title="Hội Chợ Mùa Gặt &amp; Bảng Đa Nhiệm đã quy tụ về Lễ Hội">
              ${Z("prop_ribbon_unveil")} Hội Chợ &amp; Đa Nhiệm
            </div>
            <div class="hs-market-fair-hub-meta">
              <span class="hs-stat-pill">🎀 ${D.dailyRibbons}/300</span>
              <span class="hs-stat-pill">📅 ${D.calendarStamps}/7 ngày</span>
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
                <img src="${c.iconSrc}" alt="${d(c.name)}" style="width:36px;height:36px;object-fit:contain;" />
                <div>
                  <div class="hs-card-title">2 × ${d(c.name)}</div>
                  <div style="font-size:12px;opacity:0.86;">Kho: ${n.sandboxMode?"∞":m}/2</div>
                </div>
              </div>
              <button type="button" class="brass-btn ${z?"gold-cta":""}" data-sell-spotlight="crop" title="Bán 2 nông sản Tiêu Điểm lấy ${B} Sickle và 1 Phân Ủ" ${z?"":"disabled"} style="width:100%;">
                🪙 +${B} · +1 🌿
              </button>
            </div>

            <div class="market-deal-card">
              <div style="display:flex;align-items:center;gap:8px;">
                <img src="${f.iconSrc}" alt="${d(f.name)}" style="width:36px;height:36px;object-fit:contain;" />
                <div>
                  <div class="hs-card-title">1 × ${d(f.name)}</div>
                  <div style="font-size:12px;opacity:0.86;">Kho: ${n.sandboxMode?"∞":M}/1</div>
                </div>
              </div>
              <button type="button" class="brass-btn ${V?"gold-cta":""}" data-sell-spotlight="good" title="Bán 1 đặc sản Tiêu Điểm lấy ${q} Sickle và 1 Phân Ủ" ${V?"":"disabled"} style="width:100%;">
                🪙 +${q} · +1 🌿
              </button>
            </div>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin:10px 0 8px;">
          <h3 class="hs-section-title" style="margin:0;">3 Thương Vụ Thương Lái Hogsmeade</h3>
          <button id="btnRerollMarketFair" type="button" class="brass-btn" ${u<=0&&!n.sandboxMode?"disabled":""}>
            🔄 Đổi Sạp (${n.sandboxMode?"∞":`${u}/1`})
          </button>
        </div>

        <div class="market-deal-grid">
          ${v.deals.map($=>{const F=le($.inputItemId),O=e.sim.getFarmItemCount($.inputItemId),G=!$.claimed&&(n.sandboxMode||O>=$.inputQty),U=[{label:`🪙 +${$.rewardSickle}`,tip:`Thưởng ${$.rewardSickle} Sickle`},{label:`⭐ +${$.rewardXp}`,tip:`Thưởng ${$.rewardXp} XP`}];if($.rewardCompost&&U.push({label:`🌿 +${$.rewardCompost}`,tip:`Thưởng ${$.rewardCompost} Phân Ủ Thảo Dược`}),$.rewardSeedCropId&&$.rewardSeedQty){const x=ue[$.rewardSeedCropId];U.push({label:`🌱 +${$.rewardSeedQty} ${d(x.name)}`,tip:`Tặng ${$.rewardSeedQty} hạt ${d(x.name)}`})}return $.rewardMorningDew&&U.push({label:`💧 +${$.rewardMorningDew}`,tip:`Thưởng ${$.rewardMorningDew} Bình Sương Mai`}),$.rewardMugglePlug&&U.push({label:`🔌 +${$.rewardMugglePlug}`,tip:`Thưởng ${$.rewardMugglePlug} Phích Cắm`}),$.rewardTimeSand&&U.push({label:`⏳ +${$.rewardTimeSand}`,tip:`Thưởng ${$.rewardTimeSand} Cát Xoay Thời Gian`}),`
                <div class="market-deal-card ${$.claimed?"claimed":""}">
                  <div>
                    <div class="hs-card-title" style="margin-bottom:6px;">${$.merchantEmoji} ${d($.merchantName)}</div>
                    <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                      <img src="${F.iconSrc}" alt="${d(F.name)}" style="width:32px;height:32px;object-fit:contain;" />
                      <div style="font-size:13px;font-weight:700;">
                        ${d(F.name)} (${n.sandboxMode?"∞":O}/${$.inputQty})
                      </div>
                    </div>
                    <div class="hs-stat-pills">
                      ${U.map(x=>`<span class="hs-stat-pill" title="${x.tip}">${x.label}</span>`).join("")}
                    </div>
                  </div>
                  <button
                    type="button"
                    class="brass-btn ${G?"gold-cta":""}"
                    data-claim-market-deal="${d($.id)}"
                    title="${$.claimed?"Đã giao dịch thương vụ này hôm nay":`Đổi ${$.inputQty} ${d(F.name)} lấy thương vụ`}"
                    ${$.claimed||!G?"disabled":""}
                    style="width:100%;"
                  >
                    ${$.claimed?"✓ Đã chốt":"🪙 Chốt đơn"}
                  </button>
                </div>
              `}).join("")}
        </div>
      `}else if(e.activeWorkshopTab==="brew"){const c=Math.max(0,Math.ceil((2e4-(a-(n.supply.lastHerbPlotHarvestAt||0)))/1e3)),f=Math.max(0,Math.ceil(((n.supply.butterbeerBoostEndsAt||0)-a)/1e3)),m=Math.max(0,Math.ceil(((n.supply.felixBoostEndsAt||0)-a)/1e3)),M=n.supply.activeBrew,B=M?Ht.find($=>$.id===M.goodId):void 0,q=M?Math.max(0,Math.ceil((M.endsAt-a)/1e3)):0,z=Math.max(0,n.supply.brewCompletedCount??0),V=z+1,u=n.buildings.some($=>J($.itemId)?.isWorkshopBrewery&&a>=$.constructEndsAt),D=e.sim.activeSynergies.activeIds.has("combo_herb_brewery"),C=z===0?"Mẻ #1 (1h)":z===1?"Mẻ #2 (2h)":z===2?"Mẻ #3 (4h)":`Mẻ #${V} (6h)`,P=["mandrake_leaf","sweet_pumpkin","starlight_dust","magic_cacao"];A=`
        <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div class="hs-card-title">🌿 Luống Thảo Dược</div>
          <button id="btnWsQuickHerb" type="button" class="brass-btn ${c===0||n.sandboxMode?"gold-cta":""}">
            ${c>0&&!n.sandboxMode?`🌱 (${de(c)})`:"🌿 Hái Thảo Dược"}
          </button>
        </div>

        <div class="quest-card-mini" title="Thời gian nấu tăng theo chu kỳ 1h → 2h → 4h → 6h; dựng Xưởng giảm 45%, kích Combo giảm thêm 22%">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <span style="font-size:13px;font-weight:700;color:var(--brand-strong);">🔥 Nhiệt Vạc · ${C}</span>
            <div class="hs-glance-strip">
              <span class="hs-glance-chip">⏱️ 1→2→4→6h</span>
              <span class="hs-glance-chip ${u?"is-ok":""}">${u?"✓":"🏗️"} −45% Xưởng</span>
              ${D?'<span class="hs-glance-chip is-ok">✓ −22% Combo</span>':""}
            </div>
          </div>
        </div>

        <div class="ingredient-bar">
          ${P.map($=>{const F=ss[$],O=n.supply.ingredients[$]??0;return`
                <div class="ingredient-pill">
                  <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;">
                    <span>${F.emoji} ${F.name}</span>
                    <span style="color:#b45309;">×${n.sandboxMode?"∞":O}</span>
                  </div>
                </div>
              `}).join("")}
        </div>

        ${f>0||m>0?`
              <div data-ws-buff-banner="1" class="quest-card-mini" style="font-size:12px;font-weight:700;color:#15803d;">
                ✨ ${f>0?`🍻 +85% Sickle (${se(f)}) `:""}${m>0?`• 🧪 +35% XP (${se(m)})`:""}
              </div>
            `:""}

        ${M&&B?`
              <div class="quest-card-mini">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <div data-ws-brew-left="1" style="font-size:13px;font-weight:700;color:#6b21a8;">
                    🔥 ${B.emoji} ${d(B.name)} (${se(q)})
                  </div>
                  <button id="btnWsSpeedBrew" type="button" class="brass-btn gold-cta" style="padding:4px 10px;">
                    ⏳ 1 Cát
                  </button>
                </div>
              </div>
            `:""}

        <div class="grid-2col">
          ${Ht.map($=>{const F=n.supply.goods[$.id]??0,O=e.sim.getBrewDurationSec($),G=de(O),U=Object.entries($.inputs).map(([x,N])=>{const I=ss[x],j=n.supply.ingredients[x]??0;return`<span style="color:${n.sandboxMode||j>=(N??0)?"#15803d":"#dc2626"};font-weight:700;">${I.emoji} ${j}/${N}</span>`}).join(" • ");return`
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
      `}else if(e.activeWorkshopTab==="cargo"){const c=Math.max(1,Math.round((240+n.level*40)/5)),f=Math.round(160+n.level*25),m=n.supply.cargoCrates.some(q=>!!(q.helpRequestedAt||q.helpedByNeighborName)),{earlyBirdBannerHtml:M,forecastSectionHtml:B}=eo(e,a);A=`
        <div class="quest-card-mini">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div class="hs-card-title">
              🚂 Tàu #${n.supply.cargoTrainIndex}
            </div>
            <div class="hs-glance-strip" title="Thưởng hoàn tất cả 3 kiện hàng chuyến tàu hiện tại">
              <span class="hs-glance-chip is-gold">🪙 +${c.toLocaleString("vi-VN")}</span>
              <span class="hs-glance-chip">⭐ +${f}</span>
              <span class="hs-glance-chip is-gold">⏳ +2</span>
            </div>
          </div>
          ${M}
        </div>

        <div class="crate-grid">
          ${n.supply.cargoCrates.map((q,z)=>{const V=e.sim.getCargoCrateStockInfo(q),u=le(V.barnItemId),D=Ht.find(C=>C.id===q.goodId);return`
                <div class="crate-card ${q.fulfilled?"done":""}">
                  <div>
                    <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:#92400e;">
                      <span>#${z+1}</span>
                      <span>${q.fulfilled?"✓":`${n.sandboxMode?"∞":V.haveBarn}/${q.qtyRequired}`}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;margin:6px 0;">
                      <img src="${u.iconSrc}" alt="${d(u.name)}" style="width:32px;height:32px;object-fit:contain;" />
                      <div>
                        <div class="hs-card-title">${d(u.name)} ×${q.qtyRequired}</div>
                        ${V.allowBrewEquiv&&D&&V.haveBrew>0?`<div style="font-size:11px;opacity:0.8;">+ ${V.haveBrew} mẻ ${d(D.name)} (Vạc Phép)</div>`:""}
                      </div>
                    </div>
                    <div style="font-size:12px;font-weight:700;color:#15803d;">
                      +${q.rewardSickle} Sickle · +${q.rewardXp} ⭐ · +${q.rewardTimeSand} ⏳
                    </div>
                  </div>
                  ${q.fulfilled?`<div style="font-size:12px;font-weight:700;color:#15803d;text-align:center;padding:6px 0;">${q.helpedByNeighborName?`✓ ${d(q.helpedByNeighborEmoji??"🤝")} ${d(q.helpedByNeighborName)} đóng hộ`:"✓ Đã chất"}</div>`:V.canFulfill?`<button type="button" data-fulfill-crate="${d(q.id)}" class="brass-btn gold-cta" style="width:100%;">📦 Chất hàng</button>`:`<div style="display:flex;flex-direction:column;gap:6px;">
                            <button type="button" data-jump-cargo-item="${d(V.barnItemId)}" class="brass-btn gold-cta" style="width:100%;">→ Tìm / Sản xuất</button>
                            ${q.helpRequestedAt?'<div style="font-size:12px;font-weight:700;color:var(--brand-strong);text-align:center;padding:4px 0;">🦉 Đang gọi...</div>':`<button type="button" data-help-cargo-crate="${d(q.id)}" class="brass-btn" style="width:100%;" title="Nhờ hàng xóm đóng hộ kiện hàng này (tối đa 1 kiện mỗi chuyến tàu)" ${m?"disabled":""}>🦉 Nhờ đóng hộ (1/tàu)</button>`}
                            ${V.allowBrewEquiv?'<button type="button" data-goto-brew="1" class="brass-btn" style="width:100%;">🧪 Nấu ở Vạc Phép</button>':""}
                          </div>`}
                </div>
              `}).join("")}
        </div>

        ${B}
      `}else e.activeWorkshopTab==="garden"?A=ao(e,a):e.activeWorkshopTab==="mine"?A=no(e,a):A=`
        <div class="grid-2col">
          ${an.map(c=>{const f=e.sim.activeSynergies.activeIds.has(c.id),m=c.requiredItems.map(M=>J(M)?.name??M).join(" + ");return`
              <div class="quest-card-mini" style="border-color:${f?"#d97706":"rgba(176, 125, 67, 0.45)"};">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <span class="hs-card-title">${c.emoji} ${d(c.name)}</span>
                  <span style="font-size:12px;font-weight:700;white-space:nowrap;color:${f?"#15803d":"#78350f"};">
                    ${f?"✓":`≤${c.maxRadius} ô`}
                  </span>
                </div>
                <div style="font-size:12px;font-weight:700;color:#92400e;margin:4px 0;">${m}</div>
                <div style="font-size:12px;font-weight:700;color:#15803d;">
                  +${c.goldBonusPct}% Sickle · +${c.xpBonusPct}% XP
                </div>
              </div>
            `}).join("")}
        </div>
      `;t.innerHTML=_+A,t.dataset.activeWsTab=e.activeWorkshopTab,Ye(t,s,!!(i&&i!==e.activeWorkshopTab)),t.dataset.cargoSig=n.supply.cargoCrates.map(c=>`${c.id}:${c.fulfilled?1:0}:${c.helpRequestedAt?1:0}:${c.helpedByNeighborName??""}`).join("|")}const ea="/game/trang-trai-hang-soc/sprites/",ut=new WeakMap;function be(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function xa(e){switch(e){case"harvest_crop":return"🌾";case"owl_order":return"🦉";case"workshop_batch":return"🥧";case"visitor_sale":return"🪙";case"cargo_crate":return"📦";case"pasture_harvest":return"🐾";case"minigame_win":return"🏆";case"molly_supply":return"🧺"}}function go(e){switch(e){case"harvest_crop":return{ctaLabel:"→ Ra ruộng",hintVi:"Gợi ý: Thu hoạch các thửa ruộng chín ngoài thung lũng để cộng tiến độ ngay."};case"owl_order":return{ctaLabel:"→ Mở Đơn Cú",hintVi:"Gợi ý: Chuyển sang tab Đơn Cú ngay bên trên để gửi đơn giao hàng."};case"workshop_batch":return{ctaLabel:"→ Ra xưởng",hintVi:"Gợi ý: Thu hoạch mẻ bánh hoặc đặc sản đã chín tại các xưởng chế biến."};case"visitor_sale":return{ctaLabel:"→ Đón khách",hintVi:"Gợi ý: Chạm Khách Ghé Cổng đứng gần Quầy Ven Đường để bán nhanh."};case"cargo_crate":return{ctaLabel:"→ Mở Tàu Hàng",hintVi:"Gợi ý: Mở kho Tàu Tốc Hành để đóng kiện tiếp tế nhận điểm."};case"pasture_harvest":return{ctaLabel:"→ Ra đồng cỏ",hintVi:"Gợi ý: Thu hoạch trứng, sữa, lông tại Đồng Cỏ Thú ngoài trang trại."};case"minigame_win":return{ctaLabel:"→ Chơi Mini Game",hintVi:"Gợi ý: Thắng bất kỳ màn Bùa Gặt hoặc Đại Sảnh Khảo Thí để ghi tiến độ."};case"molly_supply":return{ctaLabel:"→ Vào ván dùng Gói",hintVi:"Gợi ý: Dùng Gói Tiếp Tế Bà Molly trong lúc chơi Mini Game."}}}function mo(e){return!!(e.completedAt||e.objectives.length>0&&e.objectives.every(t=>t.progress>=t.target))}function bo(e){const t=[];return e.rewardSickle>0&&t.push(`<span class="hs-derby-rew-chip is-sickle">🪙 +${e.rewardSickle.toLocaleString("vi-VN")}</span>`),e.rewardPlug&&e.rewardPlug>0&&t.push(`<span class="hs-derby-rew-chip">🔌 +${e.rewardPlug}</span>`),e.rewardCompost&&e.rewardCompost>0&&t.push(`<span class="hs-derby-rew-chip">🌿 +${e.rewardCompost}</span>`),e.rewardDew&&e.rewardDew>0&&t.push(`<span class="hs-derby-rew-chip">🧪 +${e.rewardDew} Sương</span>`),e.rewardSand&&e.rewardSand>0&&t.push(`<span class="hs-derby-rew-chip">⏳ +${e.rewardSand}</span>`),e.rewardTalisman&&e.rewardTalisman>0&&t.push(`<span class="hs-derby-rew-chip is-fire">🔥 +${e.rewardTalisman} Bùa</span>`),e.rewardStars&&e.rewardStars>0&&t.push(`<span class="hs-derby-rew-chip is-star">🌟 +${e.rewardStars}</span>`),t.join("")}function uo(e,t,i){const s=new Set(t),n=je[je.length-1]?.pointsRequired??2e3,a=Math.min(100,Math.round(e/Math.max(1,n)*100)),p=je.filter(v=>s.has(v.tier)).length,o=je.filter(v=>!s.has(v.tier)&&(i||e>=v.pointsRequired)).length,l=je.map(v=>{const R=s.has(v.tier),r=i||e>=v.pointsRequired,y=R?"is-claimed":r?"is-ready":"is-locked",L=v.pointsRequired>=1e3?`${(v.pointsRequired/1e3).toFixed(1).replace(/\.0$/,"")}k`:String(v.pointsRequired);return`
      <div class="hs-derby-track-node ${y}">
        <span class="hs-derby-track-dot" aria-hidden="true">${R?"✓":v.tier}</span>
        <span class="hs-derby-track-pts">${L}</span>
      </div>
    `}).join(""),g=je.map(v=>{const R=s.has(v.tier),r=i||e>=v.pointsRequired,y=!R&&r,L=R?"is-claimed":y?"is-ready":"is-locked",H=v.tier===5?" is-grand":"",w=Math.max(0,v.pointsRequired-e),h=R?'<span class="hs-derby-ms-status is-claimed">✓ Đã nhận</span>':y?`<button type="button" class="hs-derby-btn hs-derby-btn-green hs-derby-ms-claim" data-derby-claim-milestone="${v.tier}">🎁 Nhận</button>`:`<span class="hs-derby-ms-status is-locked">🔒 Còn ${w.toLocaleString("vi-VN")} đ</span>`;return`
      <article class="hs-derby-ms-card ${L}${H}">
        <div class="hs-derby-ms-top">
          <div class="hs-derby-ms-head">
            <span class="hs-derby-ms-tier">Mốc ${v.tier}</span>
            <strong class="hs-derby-ms-title">${be(v.labelVi)}</strong>
          </div>
          <span class="hs-derby-ms-pts">🏆 ${v.pointsRequired.toLocaleString("vi-VN")} đ</span>
        </div>
        <div class="hs-derby-ms-body">
          <div class="hs-derby-ms-rewards">${bo(v)}</div>
          <div class="hs-derby-ms-cta">${h}</div>
        </div>
      </article>
    `}).join("");return`
    <section class="hs-derby-section hs-derby-milestones" aria-label="5 Rương Mốc Derby">
      <div class="hs-derby-sec-head">
        <h3 class="hs-derby-sec-title">🎁 5 Rương Mốc Derby</h3>
        ${o>0?`<span class="hs-derby-sec-pill is-ready">🎁 ${o} rương chờ mở</span>`:`<span class="hs-derby-sec-pill">${p}/${je.length} đã nhận</span>`}
      </div>
      <div class="hs-derby-track-wrap">
        <div class="hs-derby-track-bar" role="progressbar" aria-label="Tiến độ Rương Mốc Derby" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${Math.min(e,n)}">
          <div class="hs-derby-track-fill" style="width:${a}%"></div>
        </div>
        <div class="hs-derby-track-nodes">${l}</div>
      </div>
      <div class="hs-derby-ms-grid">${g}</div>
    </section>
  `}function yo(e,t,i,s,n){if(!e){const v=i>=s,R=v?n?`Bạn đã hoàn thành toàn bộ ${s}/${s} nhiệm vụ Derby tuần này — thành tích tuyệt vời cho Nhà!`:`Bạn đã hoàn thành đủ ${ns}/${ns} nhiệm vụ tuần này! Có thể mở thêm nhiệm vụ #8 bằng ${pa} ⏳ Cát ở đầu trang.`:"Chọn 1 nhiệm vụ từ bảng 8 việc bên dưới để bắt đầu ghi điểm Derby cho Nhà!";return`
      <section class="hs-derby-section hs-derby-active-sec" aria-label="Nhiệm Vụ Đang Làm">
        <div class="hs-derby-sec-head">
          <h3 class="hs-derby-sec-title">⭐ Nhiệm Vụ Đang Làm</h3>
          <span class="hs-derby-sec-pill">${v?"✓ Đủ định mức":"Trống"}</span>
        </div>
        <div class="hs-derby-active-empty${v?" is-capped":""}">
          <span class="hs-derby-empty-ico" aria-hidden="true">${v?"🏆":"🌾"}</span>
          <p class="hs-derby-empty-text">${be(R)}</p>
        </div>
      </section>
    `}const a=mo(e),p=Math.max(0,Math.ceil((e.expiresAt-t)/1e3)),o=e.objectives.find(v=>v.progress<v.target)??e.objectives[0],l=o?go(o.eventKind):null,g=e.objectives.map(v=>{const R=v.progress>=v.target,r=Math.min(100,Math.round(v.progress/Math.max(1,v.target)*100)),y=xa(v.eventKind);return`
        <div class="hs-derby-obj-row${R?" is-done":""}">
          <div class="hs-derby-obj-top">
            <span class="hs-derby-obj-label">${y} ${be(v.labelVi)}</span>
            <span class="hs-derby-obj-count">${R?"✓ ":""}${Math.min(v.progress,v.target)}/${v.target}</span>
          </div>
          <div class="hs-derby-obj-bar" aria-hidden="true">
            <div class="hs-derby-obj-fill${R?" is-done":""}" style="width:${r}%"></div>
          </div>
        </div>
      `}).join(""),S=a?`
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
          ${a?"✓ Sẵn sàng nộp":`⏳ <span data-derby-countdown-end="${e.expiresAt}">${se(p)}</span>`}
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
        ${S}
      </div>
    </section>
  `}function vo(e,t,i,s){if(!!(e.trashedUntilAt&&e.trashedUntilAt>t)){const l=Math.max(1,Math.ceil((e.trashedUntilAt-t)/1e3));return`
      <article class="hs-derby-task-card is-trashed" data-derby-slot="${e.slotIndex}">
        <div class="hs-derby-card-top">
          <span class="hs-derby-slot-tag">Ô #${e.slotIndex+1}</span>
          <span class="hs-derby-dur-pill">⏳ <span data-derby-countdown-end="${e.trashedUntilAt}" data-derby-countdown-trash="1">${se(l)}</span></span>
        </div>
        <div class="hs-derby-trashed-body">
          <strong class="hs-derby-trashed-title">Đang gọi nhiệm vụ mới…</strong>
          <p class="hs-derby-trashed-sub">Tự động hồi miễn phí sau thời gian chờ 15 phút.</p>
        </div>
        <div class="hs-derby-card-actions is-single">
          <button type="button" class="hs-derby-btn hs-derby-btn-gold" data-derby-restore="${be(e.id)}">
            ⏳ Gọi việc mới (${xn} Cát)
          </button>
        </div>
      </article>
    `}const a=i||s,p=i?"Hãy hoàn thành hoặc hủy nhiệm vụ đang làm trước":s?"Bạn đã hoàn thành hết định mức nhiệm vụ tuần này":`Nhận nhiệm vụ ${e.titleVi}`,o=e.objectives.map(l=>`
        <li class="hs-derby-card-obj">
          <span class="hs-derby-card-obj-name">${xa(l.eventKind)} ${be(l.labelVi)}</span>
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
          <span class="hs-derby-dur-pill">⏳ ${de(e.durationSec)}</span>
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
          title="${be(p)}"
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
  `}function ho(e,t=Date.now()){const i=mn(e.sim,t),s=bn(e.sim,t),n=e.sim.getFarmScoreSummary(t),a=e.sim.getPlayerHouse(),o=$t()?.house===null,l=o?`${ea}ui_trophy_cup.webp`:`${ea}crest-${a.toLowerCase()}.webp`,g=Math.min(100,Math.round(s.points/Math.max(1,un)*100)),S=s.tasksCompleted>=ns&&!s.bonusSlotUnlocked,v=!!i.activeTask,R=s.tasksCompleted>=s.maxTasks,r=!!e.sim.state.sandboxMode,y=i.boardTasks.map(L=>vo(L,t,v,R)).join("");return`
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
              Nộp việc mở 5 Rương Móng Ngựa &amp; thưởng lớn XP cho môn Nông Trại (Mốc #${n.currentMilestone} · ${n.weeklyMilestonesCleared}/${n.minMilestonesForHouseCup} mốc tuần)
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
          ${S?`<button type="button" id="btnDerbyUnlockBonus" class="hs-derby-btn hs-derby-btn-gold">⏳ Mở thêm nhiệm vụ #8 (${pa} Cát)</button>`:""}
        </div>
      </header>

      ${uo(s.points,i.claimedMilestones,r)}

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
  `}function fo(e,t,i){const s=e.root.querySelector("#questDialog");switch(t){case"owl_order":e.activeQuestTab="orders",i();return;case"cargo_crate":s?.close(),e.openWorkshopDialog("cargo");return;case"minigame_win":case"molly_supply":s?.close(),e.openLastPlayedMinigame();return;case"harvest_crop":s?.close(),e.showToast("🌾 Chạm các thửa ruộng chín ngoài thung lũng để thu hoạch!","🌾");return;case"pasture_harvest":s?.close(),e.showToast("🐾 Chạm Đồng Cỏ Thú đã sẵn sàng trên bản đồ để thu hoạch!","🐾");return;case"workshop_batch":s?.close(),e.showToast("🥧 Chạm các Xưởng Chế Biến trên bản đồ để thu hoạch mẻ bánh!","🥧");return;case"visitor_sale":s?.close(),e.showToast("🪙 Chạm Khách Ghé Cổng gần Quầy Ven Đường để bán hàng!","🪙");return}}function So(e,t){if(typeof window>"u"||typeof window.setInterval!="function")return;const i=ut.get(e);if(i&&(window.clearInterval(i),ut.delete(e)),!(e.querySelector("[data-derby-countdown-end]")!==null))return;const n=window.setInterval(()=>{const a=e.closest("dialog");if(!e.isConnected||!e.querySelector(".hs-derby-panel")||a&&!a.open){window.clearInterval(n),ut.delete(e);return}const p=Date.now();let o=!1;e.querySelectorAll("[data-derby-countdown-end]").forEach(l=>{const g=Number(l.dataset.derbyCountdownEnd);if(!Number.isFinite(g))return;const S=Math.max(0,Math.ceil((g-p)/1e3));l.textContent=se(S),S<=0&&(o=!0)}),o&&(window.clearInterval(n),ut.delete(e),t())},1e3);ut.set(e,n)}function $o(e,t,i){e.querySelector("#btnDerbyOpenFarmLb")?.addEventListener("click",()=>{t.root.querySelector("#questDialog")?.close(),t.openLeaderboardDialog("farm","valley")}),e.querySelector("#btnDerbyOpenHouseCup")?.addEventListener("click",()=>{t.root.querySelector("#questDialog")?.close(),t.openHouseCupIntroDialog()}),e.querySelector("#btnDerbyUnlockBonus")?.addEventListener("click",()=>{const s=yn(t.sim);s.ok||t.showToast(s.msg,"⏳"),t.refreshHeader(),i()}),e.querySelectorAll("[data-derby-claim-milestone]").forEach(s=>{s.addEventListener("click",()=>{const n=Number(s.dataset.derbyClaimMilestone);if(n!==1&&n!==2&&n!==3&&n!==4&&n!==5)return;const a=vn(t.sim,n);a.ok||t.showToast(a.msg,"🎁"),t.refreshHeader(),i()})}),e.querySelector("#btnDerbyCompleteActive")?.addEventListener("click",()=>{const s=hn(t.sim);s.ok||t.showToast(s.msg,"🏆"),t.refreshHeader(),i()}),e.querySelector("#btnDerbyAbandonActive")?.addEventListener("click",()=>{const s=fn(t.sim);s.ok||t.showToast(s.msg,"✕"),i()}),e.querySelectorAll("[data-derby-jump]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.derbyJump;n&&fo(t,n,i)})}),e.querySelectorAll("[data-derby-accept]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.derbyAccept??"";if(!n)return;const a=Sn(t.sim,n);a.ok||t.showToast(a.msg,"🏆"),i()})}),e.querySelectorAll("[data-derby-trash]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.derbyTrash??"";if(!n)return;const a=$n(t.sim,n);a.ok||t.showToast(a.msg,"🧹"),i()})}),e.querySelectorAll("[data-derby-restore]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.derbyRestore??"";if(!n)return;const a=wn(t.sim,n);a.ok||t.showToast(a.msg,"⏳"),t.refreshHeader(),i()})}),So(e,i)}function rl(e,t){t&&(e.activeFeastTab=t),e.closeHudPopovers(),ps(e);const i=e.root.querySelector("#harvestFeastDialog");i&&!i.open&&i.showModal()}function cl(e){const t=e.sim.getHarvestFeastActivePerks().endlessChestsAvailable,i=xs(e),s=e.sim.getClaimableHarvestFeastCount()+t+i,n=e.root.querySelector("#badgeFeastCount");n&&(s>0?(n.textContent=String(s),n.classList.remove("hidden")):n.classList.add("hidden"));const a=e.root.querySelector("#badgeManageFeastCount");a&&(s>0?(a.textContent=String(s),a.classList.remove("hidden")):a.classList.add("hidden"))}function dl(e,t){const i=e.root.querySelector("#ribbonUnveilToastCard");i&&(i.innerHTML=`
      <div class="ribbon-unveil-banner-inner">
        <img src="/game/trang-trai-hang-soc/sprites/prop_ribbon_unveil.webp" alt="" class="ribbon-unveil-banner-art" />
        <div class="ribbon-unveil-banner-body">
          <div class="ribbon-unveil-banner-kicker">🎀 ${d(t.speakerEmoji)} ${d(t.speakerName)}</div>
          <div class="ribbon-unveil-banner-title">${d(t.buildingName)}</div>
          <div class="ribbon-unveil-banner-rewards">${t.bonusSickle>0?`+${t.bonusSickle.toLocaleString("vi-VN")} 🪙 • +${t.bonusXp.toLocaleString("vi-VN")} ⭐ • +${t.feastPoints} 🍁`:"Thưởng khánh thành chỉ nhận một lần cho mỗi loại công trình"}</div>
        </div>
      </div>
    `,i.classList.remove("hidden"),e.ribbonBannerTimer&&window.clearTimeout(e.ribbonBannerTimer),e.ribbonBannerTimer=window.setTimeout(()=>{i.classList.add("hidden"),e.ribbonBannerTimer=0},5200))}const wo={"🔥":"beast_phoenix","🎀":"prop_ribbon_unveil","🎄":"yule_blue_spruce_starlight","💰":"ui_icon_golden_sickle","🐸":"ui_icon_frog_choc","👑":"ui_trophy_cup","🧪":"ui_icon_herb_elixir"};function Yt(e){const t=wo[e];return t?Z(t):d(e)}const xo={luna:"crest-ravenclaw",dumbledore:"staff_wizard"};function ps(e){const t=e.root.querySelector("#harvestFeastDialogContent");if(!t)return;const i=t.dataset.activeFeastTab??"",s=dt(t),n=Date.now(),a=e.activeFeastTab==="fair"?"fair":"feast",p=e.sim.ensureHarvestFeast(),o=e.sim.getHarvestFeastActivePerks(),l=new Set(p.claimedTiers),g=et[et.length-1]?.pointsRequired??3e3,S=Math.min(100,Math.round(p.points/Math.max(1,g)*100)),v=e.sim.getClaimableHarvestFeastCount(),R=v+o.endlessChestsAvailable,r=e.sim.ensureCountyFair(n),y=xs(e,n),L=`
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
          <span class="nb-tab-badge">${R>0?`${R} sẵn`:`${p.points}/${g}`}</span>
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
          <span class="nb-tab-badge">${y>0?`${y} sẵn`:`${r.dailyRibbons}/300`}</span>
        </button>
      </div>
    `,H=()=>{t.querySelectorAll("[data-feast-tab]").forEach(c=>{c.addEventListener("click",()=>{const f=c.dataset.feastTab==="fair"?"fair":"feast";e.activeFeastTab!==f&&(e.activeFeastTab=f,ps(e))})})};if(a==="fair"){t.innerHTML=`${L}${Ji(e,n)}`,t.dataset.activeFeastTab="fair",Ye(t,s,!!(i&&i!=="fair")),H(),to(t,e,()=>ps(e));return}const w=et.every(c=>l.has(c.tier)),h=et.find(c=>p.points<c.pointsRequired),T=h??et.find(c=>!l.has(c.tier)),E=`
      <section class="hs-feast-perks-card" aria-label="Đặc quyền Đại Tiệc Mùa Gặt">
        <div class="hs-feast-perks-head">
          <strong>⭐ 3 Đặc Quyền Mùa Tiệc</strong>
          <span class="hs-glance-chip" title="Mở tự động khi nhận thưởng các bậc 10, 20 và 30">🔓 Bậc 10 · 20 · 30</span>
        </div>
        <div class="hs-feast-perks-grid">
          ${o.perks.map(c=>`
              <div class="hs-feast-perk-pill ${c.active?"is-active":"is-locked"}" title="${d(c.descVi)}">
                <div class="hs-feast-perk-top">
                  <span class="hs-feast-perk-tier">${c.tierRequired===20?Z("molly_apple_bakery"):Yt(c.icon)} Bậc ${c.tierRequired}</span>
                  <span class="hs-feast-perk-state">${c.active?"✓ Đang bật":"🔒 Chưa mở"}</span>
                </div>
                <div class="hs-feast-perk-desc">${d(c.descVi)}</div>
              </div>
            `).join("")}
        </div>
      </section>
    `,b=Math.min(100,Math.round(o.endlessPoints/Math.max(1,o.endlessChestCost)*100)),k=o.endlessUnlocked&&(o.endlessChestsAvailable>0||!!e.sim.state.sandboxMode),_=o.endlessUnlocked?`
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
              <div class="quest-bar-fill" style="width:${b}%"></div>
            </div>
            <strong class="hs-feast-endless-pts">${o.endlessPoints.toLocaleString("vi-VN")} / ${o.endlessChestCost} 🍁</strong>
          </div>
        </section>
      `:"",A=et.map(c=>{const f=l.has(c.tier),M=p.points>=c.pointsRequired&&!f,B=xi(c),q=c.tier%5===0;return`
        <article class="feast-tier-card ${f?"is-claimed":M?"is-claimable":"is-locked"} ${q?"is-grand":""}">
          <div class="feast-tier-badge">
            <span class="feast-tier-num">#${c.tier}</span>
            <span class="feast-tier-pts">🍁 ${c.pointsRequired.toLocaleString("vi-VN")}</span>
          </div>
          <div class="feast-tier-main">
            <div class="feast-tier-title">
              <span>${Yt(c.icon)} ${d(c.titleVi)}</span>
              ${q?'<span class="feast-grand-pill">Mốc lớn</span>':""}
            </div>
            <div class="feast-tier-reward">${d(B)}</div>
          </div>
          <div class="feast-tier-cta">
            ${f?'<span class="feast-claimed-pill">✓</span>':M?`<button type="button" data-claim-feast-tier="${c.tier}" class="brass-btn gold-cta">🎁 Nhận</button>`:`<span class="feast-need-pill">Còn ${(c.pointsRequired-p.points).toLocaleString("vi-VN")} 🍁</span>`}
          </div>
        </article>
      `}).join("");t.innerHTML=`
      ${L}
      <div class="feast-hero-banner">
        <div class="feast-hero-top">
          <div>
            <div class="feast-hero-kicker">🍲 MÙA ${p.seasonCycle}</div>
            <div class="feast-hero-points">🍁 ${p.points.toLocaleString("vi-VN")} / ${g.toLocaleString("vi-VN")}</div>
            <div class="feast-hero-sub hs-glance-strip">
              ${w?'<span class="hs-glance-chip is-ok">🎉 30/30 Bậc</span>':h?`<span class="hs-glance-chip is-gold">🎯 #${h.tier} · 🍁 ${h.pointsRequired.toLocaleString("vi-VN")}</span>`:T?`<span class="hs-glance-chip is-ok">🎁 Sẵn nhận #${T.tier}</span>`:""}
            </div>
          </div>
          <div class="feast-hero-actions">
            ${v>0?`<button id="btnFeastClaimAll" type="button" class="brass-btn gold-cta">🎁 Nhận (${v})</button>`:""}
            ${w?`<button id="btnFeastNextSeason" type="button" class="brass-btn gold-cta">✨ Mùa ${p.seasonCycle+1}</button>`:""}
          </div>
        </div>
        <progress class="ts-build-progress feast-progress-bar" max="100" value="${S}" aria-label="Tiến độ Đại Tiệc Mùa Gặt"></progress>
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
      ${_}

      ${(()=>{const c=e.sim.getActiveSeasonalFestivalDef()??Ci.lunar_tet,f=Mi(e.sim.state),m=Ti(),M=f.lastLiXiClaimDayKey===m,B=e.sim.getActiveFestival()===c.festival,q=[["lunar_tet","🏮 Tết Việt"],["mid_autumn","🥮 Trung Thu"],["halloween","🎃 Halloween"],["christmas",`${Z("yule_blue_spruce_starlight")} Giáng Sinh`]].map(([V,u])=>{const D=c.festival===V;return`<button type="button" data-feast-switch-fest="${V}" class="brass-btn ${D?"gold-cta":""}" style="font-size:12px;padding:3px 8px;">${u}</button>`}).join(""),z=c.tasks.map(V=>{const u=f.claimedTaskIds.includes(V.id),D=e.sim.getSeasonalFestivalTaskProgress(V.id),C=!u&&(e.sim.state.sandboxMode||D>=V.target);return`
              <div class="quest-card-mini" style="margin-top:6px;" title="${d(V.descVi)}">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <div>
                    <div style="font-size:13px;font-weight:700;">${Yt(c.icon)} ${d(V.titleVi)}</div>
                    <div class="hs-glance-strip" style="margin-top:3px;">
                      <span class="hs-glance-chip ${D>=V.target?"is-ok":""}">${Math.min(D,V.target)}/${V.target}</span>
                      <span class="hs-glance-chip is-gold">🪙 +${V.rewardSickle}</span>
                      ${V.rewardStars?`<span class="hs-glance-chip is-gold">🌟 +${V.rewardStars}</span>`:""}
                    </div>
                  </div>
                  ${u?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':`<button type="button" data-claim-seasonal-task="${V.id}" ${C?"":"disabled"} class="brass-btn ${C?"gold-cta":""}" style="font-size:12px;padding:4px 10px;">🎁 Nhận</button>`}
                </div>
              </div>
            `}).join("");return`
          <section class="quest-card-mini" style="margin-bottom:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <div>
                <div style="font-size:13px;font-weight:700;">${d(c.kickerVi)}</div>
                <div style="font-size:12px;color:var(--ink-soft);">${d(c.buffSummaryVi)}</div>
              </div>
              ${c.hasDailyLiXi&&B?`<button id="btnClaimTetLiXi" type="button" ${M?"disabled":""} class="brass-btn ${M?"":"gold-cta"}" style="font-size:12px;padding:4px 10px;">${M?"✓ Đã nhận Lộc Xuân":"🏮 Nhận Lộc Xuân (+68 Sickle)"}</button>`:""}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:4px;">${q}</div>
            ${z}
          </section>
        `})()}

      <div class="feast-tier-list" role="list">
        ${A}
      </div>
    `,t.dataset.activeFeastTab="feast",Ye(t,s,!!(i&&i!=="feast")),H(),t.querySelector("#btnFeastClaimAll")?.addEventListener("click",()=>{const c=e.sim.claimAllHarvestFeastTiers();e.showToast(c.msg,c.ok?"🍁":"⏳"),e.refreshAll()}),t.querySelector("#btnFeastNextSeason")?.addEventListener("click",()=>{const c=e.sim.startNextHarvestFeastCycle();e.showToast(c.msg,c.ok?"✨":"🍁"),e.refreshAll()}),t.querySelector("#btnClaimEndlessFeastChest")?.addEventListener("click",()=>{const c=e.sim.claimEndlessHarvestFeastChest();c.ok||e.showToast(c.msg,"🍁"),e.refreshAll()}),t.querySelectorAll("[data-claim-feast-tier]").forEach(c=>{c.addEventListener("click",()=>{const f=Number(c.dataset.claimFeastTier);if(!Number.isFinite(f))return;const m=e.sim.claimHarvestFeastTier(f);e.showToast(m.msg,m.ok?"🎁":"🍁"),e.refreshAll()})}),t.querySelectorAll("[data-feast-switch-fest]").forEach(c=>{c.addEventListener("click",()=>{const f=c.dataset.feastSwitchFest;e.sim.state.settings.activeFestival=f,e.sim.saveToStorage(),e.refreshAll()})}),t.querySelectorAll("[data-claim-seasonal-task]").forEach(c=>{c.addEventListener("click",()=>{const f=c.dataset.claimSeasonalTask??"";if(!f)return;const m=e.sim.claimSeasonalFestivalTask(f);e.showToast(m.msg,m.ok?"🏮":"⏳"),e.refreshAll()})}),t.querySelector("#btnClaimTetLiXi")?.addEventListener("click",()=>{const c=e.sim.claimDailyTetLiXi();e.showToast(c.msg,c.ok?"🏮":"⏳"),e.refreshAll()})}function pl(e){const t=e.root.querySelector("#financeDialogContent"),i=e.sim.state.finance,s=i.gateRevenue+i.ticketRevenue+i.shopRevenue+i.harvestRevenue,n=i.staffWagesPaid+i.constructionSpent,a=s-n,p=e.sim.getHourlyStaffWage();t.innerHTML=`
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
            <div style="display:flex;justify-content:space-between;"><span>🧦 Phụ tá (${p}/ca)</span><strong>-${i.staffWagesPaid.toLocaleString("vi-VN")} Sickle</strong></div>
            <hr style="border:none;border-top:1px solid rgba(138,90,43,0.22);margin:2px 0;" />
            <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:700;color:${a>=0?"#15803d":"#b45309"};">
              <span>Ròng</span><strong>${a>=0?"+":""}${a.toLocaleString("vi-VN")} Sickle</strong>
            </div>
          </div>
        </div>
      </div>
      <div id="hpvnExchange"></div>
    `,Da(t.querySelector("#hpvnExchange"),e)}function Ta(e){const t=$t();return Ra().then(i=>{const s=e.root.querySelector("#albumDialog");i!==t&&s?.open&&e.activeAlbumTab==="cup"&&Ee(e);const n=e.root.querySelector("#houseCupIntroDialog");return i!==t&&n?.open&&Aa(e),i})}const ka={match3:{nameVi:"Bùa Gặt",spriteIcon:"/game/trang-trai-hang-soc/sprites/m3_farm_pinwheel.webp"},caro:{nameVi:"Dò Mìn",spriteIcon:"/game/trang-trai-hang-soc/paintings/mines_flag.webp?v=flag1"},sudoku:{nameVi:"Số Học",spriteIcon:"/game/trang-trai-hang-soc/sprites/m3_piece_scroll.webp"},chess:{nameVi:"Bắn Cá",spriteIcon:"/game/trang-trai-hang-soc/paintings/plimpy_icon.webp?v=sea2"},blocks:{nameVi:"Sinh Vật",spriteIcon:"/game/trang-trai-hang-soc/sprites/beast_niffler.webp"},jigsaw:{nameVi:"Tranh Ghép",spriteIcon:"/game/trang-trai-hang-soc/sprites/ui_icon_jigsaw.webp"},block_blast:{nameVi:"Khảm Ngọc",spriteIcon:"/game/trang-trai-hang-soc/sprites/res_brick.webp"},pvz:{nameVi:"Vườn Thủ",spriteIcon:"/game/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp"},bubble_shooter:{nameVi:"Bắn Bóng",spriteIcon:"/game/trang-trai-hang-soc/paintings/bubble-shooter/orb_rainbow.webp"},farm:{nameVi:"Nông Trại",spriteIcon:"/game/trang-trai-hang-soc/sprites/ui_icon_crop_ottery_wheat.webp"},derby:{nameVi:"Nông Trại",spriteIcon:"/game/trang-trai-hang-soc/sprites/ui_icon_crop_ottery_wheat.webp"}};function gs(e,t){if(t==="match3")e.openMatch3Dialog();else if(t==="farm"){const i=e.sim.getFarmScoreSummary();e.showToast(`🌾 Nông Trại · Mốc #${i.currentMilestone} (${i.milestoneXp}/${i.milestoneXpRequired} XP) · Mốc tuần ${i.weeklyMilestonesCleared}/${i.minMilestonesForHouseCup}!`,"🌾")}else if(t==="derby"){e.activeQuestTab="derby",fe(e);const i=e.root.querySelector("#questDialog");i&&!i.open&&i.showModal()}else e.openPuzzleArcadeDialog(t)}function To(e,t,i,s=!1){const n=vs();if(n.length===0)return"";const a=Ga(),p=n.map(o=>{const l=ka[o.id],g=o.id==="derby",S=o.id==="farm",v=g?za:a,R=g?"việc tuần":S?"mốc tuần":"màn tuần",r=g?"việc":S?"mốc":"màn",y=o.byHouse[e],L=Math.max(0,Math.floor(i?.[o.id]??0)),H=!t&&o.leaderHouse!==null&&y?.rank===1&&y.rawPoints>0,w=o.leaderHouse?`<span class="hs-cup-disc-lead" data-house="${o.leaderHouse}">
            <img class="hs-cup-disc-crest" src="/game/trang-trai-hang-soc/sprites/crest-${o.leaderHouse.toLowerCase()}.webp" alt="" width="16" height="16">
            <span>${o.leaderHouse}</span>
            <strong>${o.leaderRawPoints.toLocaleString("vi-VN")}</strong>
          </span>`:'<span class="hs-cup-disc-lead is-empty">Chưa có đội dẫn đầu</span>';let h="Chưa phân Nhà";return!t&&y&&(y.rawPoints<=0?L>0&&L<v?h=s?`Bạn: ${L}/${v} ${R} · +0 đ`:`Bạn: ${L}/${v} ${R} · +0 Cúp`:L>=v?h=`Nhà bạn: 0 đ · Bạn ${L} ${R}`:h=s?"Nhà bạn: 0 đ":"Nhà bạn: 0 đ (+0 Cúp)":y.rank===1?s?h=L>0&&L<v?`Hạng 1 · ${y.rawPoints.toLocaleString("vi-VN")} đ · Bạn ${L}/${v} ${r}`:`Hạng 1 · ${y.rawPoints.toLocaleString("vi-VN")} đ`:h=L>0&&L<v?`Hạng 1 · +${y.cupPoints} đ · Bạn ${L}/${v} ${r}`:`Hạng 1 · +${y.cupPoints} đ Cúp`:h=s?`Hạng ${y.rank} (${y.rawPoints.toLocaleString("vi-VN")} đ) · Kém ${y.gapToFirst.toLocaleString("vi-VN")}`:`Hạng ${y.rank} (+${y.cupPoints} đ) · Kém ${y.gapToFirst.toLocaleString("vi-VN")}`),`
        <button type="button" class="hs-cup-disc-card${H?" is-leading":""}" data-cup-play="${o.id}">
          <span class="hs-cup-disc-head">
            <img class="hs-cup-disc-ico" src="${l.spriteIcon}" alt="" width="22" height="22">
            <strong class="hs-cup-disc-name">${l.nameVi}</strong>
            <span class="hs-cup-disc-cta">Đua</span>
          </span>
          ${w}
          <span class="hs-cup-disc-me">${h}</span>
        </button>`}).join("");return`
    <div class="hs-cup-disciplines">
      <div class="hs-cup-disc-title-row hs-glance-strip">
        <span class="hs-cup-kicker">⚔️ ${n.length} môn Cúp Nhà</span>
        <span class="hs-glance-chip" title="Chạm vào từng môn để vào thi đấu ghi điểm cho Nhà">👆 Chạm để đua</span>
      </div>
      <div class="hs-cup-disc-grid">${p}</div>
    </div>`}function Ca(e,t,i){typeof e.querySelectorAll=="function"&&e.querySelectorAll("[data-cup-play]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.cupPlay;!n||!(n in ka)||(i.root.querySelector(t)?.close(),gs(i,n))})})}function ko(e,t,i){const[s,n]=aa(t?null:e),a=s.isPlayerAlliance?s:n.isPlayerAlliance?n:null,p=Va(),o=p?.windowWeeks??3,l=Es(p?.multiplierCap??2.5),g=(R,r)=>{const[y,L]=R.houses,H=R.balanceMultiplier>1.005,w=H?Es(R.balanceMultiplier):"",h=H?`<span class="hs-cup-ally-mult" title="Hệ số cân bằng quân số khóa đầu tuần (TB ${o} tuần, tối đa ${l}×)">×${w} cân quân số</span>`:"",T=i&&H&&R.rawPoints>0?` · Gốc ${R.rawPoints.toLocaleString("vi-VN")} đ`:"";return`
      <div class="hs-cup-ally-side${R.isPlayerAlliance?" is-mine":""}" data-slot="${r}">
        <div class="hs-cup-ally-head">
          <span class="hs-cup-ally-crests">
            <img src="/game/trang-trai-hang-soc/sprites/crest-${y.toLowerCase()}.webp" alt="${y}" width="22" height="22">
            <img src="/game/trang-trai-hang-soc/sprites/crest-${L.toLowerCase()}.webp" alt="${L}" width="22" height="22">
          </span>
          <strong class="hs-cup-ally-pts">${i?`${R.points.toLocaleString("vi-VN")} đ`:"…"}</strong>
        </div>
        <div class="hs-cup-ally-name">${d(R.nameVi)}${R.isPlayerAlliance?'<span class="hs-cup-ally-badge">Liên minh bạn</span>':""}${h}</div>
        <div class="hs-cup-ally-houses">${y} + ${L}${T}</div>
      </div>`},S=Math.max(12,Math.min(88,s.sharePercent)),v=a?.allyHouse?`<div class="hs-cup-ally-foot hs-glance-strip"><span class="hs-glance-chip is-ok">🤝 Đồng minh tuần này: Nhà ${a.allyHouse}</span></div>`:"";return`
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
        <i class="is-a" style="width:${S}%"></i>
        <i class="is-b" style="width:${100-S}%"></i>
      </div>
      ${v}
    </div>`}function Ma(e,t,i){const s={},n=Oa();if(e){const a=["match3","caro","sudoku","chess","blocks","jigsaw","block_blast","pvz","bubble_shooter","farm"];for(const p of a){const o=e[p]?.weekly;o&&o.weekKey===n&&o.stagesCleared>0&&(s[p]=Math.floor(o.stagesCleared))}}return i&&i.weeklyWeekKey===n&&i.weeklyMilestonesCleared>0&&(s.farm=Math.max(s.farm??0,Math.floor(i.weeklyMilestonesCleared))),t&&t.weekKey===n&&t.tasksCompleted>0&&(s.derby=Math.floor(t.tasksCompleted)),s}function La(e,t,i,s){const n=vs(),a=t?.mode==="f2",p=a||t?.mode==="medals"||n.length>0,o=p?Fa():null,l=["Gryffindor","Slytherin","Ravenclaw","Hufflepuff"].map(b=>({house:b,pts:Na(b),firsts:o?.[b]??0})).sort((b,k)=>k.pts-b.pts||k.firsts-b.firsts),g=Math.max(1,l[0].pts),S=t?.house===null,v=b=>`${b.toLocaleString("vi-VN")} đ`,R=l.map(b=>{const k=!S&&b.house===e,_=p&&b.firsts>0?`<span class="hs-cup-medals">${b.firsts} nhất môn</span>`:"",A=`${b.house}${k?'<span class="hs-cup-you">Nhà bạn</span>':""}${_}`,c=`<img class="hs-cup-crest" src="/game/trang-trai-hang-soc/sprites/crest-${b.house.toLowerCase()}.webp" alt="" width="32" height="32">`,f=Math.round(b.pts/g*100);return`
        <li class="hs-cup-row" data-house="${b.house}" data-mine="${k}">
          ${c}
          <span class="hs-cup-name">${A}</span>
          <span class="hs-cup-pts">${t?v(b.pts):"…"}</span>
          <span class="hs-cup-bar"><i style="width:${f}%"></i></span>
        </li>`}).join(""),r=t?.perTier??300,y=Math.min(r,t?.memberBank??0),L=ko(e,S,t),[H,w]=aa(S?null:e),h=H.isPlayerAlliance?H:w.isPlayerAlliance?w:null,T=_a({cup:t,leadingAlliance:H,playerAlliance:h,noHouse:S,localPlays:i}),E=p?To(e,S,s,a):"";return{alliancesHtml:L,prizeBannerHtml:T,listHtml:R,disciplinesHtml:E,isMedalMode:p,noHouse:S,perTier:r,bank:y}}function Co(e){e.hasShownHouseCupIntro=!0,e.closeHudPopovers(),Aa(e);const t=e.root.querySelector("#houseCupIntroDialog");t&&!t.open&&t.showModal()}function Aa(e){const t=e.root.querySelector("#houseCupIntroDialogContent");if(!t)return;const i=e.sim.getPlayerHouse(),s=$t();Ta(e).catch(()=>{});const{alliancesHtml:n,prizeBannerHtml:a,listHtml:p,disciplinesHtml:o,isMedalMode:l,noHouse:g,perTier:S,bank:v}=La(i,s,e.sim.state.minigamePlays,Ma(e.sim.state.minigameLeaderboard?.records,e.sim.state.weeklyDerby,e.sim.state.farmScore)),R=s?.memberTier??1,r=s?.memberDailyCap??0,y=s?.memberTodayPoints??0,L=vs(),H=L.some(E=>E.id==="farm"||E.id==="derby"),w=g?"/game/trang-trai-hang-soc/sprites/ui_trophy_cup.webp":`/game/trang-trai-hang-soc/sprites/crest-${i.toLowerCase()}.webp`,h=l&&(s?.unlimited||r===0)?`Hôm nay: ${y.toLocaleString("vi-VN")} đ`:`Hôm nay: ${y.toLocaleString("vi-VN")}${r>0?`/${r.toLocaleString("vi-VN")}`:""} đ`,T=g?"Chưa phân Nhà":s?`${h} · Cúp Đợt ${R}: ${v.toLocaleString("vi-VN")}/${S.toLocaleString("vi-VN")} đ`:"Đang tải…";t.innerHTML=`
    <div class="hs-cup hs-cup-intro">
      <div class="hs-cup-intro-hero" data-house="${g?"":d(i)}">
        <img class="hs-cup-intro-crest" src="${w}" alt="" width="40" height="40" />
        <div class="hs-cup-intro-copy">
          <span class="hs-cup-kicker">${s?.weekKey?`Mùa giải Tuần ${d(s.weekKey)}`:"Cúp 4 Nhà"}</span>
          <strong class="hs-cup-intro-title">${g?"Chưa phân Nhà trên HPVN":`Nhà ${d(i)}`}</strong>
          <span class="hs-cup-intro-sub">${T}</span>
        </div>
      </div>

      ${n}
      ${a}
      <ol class="hs-cup-list hs-cup-intro-standings">${p}</ol>
      ${o}

      <div class="hs-dlg-actions">
        <button id="btnCupIntroPlay" type="button" class="brass-btn">Thi đấu ngay</button>
        ${H?"":'<button type="button" data-cup-play="derby" class="brass-btn">🏆 Derby</button>'}
        <button id="btnCupIntroClose" type="button" class="brass-btn gold-cta">Vào trang trại</button>
      </div>
    </div>
  `,t.querySelector("#btnCupIntroClose")?.addEventListener("click",()=>{e.root.querySelector("#houseCupIntroDialog")?.close()}),t.querySelector("#btnCupIntroPlay")?.addEventListener("click",()=>{e.root.querySelector("#houseCupIntroDialog")?.close();const E=e.sim.getLastPlayedMinigame();if(l){const b=new Set(L.map(k=>k.id));if(E!=="seedquiz"&&b.has(E)){gs(e,E);return}if(!g&&L.length>0){const k=L.filter(_=>(_.byHouse[i]?.rank??4)>1).sort((_,A)=>(_.byHouse[i]?.gapToFirst??0)-(A.byHouse[i]?.gapToFirst??0));if(k.length>0){gs(e,k[0].id);return}}}E==="caro"||E==="sudoku"||E==="chess"||E==="blocks"||E==="jigsaw"||E==="block_blast"||E==="pvz"||E==="bubble_shooter"?e.openPuzzleArcadeDialog(E):e.openMatch3Dialog()}),Ca(t,"#houseCupIntroDialog",e)}function Ee(e){const t=e.root.querySelector("#albumDialogContent"),i=t.dataset.activeAlbumTabSig??"",s=`${e.activeAlbumTab}:${e.activeProfileSubTab}`,n=dt(t),a=e.sim.homeStateWhileVisiting??e.sim.state;e.sim.checkAndToastAchievements();const p=Ds(a),o=Tn(a),l=Gt.filter(T=>{const E=p.achievements[T.id];return!!(E?.unlockedAt&&!E?.claimedAt)}).length,g=e.sim.getUnlockedLoginDayMax(a),S=zt.filter(T=>T.day<=g&&!p.claimedLoginDays.includes(T.day)).length,v=e.sim.evaluateCollectionAlmanac(),R=e.sim.getDecoCollectionBookSets(),r=R.filter(T=>T.canClaim).length,y=v.claimableCount+r,L=l+S+y,H=(T,E,b=0)=>`<button type="button" role="tab" data-atab="${T}" aria-selected="${e.activeAlbumTab===T}" class="hs-tab">${E}${b>0?`<span class="hs-tab-badge">${b}</span>`:""}</button>`,w=`
      <div class="hs-tabs" role="tablist" aria-label="Hồ Sơ, Cúp &amp; Xếp Hạng">
        ${H("profile","Hồ sơ",L)}${H("cup","Cúp Nhà")}${H("leaderboard","Xếp hạng")}
      </div>
    `;let h="";if(e.activeAlbumTab==="cup"){const T=e.sim.getPlayerHouse(),E=$t();Ta(e).catch(()=>{});const{alliancesHtml:b,prizeBannerHtml:k,listHtml:_,disciplinesHtml:A,noHouse:c,perTier:f,bank:m}=La(T,E,a.minigamePlays,Ma(a.minigameLeaderboard?.records,a.weeklyDerby,a.farmScore)),M=z=>`${z.toLocaleString("vi-VN")} đ`,B=(z,V,u,D,C="",P=!1)=>`
        <li class="hs-cup-row"${C?` data-house="${C}" data-mine="${P}"`:""}>
          <span></span>
          <span class="hs-cup-name">${V}</span>
          <span class="hs-cup-pts">${u}</span>
          ${D===null?"":`<span class="hs-cup-bar"><i style="width:${D}%"></i></span>`}
        </li>`,q=E?c?B("","Chưa phân Nhà trên HPVN","0 đ",null):B("","Hôm nay",M(E.memberTodayPoints),null)+B("",`Đợt ${E.memberTier}`,`${m} / ${M(f)}`,Math.round(m/f*100)):"";h=`
        <div class="hs-cup">
          <div class="hs-cup-kicker hs-cup-kicker-row hs-glance-strip">
            <span class="hs-glance-chip">📅 ${E?.weekKey?`Tuần ${d(E.weekKey)}`:"Đang tải…"}</span>
            ${!c&&E?`<span class="hs-glance-chip is-gold">🔥 ${M(E.memberTodayPoints)} hôm nay</span>`:""}
            ${!c&&E?`<span class="hs-glance-chip">🏆 Đợt ${E.memberTier}: ${m}/${f}</span>`:""}
            <button type="button" id="btnOpenLeaderboardFromCup" class="brass-btn hs-cup-info-btn" title="Mở Bảng Xếp Hạng chi tiết từng môn">🏆 BXH từng môn</button>
          </div>
          ${b}
          ${k}
          <ol class="hs-cup-list">${_}</ol>
          ${A}
          ${q?`<ul class="hs-cup-me">${q}</ul>`:""}
        </div>
      `}else if(e.activeAlbumTab==="leaderboard")h='<div id="leaderboardTabMount"></div>';else{const T=e.sim.getPlayerHouse(),b=$t()?.house===null,k=b?"/game/trang-trai-hang-soc/sprites/ui_trophy_cup.webp":`/game/trang-trai-hang-soc/sprites/crest-${T.toLowerCase()}.webp`,_=b?"Chưa phân Nhà":T,A=(M,B,q=0)=>`<button type="button" role="tab" data-psub="${M}" aria-selected="${e.activeProfileSubTab===M}" class="lb-scope-pill ${e.activeProfileSubTab===M?"active":""}">${B}${q>0?`<span class="hs-tab-badge">${q}</span>`:""}</button>`;let c="";if(e.activeProfileSubTab==="achievements"){const M=Date.now(),B={farm:tt(a,"farm",M),building:tt(a,"building",M),puzzle:tt(a,"puzzle",M),language:tt(a,"language",M),social:tt(a,"social",M),collection:tt(a,"collection",M)},q=[["all","Tất cả"],["farm","Mùa vụ"],["building","Kiến trúc"],["puzzle","Khảo thí"],["language","Đa ngữ"],["social","Xã hội"],["collection","Sưu tầm"]],z=e.activeAchievementFilterCat??"all",V=Gt.filter(u=>z==="all"||u.category===z).slice().sort((u,D)=>{const C=P=>p.achievements[P]?.unlockedAt&&!p.achievements[P]?.claimedAt?1:0;return C(D.id)-C(u.id)});c=`
          <div class="quest-card-mini">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
              <h3 class="hs-section-title" style="margin:0;">52 Thành tựu</h3>
              <span style="font-size:12px;font-weight:700;color:var(--ink-gold);">${o.unlocked}/${o.total} (${o.completionPct}%)</span>
              ${l>0?`<button id="btnClaimAllAchievements" type="button" class="brass-btn gold-cta" style="min-height:40px;padding:0 12px;font-size:12px;">Nhận tất cả (${l})</button>`:""}
            </div>
            <progress max="${o.total}" value="${o.unlocked}" style="width:100%;margin-bottom:8px;"></progress>
            <div class="lb-scope-pills" role="group" aria-label="Lọc thành tựu theo nhóm">
              ${q.map(([u,D])=>`<button type="button" data-ach-cat="${u}" aria-pressed="${z===u}" class="lb-scope-pill ${z===u?"active":""}">${D}</button>`).join("")}
            </div>
          </div>
          <div class="aaa-codex-scroll">
            ${V.map(u=>{const D=p.achievements[u.id],C=!!D?.unlockedAt,P=!!D?.claimedAt,$=Math.min(u.target,Math.max(0,B[u.category]??0)),F=$.toLocaleString("vi-VN"),O=u.target.toLocaleString("vi-VN");return`
                <div class="aaa-ach-card" data-ach-card="${u.id}" data-unlocked="${C}">
                  <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                    <div style="min-width:0;flex:1;">
                      <div class="hs-card-title">${u.titleVi}</div>
                      <div style="font-size:12px;color:var(--ink-soft);">${u.descVi} · <strong>+${u.rewardSickle} Sickle, +${u.rewardStars} 🌟</strong></div>
                      ${C?"":`<progress max="${u.target}" value="${$}" style="width:100%;max-width:220px;height:6px;margin-top:4px;"></progress>`}
                    </div>
                  </div>
                  <div data-ach-cta style="flex-shrink:0;text-align:right;">
                    ${P?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':C?`<button type="button" data-claim-ach="${u.id}" class="brass-btn gold-cta" style="min-height:40px;padding:0 12px;font-size:12px;">Nhận</button>`:`<span style="font-size:11px;font-weight:700;color:var(--ink-soft);">${F}/${O}</span>`}
                  </div>
                </div>
              `}).join("")}
          </div>
        `}else if(e.activeProfileSubTab==="friendship"){const M=e.sim.getRealTimePeriod(),B=Ss();c=`
          <div class="quest-card-mini">
            <h3 class="hs-section-title">Phim cốt truyện</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;">
              ${kn.map(q=>{const z=a.level>=q.unlockLevel||e.sim.isHeadmasterPreview;return`
                  <div class="aaa-slot-card">
                    <div style="font-size:13px;font-weight:700;">${q.titleVi}</div>
                    <div style="font-size:11px;color:var(--ink-soft);">Cấp ${q.unlockLevel}</div>
                    <button type="button" data-play-cutscene="${q.id}" ${z?"":"disabled"} class="brass-btn ${z?"gold-cta":""}" style="min-height:40px;font-size:12px;padding:0 10px;">
                      ${z?"Xem":`Cấp ${q.unlockLevel}`}
                    </button>
                  </div>
                `}).join("")}
            </div>
          </div>
          <div class="aaa-codex-scroll">
            ${ua.map(q=>{const z=Cn(q.id,M),V=p.npcFriendship[q.id]??{villagerId:q.id,level:1,xp:0},u=V.level*60,D=V.lastTalkedDayKey===B,C=V.lastGiftedDayKey===B,P=Li[q.id],$=!!V.claimedMilestones?.includes(5),F=!$&&(V.level>=5||a.sandboxMode);return`
                <div class="aaa-slot-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <div>
                      <strong class="hs-card-title">${q.nameVi}</strong>
                      <span style="font-size:12px;color:var(--ink-soft);"> · ${q.titleVi}</span>
                    </div>
                    <span style="font-size:12px;font-weight:700;color:var(--berry);">Cấp ${V.level}/10 (${V.xp}/${u})</span>
                  </div>
                  <div style="font-size:12px;color:var(--ink-soft);">${z.activityVi}</div>
                  <div style="display:flex;flex-wrap:wrap;gap:6px;">
                    <button type="button" data-npc-talk="${q.id}" data-choice="0" ${D?"disabled":""} class="brass-btn" style="min-height:40px;font-size:12px;padding:0 10px;">
                      ${D?"✓ Đã trò chuyện":"Trò chuyện (+35 XP)"}
                    </button>
                    ${D?"":`<button type="button" data-npc-talk="${q.id}" data-choice="1" class="brass-btn" style="min-height:40px;font-size:12px;padding:0 10px;">Gợi chuyện (+25 XP)</button>`}
                    ${$?`<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);align-self:center;">✓ ${d(P.keepsakeNameVi)}</span>`:`<button type="button" data-npc-keepsake="${q.id}" ${F?"":"disabled"} class="brass-btn ${F?"gold-cta":""}" style="min-height:40px;font-size:12px;padding:0 10px;" title="${d(P.keepsakeBonusVi)}">🎁 Kỷ vật Lv.5</button>`}
                  </div>
                  <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;">
                    ${C&&!a.sandboxMode?'<span style="font-size:11px;font-weight:700;color:var(--farm-green-text);">✓ Hôm nay đã tặng quà thân thiết</span>':P.favoriteGifts.map(O=>{const G=le(O),U=e.sim.getFarmItemCount(O),x=a.sandboxMode||U>=1;return`<button type="button" data-npc-gift="${q.id}" data-gift-item="${O}" ${x?"":"disabled"} class="brass-btn ${x?"gold-cta":""}" style="min-height:34px;font-size:11px;padding:2px 8px;">💝 Tặng ${d(G.name)} (${a.sandboxMode?"∞":U})</button>`}).join("")}
                  </div>
                </div>
              `}).join("")}
          </div>
        `}else if(e.activeProfileSubTab==="almanac"){const M=v,B=M.chapters.map(u=>{const D=Math.min(100,Math.round(u.discoveredCount/Math.max(1,u.totalCount)*100)),C=u.sampleEntries.map(P=>`<span class="owl-rew-pill ${P.unlocked?"xp":""}" style="opacity:${P.unlocked?"1":"0.45"};font-size:11px;">${P.icon} ${d(P.nameVi)}</span>`).join("");return`
              <div class="quest-card-mini" style="margin-bottom:8px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <div>
                    <div style="font-size:13px;font-weight:700;">${u.icon} ${d(u.titleVi)}</div>
                    <div style="font-size:12px;color:var(--ink-soft);">${d(u.subtitleVi)} · ${d(u.rewardLabelVi)}</div>
                  </div>
                  ${u.claimed?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':`<button type="button" data-claim-almanac="${u.id}" ${u.canClaim?"":"disabled"} class="brass-btn ${u.canClaim?"gold-cta":""}" style="font-size:12px;padding:4px 10px;">🎁 Nhận chương</button>`}
                </div>
                <div class="quest-bar" style="margin:6px 0;"><div class="quest-bar-fill" style="width:${D}%"></div></div>
                <div style="display:flex;flex-wrap:wrap;gap:4px;">${C}</div>
              </div>
            `}).join(""),q=`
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
        `,V=`
          <section class="hs-deco-book-section" aria-label="Sổ Bộ Sưu Tập Trang Trí">
            <div class="hs-deco-book-head">
              <h3 class="hs-section-title" style="margin:0;">🏆 Bộ Sưu Tập Trang Trí (${R.filter(u=>u.claimed).length}/${R.length})</h3>
              <span class="hs-glance-chip" title="Sở hữu đủ mốc trang trí của từng bộ để mở thưởng">🎁 Đủ mốc → Nhận thưởng</span>
            </div>
            <div class="hs-deco-book-grid">
              ${R.map(u=>{const D=Math.min(100,Math.round(u.owned/Math.max(1,u.milestoneTarget)*100));return`
                    <article class="hs-deco-book-card ${u.claimed?"is-claimed":u.canClaim?"is-ready":""}">
                      <div class="hs-deco-book-top">
                        <strong class="hs-deco-book-name">${u.emoji} ${d(u.titleVi)}</strong>
                        <span class="hs-deco-book-count">${u.owned}/${u.total}</span>
                      </div>
                      <div class="quest-bar" style="height:6px;margin:4px 0;">
                        <div class="quest-bar-fill" style="width:${D}%"></div>
                      </div>
                      <div class="hs-deco-book-foot">
                        <span class="hs-deco-book-rew">${d(u.rewardLabelVi)}</span>
                        ${u.claimed?'<span class="hs-deco-status is-claimed">✓ Đã nhận</span>':u.canClaim?`<button type="button" class="brass-btn gold-cta hs-deco-claim-btn" data-claim-deco-set="${d(u.id)}">🎁 Nhận Thưởng Bộ</button>`:`<span class="hs-deco-status is-locked">${u.owned}/${u.milestoneTarget} món</span>`}
                      </div>
                    </article>
                  `}).join("")}
            </div>
          </section>
        `;c=q+B+V}else c=`
          <div class="quest-card-mini">
            <h3 class="hs-section-title">Điểm danh 7 ngày</h3>
            <div class="aaa-slot-grid">
              ${zt.map(M=>{const B=p.claimedLoginDays.includes(M.day),q=!B&&M.day<=g;return`
                  <div class="aaa-slot-card">
                    <div style="font-size:13px;font-weight:700;">${M.titleVi}</div>
                    <div style="font-size:12px;color:var(--ink-soft);">
                      +${M.galleons} Sickle · +${M.magicStars} 🌟${M.phoenixTalismans>0?` · +${M.phoenixTalismans} Bùa`:""}
                    </div>
                    ${B?'<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>':`<button type="button" data-claim-login="${M.day}" ${q?"":"disabled"} class="brass-btn ${q?"gold-cta":""}" style="min-height:40px;font-size:12px;padding:0 10px;">
                            ${q?"Nhận":"Chờ mở"}
                          </button>`}
                  </div>
                `}).join("")}
            </div>
          </div>
        `;const f=a.settings.strollRobeId??"burrow_classic",m=Ai.map(M=>{const B=Ei[M],q=M===f;return`
          <button
            type="button"
            class="hs-robe-pill ${q?"is-active":""}"
            data-stroll-robe="${M}"
            aria-pressed="${q}"
          >
            <span class="hs-robe-swatch" style="background:${B.scarfPrimary};border-color:${B.scarfAccent};" aria-hidden="true"></span>
            <span>${d(B.labelVi)}</span>
          </button>
        `}).join("");h=`
        <div class="hs-profile-card" data-house="${d(T)}">
          <img class="hs-profile-crest" src="${k}" alt="" width="36" height="36" />
          <div class="hs-profile-info">
            <div class="hs-profile-head">
              <strong class="hs-profile-name">${d(a.parkName)}</strong>
              <span class="hs-profile-house">${d(_)}</span>
            </div>
            <div class="hs-profile-meta hs-glance-strip">
              <span class="hs-glance-chip">⭐ Lv.${a.level}</span>
              <span class="hs-glance-chip">${d(hs(a.level))}</span>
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
          ${A("login7","Điểm danh",S)}${A("achievements","Thành tựu",l)}${A("friendship","Dân làng")}${A("almanac","Bách khoa",y)}
        </div>
        ${c}
      `}if(t.innerHTML=w+h,t.dataset.activeAlbumTabSig=s,Ye(t,n,!!(i&&i!==s)),e.activeAlbumTab==="leaderboard"){const T=t.querySelector("#leaderboardTabMount");e.leaderboardModal?e.leaderboardModal.render(T):(T&&(T.innerHTML='<p class="hs-lb-note">Đang tải…</p>'),e.getLeaderboardModal().then(E=>{E.configure(e.sim.getLastPlayedMinigame()),e.activeAlbumTab==="leaderboard"&&(E.render(),E.syncCloud())},()=>{}))}t.querySelector("#btnOpenLeaderboardFromCup")?.addEventListener("click",()=>{e.openLeaderboardDialog()}),t.querySelector("#btnOpenCupIntroFromTab")?.addEventListener("click",()=>{e.root.querySelector("#albumDialog")?.close(),Co(e)}),Ca(t,"#albumDialog",e),t.querySelectorAll("[data-atab]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.atab;e.activeAlbumTab=E,Ee(e),E==="leaderboard"&&e.leaderboardModal&&e.leaderboardModal.syncCloud()})}),t.querySelectorAll("[data-psub]").forEach(T=>{T.addEventListener("click",()=>{e.activeProfileSubTab=T.dataset.psub,Ee(e)})}),t.querySelectorAll("[data-stroll-robe]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.strollRobe,b=e.sim.setStrollRobe(E);e.showToast(b.msg,"✨"),t.querySelectorAll("[data-stroll-robe]").forEach(k=>{const _=k.dataset.strollRobe===b.robe.id;k.classList.toggle("is-active",_),k.setAttribute("aria-pressed",String(_))})})}),t.querySelector("#btnClaimAllAchievements")?.addEventListener("click",()=>{const T=e.sim.claimAllAchievements();e.showToast(T.msg,T.ok?"🎖️":"⚠️"),Ee(e)}),t.querySelectorAll("[data-ach-cat]").forEach(T=>{T.addEventListener("click",()=>{e.activeAchievementFilterCat=T.dataset.achCat||"all",Ee(e)})}),t.querySelectorAll("[data-claim-ach]").forEach(T=>{T.addEventListener("click",()=>{const E=String(T.dataset.claimAch),b=e.sim.claimAchievement(E);if(e.showToast(b.msg,b.ok?"🎖️":"⚠️"),!b.ok)return;const k=t.querySelector(`[data-ach-card="${E}"]`),_=k?.querySelector("[data-ach-cta]");if(k&&_){_.innerHTML='<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>',k.classList.remove("is-patched-pop"),k.offsetWidth,k.classList.add("is-patched-pop");const A=e.sim.homeStateWhileVisiting??e.sim.state,c=Ds(A),f=Gt.filter(V=>{const u=c.achievements[V.id];return!!(u?.unlockedAt&&!u?.claimedAt)}).length,m=t.querySelector("#btnClaimAllAchievements");m&&(f>0?m.textContent=`Nhận tất cả (${f})`:m.remove());const M=t.querySelector('[data-psub="achievements"] .hs-tab-badge');M&&(f>0?M.textContent=String(f):M.remove());const B=e.sim.getUnlockedLoginDayMax(A),q=zt.filter(V=>V.day<=B&&!c.claimedLoginDays.includes(V.day)).length,z=t.querySelector('[data-atab="profile"] .hs-tab-badge');z&&(f+q>0?z.textContent=String(f+q):z.remove()),e.refreshHeader();return}Ee(e)})}),t.querySelectorAll("[data-play-cutscene]").forEach(T=>{T.addEventListener("click",()=>{e.playStoryCutscene(String(T.dataset.playCutscene))})}),t.querySelectorAll("[data-npc-talk]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.npcTalk,b=Number(T.dataset.choice)===1?1:0,k=e.sim.talkWithVillagerChoice(E,b);e.showToast(k.msg,k.ok?"💝":"☕"),Ee(e)})}),t.querySelectorAll("[data-npc-gift]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.npcGift,b=T.dataset.giftItem,k=e.sim.giftItemToVillager(E,b);e.showToast(k.msg,k.ok?"💝":"🧺"),Ee(e),e.refreshHeader()})}),t.querySelectorAll("[data-npc-keepsake]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.npcKeepsake,b=e.sim.claimVillagerKeepsake(E);e.showToast(b.msg,b.ok?"🎁":"🔒"),Ee(e),e.refreshHeader()})}),t.querySelectorAll("[data-claim-almanac]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.claimAlmanac,b=e.sim.claimAlmanacChapterReward(E);e.showToast(b.msg,b.ok?"📚":"🔒"),Ee(e),e.refreshHeader()})}),t.querySelectorAll("[data-claim-deco-set]").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.claimDecoSet;if(!E)return;const b=e.sim.claimDecoCollectionSetReward(E);b.ok||e.showToast(b.msg,"🔒"),Ee(e),e.refreshHeader()})}),t.querySelectorAll("[data-claim-login]").forEach(T=>{T.addEventListener("click",()=>{const E=e.sim.claimLoginDayReward(Number(T.dataset.claimLogin));e.showToast(E.msg,E.ok?"📅":"🔒"),Ee(e)})})}function fe(e){qi("quest");const t=e.root.querySelector("#questDialogContent");if(!t)return;const i=e.sim.ensureFarmBarn(),s=e.sim.getActiveStoryQuest(),n=e.sim.getStoryAutoActionPreview(),a=e.sim.getGardenQuestSummary(),p=e.sim.getReadyOwlOrdersCount(),o=(s?.completed?1:0)+a.readyCount+e.sim.state.owlQuests.filter(m=>m.completed&&!m.claimed).length+e.sim.state.dailyQuests.filter(m=>m.completed&&!m.claimed).length,l=e.sim.getWeeklyDerbySummary(),g=l.claimableMilestonesCount+(l.activeTaskReady?1:0);if(!e.selectedOwlOrderId||!i.owlOrders.some(m=>m.id===e.selectedOwlOrderId)){const m=i.owlOrders.find(M=>e.sim.canFulfillFarmOwlOrder(M));e.selectedOwlOrderId=(m??i.owlOrders[0])?.id??null}const S=`
      <div class="workshop-tabs" role="group" aria-label="Đơn Hàng Cú, Nhiệm Vụ &amp; Derby" style="margin-bottom:12px;">
        <button type="button" data-qtab="orders" data-active="${e.activeQuestTab==="orders"}" aria-pressed="${e.activeQuestTab==="orders"}" class="brass-btn">
          Đơn Cú <span class="nb-tab-badge">${p}/${i.owlOrders.length}</span>
        </button>
        <button type="button" data-qtab="quests" data-active="${e.activeQuestTab==="quests"}" aria-pressed="${e.activeQuestTab==="quests"}" class="brass-btn">
          Nhiệm Vụ ${o>0?`<span class="nb-tab-badge">${o}</span>`:""}
        </button>
        <button type="button" data-qtab="derby" data-active="${e.activeQuestTab==="derby"}" aria-pressed="${e.activeQuestTab==="derby"}" class="brass-btn">
          🏆 Derby ${g>0?`<span class="nb-tab-badge">${g}</span>`:""}
        </button>
      </div>
    `;if(e.activeQuestTab==="derby"){const m=t.dataset?.activeQuestTab,M=typeof t.scrollTop=="number"?t.scrollTop:0;t.innerHTML=S+ho(e),t.dataset&&(t.dataset.activeQuestTab="derby"),typeof t.scrollTop=="number"&&(t.scrollTop=m==="derby"?M:0),t.querySelectorAll("[data-qtab]").forEach(B=>{B.addEventListener("click",()=>{e.activeQuestTab=B.dataset.qtab,fe(e)})}),$o(t,e,()=>fe(e));return}if(t.dataset&&(t.dataset.activeQuestTab=e.activeQuestTab),e.activeQuestTab==="orders"){const m=Date.now();e.sim.tickTrashedOwlOrders(m);const M=i.owlOrders.find(P=>P.id===e.selectedOwlOrderId)??i.owlOrders[0],B=!!(M?.trashedUntilAt&&M.trashedUntilAt>m),q=M?e.sim.canFulfillFarmOwlOrder(M):!1,z=(i.deliveryStreak??0)%3,V=i.owlOrders.map(P=>{const $=M?.id===P.id,F=!!(P.trashedUntilAt&&P.trashedUntilAt>m),O=!F&&e.sim.canFulfillFarmOwlOrder(P),G=F?Math.max(1,Math.ceil((P.trashedUntilAt-m)/1e3)):0,U=P.portraitSprite||xo[P.senderId]||(P.senderName.includes("Luna")?"crest-ravenclaw":void 0),x=U&&/^[a-z0-9_-]+$/i.test(U)?U:null,N=x?`<img src="/game/trang-trai-hang-soc/sprites/${x}.webp" alt="${d(P.senderName)}" class="owl-note-portrait" />`:`<span class="owl-note-emoji">${d(De(P.portraitEmoji,P.senderName))}</span>`,I=F?`<span style="font-size:11px;font-weight:700;opacity:0.78;">⏳ ${de(G)}</span>`:P.requirements.slice(0,3).map(K=>{const Q=le(K.itemId);return`<img src="${Q.iconSrc}" alt="${d(Q.name)}" title="${K.qty} ${d(Q.name)}" class="owl-note-mini-item" />`}).join(""),j=e.sim.getOwlOrderSpotlightBonus(P);return`
            <button
              type="button"
              class="owl-pin-note ${$?"selected":""} ${O?"ready":""}"
              style="${F?"opacity:0.68;":""}"
              data-select-owl="${d(P.id)}"
            >
              <div class="owl-note-avatar-box">${N}</div>
              <div class="owl-note-info">
                <div class="owl-note-sender">${F?"Đang gọi đơn mới":d(P.senderName)}</div>
                <div class="owl-note-mini-row">${I}</div>
                ${!F&&P.isFeastMarquee?'<span class="owl-feast-tag">🎪 Tiệc</span>':""}
                ${!F&&j.hasSpotlight?'<span class="owl-spotlight-tag">🎪 +1🌿</span>':""}
              </div>
              ${O?'<span class="owl-ready-tick" aria-label="Đủ hàng">✓</span>':""}
            </button>
          `}).join(""),u=P=>{if(!P)return"";const $=Date.now();if(!!(P.trashedUntilAt&&P.trashedUntilAt>$)){const G=Math.max(1,Math.ceil((P.trashedUntilAt-$)/1e3));return`
            <div class="owl-detail-sheet">
              <div class="owl-detail-head">
                <div>
                  <div class="owl-detail-title">🦉 Đơn Đang Làm Mới</div>
                  <div class="owl-detail-sub hs-glance-strip" title="Xé đơn khó miễn phí không giới hạn lượt — đơn mới tự về sau 5 phút hoặc gọi ngay bằng 1 Cát Thời Gian">
                    <span class="hs-glance-chip">⏳ ${se(G)}</span>
                    <span class="hs-glance-chip is-ok">🧹 Miễn phí</span>
                    <span class="hs-glance-chip is-gold">⚡ 1 ⏳ gọi gấp</span>
                  </div>
                </div>
              </div>
              <button type="button" id="btnRestoreTrashedOwlOrder" class="brass-btn gold-cta" style="width:100%;margin-top:10px;padding:8px 12px;">
                ⏳ Gọi đơn mới ngay (1 Cát)
              </button>
            </div>
          `}const O=e.sim.getOwlOrderSpotlightBonus(P);return`
          <div class="owl-detail-sheet">
            <div class="owl-detail-head">
              <div class="owl-detail-head-copy">
                <div class="owl-detail-title">${d(P.senderName)}</div>
                <div class="owl-detail-sub hs-glance-strip">
                  <span class="hs-glance-chip">🦉 ${d(P.owlName)}</span>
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
              ${P.requirements.map((G,U)=>{const x=le(G.itemId),N=e.sim.getFarmItemCount(G.itemId),I=e.sim.ensureNeighborSocial(),j=Math.max(0,is-I.dailyOwlHelpRequestedCount),K=e.sim.getOwlRequirementHelpState(P.id,U),Q=!!K?.fulfilledAt,Y=e.sim.state.sandboxMode||Q||N>=G.qty,ae=Q?`<span class="owl-help-tag done">✓ ${d(K?.helperEmoji??"🦉")}</span>`:K?'<span class="owl-help-tag waiting">🦉 Đang gọi...</span>':Y?'<span class="owl-req-status">✓</span>':`<div class="owl-req-actions">
                            <button type="button" class="brass-btn owl-ask-help-btn" data-jump-owl-item="${d(G.itemId)}" title="Dẫn tới ruộng hoặc xưởng sản xuất món này">→ Tìm</button>
                            <button type="button" class="brass-btn owl-ask-help-btn" data-ask-owl-help="${U}" ${j<=0?"disabled":""} title="Nhờ bạn">🤝 Nhờ (${j})</button>
                          </div>`;return`
                    <div class="owl-req-row ${Y?"ok":"lack"}">
                      <img src="${x.iconSrc}" alt="${d(x.name)}" class="owl-req-img" />
                      <div class="owl-req-meta">
                        <div class="owl-req-name">${d(x.name)}</div>
                        <div class="owl-req-count">${Q?"✓":`${e.sim.state.sandboxMode?"∞":N}/${G.qty}`}</div>
                      </div>
                      ${ae}
                    </div>
                  `}).join("")}
            </div>

            <div class="owl-reward-box">
              <div class="owl-reward-pills">
                <span class="owl-rew-pill gold">🪙 +${P.rewardSickle}</span>
                <span class="owl-rew-pill xp">⭐ +${P.rewardXp+(O?.bonusXp??0)}</span>
                ${O?.hasSpotlight?`<span class="owl-rew-pill plug">${Z("prop_ribbon_unveil")} +${O.bonusCompost}🌿</span>`:""}
                ${P.rewardMugglePlug?`<span class="owl-rew-pill plug">🔌 +${P.rewardMugglePlug}</span>`:""}
                ${(P.isFeastMarquee||(i.ordersDelivered+1)%3===0)&&e.sim.getPhoenixTalismanCount()<Xe?`<span class="owl-rew-pill plug">${Z("beast_phoenix")} +1</span>`:""}
              </div>
            </div>
          </div>
        `},D=(P,$)=>{P.querySelector("#btnTrashOwlOrder")?.addEventListener("click",()=>{if($){const F=e.sim.trashFarmOwlOrder($.id);e.showToast(F.msg,F.ok?"🧹":"⚠️"),fe(e)}}),P.querySelector("#btnRestoreTrashedOwlOrder")?.addEventListener("click",()=>{if($){const F=e.sim.instantRestoreTrashedOwlOrder($.id);e.showToast(F.msg,F.ok?"🦉":"⏳"),fe(e),e.refreshHeader()}}),P.querySelector("#btnRefreshOwlOrder")?.addEventListener("click",()=>{$&&(e.sim.refreshFarmOwlOrder($.id),e.selectedOwlOrderId=null,fe(e))}),P.querySelectorAll("[data-ask-owl-help]").forEach(F=>{F.addEventListener("click",()=>{if(!$)return;const O=Number(F.dataset.askOwlHelp);if(!Number.isFinite(O))return;const G=e.sim.requestPlayerOwlCrateHelp($.id,O);G.ok||e.showToast(G.msg,"⚠️"),fe(e)})}),P.querySelectorAll("[data-jump-owl-item]").forEach(F=>{F.addEventListener("click",()=>{const O=F.dataset.jumpOwlItem;e.root.querySelector("#questDialog")?.close(),e.jumpToMissingFarmItem(O)})})},C=u(M);t.innerHTML=`
        ${S}
        <div class="owl-pinboard-shell">
          <div class="owl-pinboard-grid">
            <div class="owl-pin-notes-col">${V}</div>
            ${C}
          </div>
          <div class="owl-cta-bar">
            <button
              type="button"
              id="btnSendOwlOrder"
              class="owl-green-send-btn ${q?"ready":"not-ready"}"
            >
              ${B?"⏳ Gọi đơn (1 Cát)":q?"Giao hàng":"Mở Kho"}
            </button>
          </div>
        </div>
      `,t.querySelectorAll("[data-qtab]").forEach(P=>{P.addEventListener("click",()=>{e.activeQuestTab=P.dataset.qtab,fe(e)})}),t.querySelectorAll("[data-select-owl]").forEach(P=>{P.addEventListener("click",()=>{const $=P.dataset.selectOwl??null;if(!$||$===e.selectedOwlOrderId)return;e.selectedOwlOrderId=$;const O=e.sim.ensureFarmBarn().owlOrders.find(x=>x.id===$),G=t.querySelector(".owl-detail-sheet"),U=t.querySelector("#btnSendOwlOrder");if(O&&G&&U){t.querySelectorAll("[data-select-owl]").forEach(j=>{j.classList.toggle("selected",j.dataset.selectOwl===$)}),G.outerHTML=u(O);const x=t.querySelector(".owl-detail-sheet");x&&D(x,O);const N=!!(O.trashedUntilAt&&O.trashedUntilAt>Date.now()),I=!N&&e.sim.canFulfillFarmOwlOrder(O);U.classList.toggle("ready",I),U.classList.toggle("not-ready",!I),U.textContent=N?"⏳ Gọi đơn (1 Cát)":I?"Giao hàng":"Mở Kho";return}fe(e)})}),D(t,M),t.querySelector("#btnSendOwlOrder")?.addEventListener("click",()=>{const P=e.sim.ensureFarmBarn(),$=P.owlOrders.find(O=>O.id===e.selectedOwlOrderId)??P.owlOrders[0];if(!$)return;if($.trashedUntilAt&&$.trashedUntilAt>Date.now()){const O=e.sim.instantRestoreTrashedOwlOrder($.id);e.showToast(O.msg,O.ok?"🦉":"⏳"),fe(e),e.refreshHeader();return}if(!e.sim.canFulfillFarmOwlOrder($)){const O=e.sim.fulfillFarmOwlOrder($.id);e.showToast(O.msg,"🧺"),e.root.querySelector("#questDialog").close(),e.openWorkshopDialog("barn");return}const F=e.sim.fulfillFarmOwlOrder($.id);F.ok&&(Hi(),e.showToast(F.msg,"🦉")),e.selectedOwlOrderId=null,fe(e)});return}const v=Date.now(),R=(m,M,B=!1,q=!1)=>{const z=Math.min(100,Math.round(m.progress/Math.max(1,m.targetAmount)*100)),V=B&&m.dialogue?m.dialogue.length>72?`<details class="hs-glance-details"><summary>${Z("m3_piece_scroll")} Lời nhắn cốt truyện</summary><p>${d(m.dialogue)}</p></details>`:`<div style="font-size:12px;color:var(--ink-soft);margin-top:4px;line-height:1.35;">${d(m.dialogue)}</div>`:"",u=q&&!m.completed&&!m.claimed&&m.rerollCooldownUntil&&m.rerollCooldownUntil>v?Math.ceil((m.rerollCooldownUntil-v)/1e3):0,D=q&&a.dailyLimitReached,C=q&&!D&&!m.completed&&!m.claimed?`<button type="button" data-garden-reroll="${d(m.id)}" class="brass-btn" ${u>0?"disabled":""} style="padding:4px 9px;font-size:11px;min-height:30px;margin-top:6px;" title="Đổi sang một nhiệm vụ làm vườn khác (hồi chiêu 2 phút)">${u>0?`⏳ ${de(u)}`:"↻ Đổi việc"}</button>`:"";return`
        <div class="quest-card-mini" style="color:var(--ink);${D?"opacity:0.78;":""}">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <span class="hs-card-title" style="color:var(--ink);">${d(m.giverEmoji)} ${d(m.title)}</span>
            <span class="hs-glance-chip">${d(M)}</span>
          </div>
          ${V}
          <div class="quest-bar"><div class="quest-bar-fill" style="width:${z}%"></div></div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px;">
            <span class="hs-glance-chip ${m.completed?"is-ok":""}">${Math.min(m.progress,m.targetAmount)}/${m.targetAmount}</span>
            <div class="hs-glance-strip">
              <span class="hs-glance-chip is-gold">🪙 +${m.rewardSickle}</span>
              <span class="hs-glance-chip">⭐ +${m.rewardXp}</span>
              ${m.rewardFarmXp&&m.rewardFarmXp>0?`<span class="hs-glance-chip is-ok">🌾 +${m.rewardFarmXp}</span>`:""}
              ${m.rewardTimeSand>0?`<span class="hs-glance-chip is-gold">⏳ +${m.rewardTimeSand}</span>`:""}
            </div>
          </div>
          ${D?`<div style="margin-top:6px;font-size:12px;color:var(--ink-soft);font-weight:700;">⏳ Đã đủ ${a.dailyLimit}/${a.dailyLimit} hôm nay · Hẹn 00:00</div>`:m.claimed?'<div style="margin-top:6px;font-size:12px;color:#15803d;font-weight:700;">✓ Đã nhận</div>':m.completed?`<button type="button" data-modal-claim="${d(m.id)}" class="brass-btn gold-cta" style="width:100%;margin-top:8px;">🎁 Nhận</button>`:B?`<button id="btnModalStarStory" type="button" class="brass-btn gold-cta" style="width:100%;margin-top:8px;">${d(n.shortLabel)}</button>`:C}
        </div>
      `},r=e.sim.getRequiredLevelTrial(),y=e.sim.getWinsProgressForCurrentLevel(),L=m=>{const M=e.sim.getDisciplineStageInfo(m);return M.isMaxed?`👑${M.maxStage}`:`${M.currentStage}/${M.maxStage}`},H=r&&!e.sim.state.sandboxMode&&!e.sim.isHeadmasterPreview?`
        <div class="quest-card-mini trial-quest-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div class="hs-card-title">
              🔥 Đề Cử (${y.current}/${y.required}): ${r.icon} ${d(r.shortVi)} (${L(r.kind)})
            </div>
            <button type="button" data-modal-open-trial="${r.kind}" class="brass-btn gold-cta" style="padding:6px 14px;font-size:13px;">▶️ Chơi</button>
          </div>
        </div>
      `:"",w=s?`Ch.${s.chapter??1} · ${e.sim.state.storyQuestIndex+1}/${nn.length}`:"",h=e.sim.getYuleEventStatus(),T=h.dayDef?.main,E=h.day>0&&h.claimedMainDays.includes(h.day),b=T?Rs(e.sim.state,T):0,k=!!(T&&b>=T.amount),_=T?Math.min(100,Math.round(b/Math.max(1,T.amount)*100)):0,A=h.dayDef?.side.map(m=>{const M=h.claimedSideTaskIds.includes(m.id),B=Rs(e.sim.state,m),q=B>=m.amount;return`<div class="quest-card-mini" style="padding:9px;margin-top:6px;display:flex;align-items:center;justify-content:space-between;gap:8px;"><span style="font-size:12px;font-weight:700;">${d(m.titleVi)} <span style="color:var(--ink-soft);">(${Math.min(B,m.amount)}/${m.amount} • +${m.rewardSickles.toLocaleString("vi-VN")} 🪙)</span></span>${M?'<span style="color:#15803d;font-weight:800;">✓</span>':`<button type="button" class="brass-btn ${q?"gold-cta":""}" data-yule-side="${d(m.id)}" style="padding:4px 8px;font-size:11px;${q?"":"opacity:0.62;"}">Nhận</button>`}</div>`}).join("")??"",c=h.active&&T?`<div class="quest-card-mini" style="padding:12px;border:1px solid #d97706;background:linear-gradient(135deg,rgba(254,243,199,.9),rgba(219,234,254,.8));"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center;"><strong>${Z("yule_blue_spruce_starlight")} Yule • Ngày ${h.day}/36</strong><span class="hs-glance-chip">${d(h.dayDef?.titleVi??"")}</span></div><div style="font-size:13px;font-weight:800;margin-top:7px;">${d(T.titleVi)}</div><div class="quest-bar"><div class="quest-bar-fill" style="width:${_}%"></div></div><div style="font-size:11px;color:var(--ink-soft);margin-top:3px;">${Math.min(b,T.amount)}/${T.amount}</div>${E?'<div style="margin-top:7px;color:#15803d;font-weight:800;">✓ Đã nhận phần thưởng ngày</div>':`<button type="button" data-yule-main="${h.day}" class="brass-btn gold-cta" style="width:100%;margin-top:8px;${k?"":"opacity:0.65;"}">🎁 Nhận phần thưởng ngày</button>`}<div class="hs-glance-strip" style="margin-top:9px;"><span class="hs-glance-chip">🎄 NV phụ</span><span class="hs-glance-chip is-gold" title="Mỗi nhiệm vụ phụ thưởng tối đa 5.000 Sickle">🪙 ≤5.000/việc</span></div>${A}</div>`:"",f=o>0?`<button type="button" id="btnClaimAllReadyQuests" class="brass-btn gold-cta" style="width:100%;margin-bottom:10px;padding:10px 14px;font-size:14px;">🎁 Nhận Tất Cả (${o})</button>`:"";t.innerHTML=`
      ${S}
      ${f}
      ${c}
      ${H}
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-top:10px;margin-bottom:6px;">
        <h3 class="hs-section-title" style="margin:0;">🌾 Làm Vườn Liên Hoàn</h3>
        <div class="hs-glance-strip">
          <span class="hs-glance-chip ${a.dailyLimitReached?"is-gold":"is-ok"}" title="Mỗi ngày hoàn thành tối đa ${a.dailyLimit} Nhiệm Vụ Làm Vườn (làm mới lúc 00:00 giờ VN)">🌱 Hôm nay ${e.sim.state.sandboxMode?"∞":`${a.dailyClaimed}/${a.dailyLimit}`}</span>
          <span class="hs-glance-chip is-gold" title="Cứ hoàn thành 5 Nhiệm Vụ Làm Vườn nhận ngay +2 Sao Phép Thuật, Sương Mai, Phân Ủ &amp; Cát Thời Gian">🎁 Rương ${a.streakToChest}/${a.milestoneEvery} · +2🌟</span>
          ${a.completedTotal>0?`<span class="hs-glance-chip">✓ ${a.completedTotal}</span>`:""}
        </div>
      </div>
      ${a.dailyLimitReached?`<div class="quest-card-mini" style="margin-bottom:8px;padding:8px 10px;font-size:12px;font-weight:700;color:var(--ink);">⏳ Đã hoàn thành đủ ${a.dailyLimit}/${a.dailyLimit} Nhiệm Vụ Làm Vườn hôm nay · Làm mới sau ${se(as())}</div>`:""}
      <div class="grid-2col" data-garden-quests-grid="1">
        ${a.quests.map(m=>R(m,"Làm vườn",!1,!0)).join("")}
      </div>

      <h3 class="hs-section-title" style="margin-top:14px;">📖 Cốt Truyện</h3>
      ${s?R(s,w,!0):'<div class="quest-card-mini">🎉 Đã hoàn thành!</div>'}

      ${e.sim.state.owlQuests.length>0?`<h3 class="hs-section-title" style="margin-top:14px;">✉️ Thư Nhờ Cú (${e.sim.state.owlQuests.length} việc)</h3>
      <div class="grid-2col" data-owl-quests-grid="1">
        ${e.sim.state.owlQuests.map(m=>R(m,"Thư Cú")).join("")}
      </div>`:""}

      <h3 class="hs-section-title" style="margin-top:14px;">📰 Hàng Ngày (${e.sim.state.dailyQuests.length} việc)</h3>
      <div class="grid-2col">
        ${e.sim.state.dailyQuests.map(m=>R(m,`⏳ ${se(as())}`)).join("")}
      </div>
    `,t.querySelector("#btnClaimAllReadyQuests")?.addEventListener("click",()=>{e.sim.claimAllReadyQuests().claimedCount>0&&(fe(e),e.refreshHeader())}),t.querySelectorAll("[data-qtab]").forEach(m=>{m.addEventListener("click",()=>{e.activeQuestTab=m.dataset.qtab,fe(e)})}),t.querySelectorAll("[data-modal-open-trial]").forEach(m=>{m.addEventListener("click",()=>{const M=m.dataset.modalOpenTrial;e.root.querySelector("#questDialog")?.close(),e.openTrialMinigame(M)})}),t.querySelector("[data-yule-main]")?.addEventListener("click",()=>{const m=Number(t.querySelector("[data-yule-main]")?.dataset.yuleMain),M=e.sim.claimYuleMainDay(m);e.showToast(M.msg,M.ok?"🎄":"⚠️"),fe(e)}),t.querySelectorAll("[data-yule-side]").forEach(m=>{m.addEventListener("click",()=>{const M=e.sim.claimYuleSideTask(m.dataset.yuleSide);e.showToast(M.msg,M.ok?"🪙":"⚠️"),fe(e)})}),t.querySelectorAll("[data-modal-claim]").forEach(m=>{m.addEventListener("click",()=>{e.sim.claimQuest(m.dataset.modalClaim),fe(e),e.refreshHeader()})}),t.querySelectorAll("[data-garden-reroll]").forEach(m=>{m.addEventListener("click",()=>{const M=e.sim.rerollGardenQuest(m.dataset.gardenReroll);e.showToast(M.msg,M.ok?"🌱":"⏳"),fe(e)})}),t.querySelector("#btnModalStarStory")?.addEventListener("click",()=>{const m=e.sim.completeStoryStepWithStar();Mo(e,m,!0)})}function Mo(e,t,i=!1){const s=e.root.querySelector("#questDialog");if(t.ok){typeof t.placedGx=="number"&&typeof t.placedGy=="number"&&(we(e.cam,t.placedGx,t.placedGy),e.onCameraJump?.()),s?.open&&fe(e);return}const n=t.reason==="missing_gold"?"🪙":t.reason==="locked_level"?"🔒":t.reason==="go_workshop"?"🥧":t.reason==="go_farm"?"🌾":t.reason==="go_pasture"?"🐑":t.reason==="open_orders"?"🦉":t.reason==="open_cargo"?"📦":t.reason==="open_stand"?"🪙":t.reason==="open_fishing"?"🐟":t.reason==="open_mine"?"⛏️":t.reason==="go_upgrade"?"⬆️":"🌟";e.showToast(t.msg,n);const a=()=>{typeof t.placedGx=="number"&&typeof t.placedGy=="number"&&(we(e.cam,t.placedGx,t.placedGy),e.onCameraJump?.())};switch(t.reason){case"open_match3":i&&s?.close(),e.openTrialMinigame();break;case"go_workshop":i&&s?.close(),t.targetUid?(a(),e.inspectSelection={kind:"building",uid:t.targetUid},e.renderInspector()):e.openWorkshopDialog("brew");break;case"go_farm":i&&s?.close(),a(),e.openSeedTray(void 0,t.targetUid);break;case"go_pasture":i&&s?.close(),a(),e.openPastureTray(void 0,t.targetUid);break;case"open_orders":e.activeQuestTab="orders",e.renderQuestDialog(),s&&!s.open&&s.showModal();break;case"open_cargo":i&&s?.close(),e.openWorkshopDialog("cargo");break;case"open_stand":i&&s?.close(),e.openWorkshopDialog("stand");break;case"open_fishing":i&&s?.close(),e.openRiverFishingDialog();break;case"open_mine":i&&s?.close(),e.openWorkshopDialog("mine");break;case"go_upgrade":i&&s?.close(),a(),t.targetUid&&(e.inspectSelection={kind:"building",uid:t.targetUid},e.renderInspector());break}}let at="zones",Zt="all";function Jt(e){const t=e.root.querySelector("#roadmapDialogContent"),i=t.dataset.activeRmTab??"",s=dt(t),n=new Set(e.sim.state.unlockedZones),a=e.sim.getRequiredLevelTrial(),p=Qe.filter(S=>n.has(S.id)||e.sim.state.sandboxMode).length,o=`
      <div class="hs-tabs" role="tablist" aria-label="Bản Đồ &amp; Lộ Trình">
        <button type="button" role="tab" data-rmtab="zones" aria-selected="${at==="zones"}" class="hs-tab">Vùng đất <span class="hs-tab-badge">${p}/${Qe.length}</span></button>
        <button type="button" role="tab" data-rmtab="milestones" aria-selected="${at==="milestones"}" class="hs-tab">Cột mốc <span class="hs-tab-badge">Lv.${e.sim.state.level.toLocaleString("vi-VN")}/${Le.toLocaleString("vi-VN")}</span></button>
      </div>
    `,l=a&&!e.sim.state.sandboxMode&&!e.sim.isHeadmasterPreview?(()=>{const S=e.sim.getWinsProgressForCurrentLevel();return`<div class="quest-card-mini trial-quest-card" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div class="hs-card-title">
                🔥 Đề Cử Lv.${e.sim.state.level} (${S.current}/${S.required}): ${a.icon} ${d(a.shortVi)}
              </div>
              <button type="button" id="btnRoadmapPlayTrial" class="brass-btn gold-cta" style="padding:6px 14px;font-size:13px;">
                ▶️ Chơi
              </button>
            </div>`})():"";let g="";if(at==="zones"){const S=Qe.map(v=>{const R=n.has(v.id)||e.sim.state.sandboxMode,r=!R&&e.sim.state.level>=v.unlockLevel,y=fs(v);return`
          <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
            <div class="hs-card-title">${R?"✅":"🌫️"} ${v.name}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;font-weight:700;">
              <span>Lv.${v.unlockLevel} · ${y>0?`🌟 ${y}`:"✓"}</span>
              <div style="display:flex;gap:5px;">
                <button type="button" data-cam-zone="${v.id}" class="brass-btn" style="padding:4px 8px;font-size:12px;">👁️ Xem</button>
                ${r?`<button type="button" data-unlock-zone="${v.id}" class="brass-btn gold-cta" style="padding:4px 8px;font-size:12px;">🔓 Mở</button>`:""}
              </div>
            </div>
          </div>
        `}).join("");g=`${l}<div class="grid-2col">${S}</div>`}else{const S=on(e.sim.state.level,Zt);g=`
        ${`
        <div class="hs-tabs" role="tablist" aria-label="Lọc chặng cấp độ" style="margin-block-end:8px;">
          ${[{id:"all",label:"Tất cả mốc lớn"},{id:"classic",label:"Lv.1–100"},{id:"prestige",label:"Lv.101–1.000"},{id:"legend",label:"Lv.1.001–7.777"}].map(r=>`<button type="button" role="tab" data-rmera="${r.id}" aria-selected="${Zt===r.id}" class="hs-tab">${r.label}</button>`).join("")}
        </div>
      `}
        <div class="hs-card-list">
          ${S.map(r=>{const y=e.sim.state.level>=r.level,L=r.unlockedItemIds.map(w=>J(w)?.name).filter(Boolean).join(", "),H=r.titleUnlock?`${r.titleUnlock}${L?` · ${L}`:""}`:L||r.milestoneNote||"";return`
                <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;gap:10px;opacity:${y?"1":"0.78"};">
                  <div style="min-inline-size:0;">
                    <span style="font-weight:700;font-size:13px;">${y?"🌟":"🔒"} Lv.${r.level.toLocaleString("vi-VN")}</span>
                    ${H?`<span style="font-size:12px;margin-left:6px;">${d(H)}</span>`:""}
                  </div>
                  <span style="font-size:12px;font-weight:700;white-space:nowrap;">+🪙${r.rewardSickle.toLocaleString("vi-VN")}${r.rewardTimeSand>0?` · +⏳${r.rewardTimeSand}`:""}</span>
                </div>
              `}).join("")}
        </div>
      `}t.innerHTML=o+g,t.dataset.activeRmTab=at,Ye(t,s,!!(i&&i!==at)),t.querySelectorAll("[data-rmtab]").forEach(S=>{S.addEventListener("click",()=>{at=S.dataset.rmtab==="milestones"?"milestones":"zones",Jt(e)})}),t.querySelectorAll("[data-rmera]").forEach(S=>{S.addEventListener("click",()=>{const v=S.dataset.rmera;Zt=v==="classic"||v==="prestige"||v==="legend"?v:"all",Jt(e)})}),t.querySelector("#btnRoadmapPlayTrial")?.addEventListener("click",()=>{e.root.querySelector("#roadmapDialog")?.close(),e.openTrialMinigame()}),t.querySelectorAll("[data-cam-zone]").forEach(S=>{S.addEventListener("click",()=>{const v=oa(S.dataset.camZone);we(e.cam,(v.x1+v.x2)*.5,(v.y1+v.y2)*.5),e.root.querySelector("#roadmapDialog").close()})}),t.querySelectorAll("[data-unlock-zone]").forEach(S=>{S.addEventListener("click",()=>{const v=e.sim.unlockZone(S.dataset.unlockZone);e.showToast(v.msg,v.ok?"✨":"🔒"),Jt(e)})})}function Oe(e,t,i,s,n=i.length,a=i.length){const p=i.map(([o,l])=>`<button type="button" data-${t}="${o}" data-active="${o===s}" aria-pressed="${o===s}">${l}</button>`).join("");return`<div class="hs-set-row"><span class="hs-set-k">${e}</span><div class="hs-seg" role="group" aria-label="${e}" style="--hs-seg-cols:${n};--hs-seg-wide:${a}">${p}</div></div>`}function Me(e){const t=e.root.querySelector("#settingsDialogContent"),i=dt(t),s=e.sim.state,n=e.sprites?e.sprites.isToonEnabled():!0,a=e.getEffectiveA11ySettings(),p=typeof window<"u"&&!1,o=[{key:"master",label:"Tổng"},{key:"music",label:"Nhạc nền"},{key:"sfx",label:"Hiệu ứng"},{key:"voice",label:"Giọng đọc"}],l=Object.values(s.stashedDecorInventory??{}).reduce((g,S)=>g+S,0);t.innerHTML=`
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
          ${o.map(g=>{const S=Math.round((a.volumes[g.key]??.85)*100);return`
                <label class="aaa-slider-row" style="font-size:12px;font-weight:700;">
                  <span>${g.label}</span>
                  <input type="range" min="0" max="100" value="${S}" data-vol-bus="${g.key}" />
                  <span data-vol-val="${g.key}">${S}%</span>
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
          ${["layout_1","layout_2","layout_3"].map((g,S)=>{const v=s.layoutPresets?.[g];return`
                <div class="aaa-slot-card">
                  <div style="font-size:12px;font-weight:700;">${v?d(v.label):`Bản vẽ #${S+1}`}</div>
                  <div style="font-size:11px;color:var(--ink-soft);">${v?`${v.placements.length} công trình`:"Trống"}</div>
                  <div style="display:flex;gap:5px;">
                    <button type="button" data-save-layout="${g}" class="brass-btn" style="flex:1;padding:4px 6px;font-size:12px;">Lưu</button>
                    <button type="button" data-load-layout="${g}" ${v?"":"disabled"} class="brass-btn ${v?"gold-cta":""}" style="flex:1;padding:4px 6px;font-size:12px;">Dùng</button>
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
        ${p?`<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
                <label class="switch-row" style="width:100%;">
                  <span>Sandbox (Dev)</span>
                  <input id="swSandbox" type="checkbox" switch ${s.sandboxMode?"checked":""} />
                </label>
                <button id="btnPreview100" type="button" class="brass-btn" style="font-size:12px;">${e.sim.isHeadmasterPreview?"Về Save":"Xem Lv.7.777"}</button>
                <button id="btnTestFireworks" type="button" class="brass-btn" style="font-size:12px;">Pháo hoa</button>
                <button id="btnTestEscape" type="button" class="brass-btn" style="font-size:12px;">Thả Niffler</button>
              </div>`:""}
      </div>
    `,Ye(t,i),"switch"in HTMLInputElement.prototype||Ae(()=>import("./vendor-B68GU3Ns.js"),[]).catch(()=>{}),t.querySelector("#swBgm")?.addEventListener("change",g=>{s.settings.bgmEnabled=g.currentTarget.checked,e.sim.audio.bgmEnabled=s.settings.bgmEnabled,e.puzzleArcadeModal?.syncBonusArcadeAudio(s.settings.soundEnabled),e.sim.saveToStorage()}),t.querySelector("#swSfx")?.addEventListener("change",g=>{s.settings.soundEnabled=g.currentTarget.checked,e.sim.audio.enabled=s.settings.soundEnabled,e.puzzleArcadeModal?.syncBonusArcadeAudio(s.settings.soundEnabled),e.sim.saveToStorage()}),t.querySelector("#swSandbox")?.addEventListener("change",g=>{typeof window<"u"}),t.querySelectorAll("[data-time]").forEach(g=>{g.addEventListener("click",()=>{s.settings.timeOverride=g.dataset.time,e.sim.saveToStorage(),e.refreshHeader(),Me(e)})}),t.querySelectorAll("[data-fest]").forEach(g=>{g.addEventListener("click",()=>{s.settings.activeFestival=g.dataset.fest,e.sim.saveToStorage(),e.refreshHeader(),Me(e)})}),t.querySelectorAll("[data-weather]").forEach(g=>{g.addEventListener("click",()=>{s.settings.weatherOverride=g.dataset.weather,e.sim.saveToStorage(),e.refreshHeader(),Me(e)})}),t.querySelectorAll("[data-toon]").forEach(g=>{g.addEventListener("click",()=>{const S=g.dataset.toon==="on";e.sim.state.settings.toonEnabled=S,e.sim.saveToStorage(),Me(e),(e.sprites?e.sprites.setToonEnabledAsync(S):Promise.resolve()).then(()=>{e.sim.state.settings.toonEnabled===S&&(typeof window<"u"&&window.dispatchEvent(new CustomEvent("hangsoc:toon-changed")),e.refreshAll())})})}),t.querySelectorAll("[data-renderer-mode]").forEach(g=>{g.addEventListener("click",()=>{const S=g.dataset.rendererMode;(S==="webgl2"||S==="canvas")&&(s.settings.rendererMode=S,e.sim.saveToStorage(),e.refreshAll(),Me(e))})}),t.querySelectorAll("[data-yule-theme-mode]").forEach(g=>{g.addEventListener("click",()=>{const S=g.dataset.yuleThemeMode;(S==="auto"||S==="on"||S==="off")&&(s.settings.yuleThemeMode=S,typeof document<"u"&&(document.documentElement.dataset.yuleTheme=e.sim.isYuleVisualThemeActive()||e.sim.isWinterMainMapActive()?"true":"false"),e.sim.saveToStorage(),e.refreshAll(),Me(e))})}),t.querySelector("#btnReplayTutorial")?.addEventListener("click",()=>{e.root.querySelector("#settingsDialog").close(),e.tutorialMinimized=!1,e.lastFocusedTutorialStepKey="",e.sim.restartTutorial(),e.panCameraToTutorialTarget(),e.refreshAll()}),t.querySelector("#btnPreview100")?.addEventListener("click",()=>{e.match3Modal?.resetSession(),e.puzzleArcadeModal?.resetSession(),e.sim.toggleHeadmasterPreview(Le),e.refreshAll(),Me(e)}),t.querySelector("#btnResetPark")?.addEventListener("click",()=>{window.confirm("Bạn có chắc muốn khởi tạo lại Trang Trại Hang Sóc từ đầu không?")&&(e.match3Modal?.resetSession(),e.puzzleArcadeModal?.resetSession(),e.sim.resetNewGame(),we(e.cam,18,24.5),e.root.querySelector("#settingsDialog").close(),e.showToast("Chào mừng trở lại Trang Trại Hang Sóc bình yên!","🏡"))}),t.querySelectorAll("[data-vol-bus]").forEach(g=>{g.addEventListener("input",()=>{const S=g.dataset.volBus,v=Math.max(0,Math.min(1,Number(g.value)/100)),R=e.getEffectiveA11ySettings();R.volumes[S]=v,s.a11ySettings=R;const r=t.querySelector(`[data-vol-val="${S}"]`);r&&(r.textContent=`${Math.round(v*100)}%`),e.applyStoredA11ySettings(),e.sim.saveToStorage()})}),t.querySelectorAll("[data-cb-mode]").forEach(g=>{g.addEventListener("click",()=>{const S=e.getEffectiveA11ySettings();S.colorblindMode=g.dataset.cbMode,s.a11ySettings=S,e.applyStoredA11ySettings(),e.sim.saveToStorage(),Me(e)})}),t.querySelectorAll("[data-font-scale]").forEach(g=>{g.addEventListener("click",()=>{const S=e.getEffectiveA11ySettings();S.fontScale=Number(g.dataset.fontScale),s.a11ySettings=S,e.applyStoredA11ySettings(),e.sim.saveToStorage(),Me(e)})}),t.querySelector("#swHighContrast")?.addEventListener("change",g=>{const S=e.getEffectiveA11ySettings();S.highContrast=g.currentTarget.checked,s.a11ySettings=S,e.applyStoredA11ySettings(),e.sim.saveToStorage()}),t.querySelectorAll("[data-save-layout]").forEach(g=>{g.addEventListener("click",()=>{const S=g.dataset.saveLayout,v=e.sim.saveLayoutPreset(S);e.showToast(`📐 Đã lưu "${v.label}" (${v.placements.length} công trình)!`,"📐"),Me(e)})}),t.querySelectorAll("[data-load-layout]").forEach(g=>{g.addEventListener("click",()=>{const S=g.dataset.loadLayout,v=e.sim.applyLayoutPreset(S);e.showToast(v.msg,v.ok?"📐":"⚠️"),e.refreshAll(),Me(e)})}),t.querySelector("#btnStashDecor")?.addEventListener("click",()=>{const g=e.sim.stashAllDecorItems();e.showToast(g.msg,g.ok?"📦":"⚠️"),e.refreshAll(),Me(e)}),t.querySelector("#btnRestoreDecor")?.addEventListener("click",()=>{const g=e.sim.restoreAllStashedDecor();e.showToast(g.msg,g.ok?"🌸":"⚠️"),e.refreshAll(),Me(e)}),t.querySelectorAll("[data-save-slot]").forEach(g=>{g.addEventListener("click",()=>{const S=g.dataset.saveSlot,v=e.sim.saveNamedProfileSlot(S);e.showToast(`💾 Đã ghi ${v.label} (Cấp ${v.level})!`,"💾"),Me(e)})}),t.querySelectorAll("[data-load-slot]").forEach(g=>{g.addEventListener("click",()=>{const S=g.dataset.loadSlot,v=e.sim.loadNamedProfileSlot(S);v.ok&&(e.match3Modal?.resetSession(),e.puzzleArcadeModal?.resetSession(),e.applyStoredA11ySettings(),e.refreshAll(),e.root.querySelector("#settingsDialog").close()),e.showToast(v.msg,v.ok?"📂":"⚠️")})})}async function Lo(e){return!1}const Ea=()=>Ua?.uid??"hpvn-local",Ao=e=>{},Eo=e=>!1,Rt={Gryffindor:"🦁 Gryffindor",Ravenclaw:"🦅 Ravenclaw",Hufflepuff:"🦡 Hufflepuff",Slytherin:"🐍 Slytherin"},ta={clear:"Nắng ấm",cloudy:"Mây nhẹ",rain:"Mưa phùn",storm:"Giông phép",snow:"Tuyết rơi",fog:"Sương mù",fireflies:"Đom đóm",dawn:"Bình minh",day:"Ngày",dusk:"Chiều",night:"Đêm"},ms={Gryffindor:"🦁",Ravenclaw:"🦅",Hufflepuff:"🦡",Slytherin:"🐍"};function Ts(e){return e.sim.getPlayerHouse()}function rt(e,t,i=""){const s=In(e),n=(t||"🧙").trim().slice(0,2);return s?`<span class="floo-avatar-shell ${i}"><img src="${d(s)}" alt="" class="floo-avatar-img" loading="lazy" /><span class="floo-avatar-fallback hidden">${d(n)}</span></span>`:`<span class="floo-avatar-shell ${i}"><span class="floo-avatar-fallback">${d(n)}</span></span>`}function Ba(e){e.querySelectorAll("img.floo-avatar-img").forEach(t=>{t.addEventListener("error",()=>{t.classList.add("hidden"),t.nextElementSibling?.classList.remove("hidden")},{once:!0})})}function bs(e){const t=e.sim.ensureNeighborSocial(),i=Ts(e),s=t.playerDisplayName?.trim()||e.sim.state.parkName?.trim()||"Phù Thủy Hang Sóc";return{parkName:e.sim.state.parkName||"Trang Trại Hang Sóc",playerName:s,level:e.sim.state.level,house:i,keeperTitle:hs(e.sim.state.level),magicStars:e.sim.state.match3?.stars??0,buildingsCount:e.sim.state.buildings.length,unlockedZonesCount:e.sim.state.unlockedZones.length,weatherMode:e.sim.state.settings.weatherOverride||"clear",atmosphereMode:e.sim.state.settings.timeOverride||"day",theme:t.postcardTheme||"classic_burrow"}}function ks(e){e.flooAutoAdvanceTimer&&(window.clearTimeout(e.flooAutoAdvanceTimer),e.flooAutoAdvanceTimer=0),oe(e),e.inspectSelection=null,e.rideCamUid=null,e.closeSeedTray(),e.closePastureTray(),e.collapseBuildDock(),e.closeHudPopovers()}function Bo(e,t){if(!t||typeof t!="object")return;const i=t,s=e.sim.ensureNeighborSocial();let n=!1;typeof i.uid=="string"&&i.uid.trim()&&Ao(i.uid);const a=typeof i.garden?.progression?.friendCode=="string"&&i.garden.progression.friendCode.trim()||(i.profile&&typeof i.profile=="object"&&typeof i.profile.friendCode=="string"?String(i.profile.friendCode).trim():"");if(a&&s.playerFriendCode!==a&&(s.playerFriendCode=a,n=!0),i.wallet&&typeof i.wallet.spendable=="number"&&Number.isFinite(i.wallet.spendable)){const l=e.sim.homeStateWhileVisiting??e.sim.state,g=Math.max(0,Math.floor(i.wallet.spendable));if(!l.sandboxMode&&!l.sandboxTainted&&!e.sim.isHeadmasterPreview){const S=!!i.receipt,v=Eo();(S||v||g>=l.galleons)&&l.galleons!==g&&(g>l.galleons&&(e.sim.pendingInboxSickles+=g-l.galleons),l.galleons=g,e.sim.homeStateWhileVisiting&&(e.sim.state.galleons=g),n=!0)}}const p=i.profile&&typeof i.profile=="object"?i.profile:null;if(p){const l=typeof p.username=="string"?p.username.trim():"";l&&l!=="Phù Thủy Hang Sóc"&&l!=="Trang Trại Hang Sóc"&&!s.playerDisplayName&&(s.playerDisplayName=l,n=!0);const g=typeof p.avatarUrl=="string"?p.avatarUrl.trim():"";g&&s.playerAvatarUrl!==g&&(s.playerAvatarUrl=g,n=!0)}const o=i.daily&&typeof i.daily=="object"?i.daily:null;if(o&&typeof o.helpsLeft=="number"){e.flooHelpsLeft=Math.max(0,Math.min(He,Math.floor(o.helpsLeft)));const l=Math.max(0,He-e.flooHelpsLeft);l>(s.dailyGardenHelpsCount??0)&&(s.dailyGardenHelpsCount=l,n=!0)}if(Array.isArray(i.helpers)&&i.helpers.length>0){e.flooHelpersToday=i.helpers.map(g=>({uid:String(g.uid||""),name:String(g.name||"Bạn HPVN"),avatarEmoji:g.avatarEmoji,avatarUrl:g.avatarUrl,at:Number(g.at||0)}));const l=An(e.flooHelpersToday,s.lastSeenHelperAt??0);l&&l.textVi&&l.seenAt>(s.lastSeenHelperAt??0)&&(s.lastSeenHelperAt=l.seenAt,n=!0,e.showToast(l.textVi,"🤝"))}n&&(e.sim.saveToStorage(),e.refreshAll())}async function Ot(e,t=!1){if(e.flooLoading)return;const i=Date.now();if(!t&&e.flooLastLoadedAt>0&&i-e.flooLastLoadedAt<8e3)return;e.flooLoading=!0;const s=e.sim.ensureNeighborSocial(),n=Ts(e),a=s.playerDisplayName?.trim()||e.sim.state.parkName?.trim()||"Phù Thủy Hang Sóc";try{const p=!!e.sim.state.sandboxMode||!!e.sim.state.sandboxTainted||!!e.sim.isHeadmasterPreview;p||Lo(e.sim.state).catch(()=>{}),!e.sim.isVisitingNeighbor&&!p&&await Ge.authoritativeClient.syncProfile({playerName:a,parkName:e.sim.state.parkName||"Trang Trại Hang Sóc",avatarUrl:s.playerAvatarUrl||"",avatarEmoji:ms[n],house:n,level:e.sim.state.level,scene:{weather:e.sim.state.settings.weatherOverride==="auto"?"clear":e.sim.state.settings.weatherOverride,atmosphere:e.sim.state.settings.timeOverride==="realtime"?"day":e.sim.state.settings.timeOverride,event:"harvest_feast"}}).then(S=>Bo(e,S)).catch(()=>{});const o=await Ge.authoritativeClient.visit({});if(typeof o.helpsLeft=="number"){e.flooHelpsLeft=Math.max(0,Math.min(He,Math.floor(o.helpsLeft)));const S=Math.max(0,He-e.flooHelpsLeft);S>(s.dailyGardenHelpsCount??0)&&(s.dailyGardenHelpsCount=S)}const l=Array.isArray(o.visits)?o.visits:[],g=qt(l,Date.now());e.flooDirectoryRows=g,e.flooQueueRows.length===0&&(e.flooQueueRows=g),e.flooLastLoadedAt=Date.now(),e.sim.syncFlooDirectoryMembers(g,Ea())}catch{}finally{e.flooLoading=!1;const p=e.root.querySelector("#neighborDialog"),o=document.activeElement?.id??"";p?.open&&o!=="inpFlooDisplayName"&&me(e),e.renderVisitorDockBar()}}let es=!1;function us(e){if(es)return;es=!0;const t=e.root.querySelectorAll("#btnPostcardShareFloo, #btnFlooQuickInvite, #btnHonorShareFloo");t.forEach(s=>s.disabled=!0);const i=bs(e);na().then(()=>ts(ia(e.gameCanvas,i),`Trang trại Hang Sóc của mình, cấp ${e.sim.state.level}!`)).then(()=>{const s=e.sim.recordFlooShareOrPostcard("shareFloo");e.showToast(s.msg,"🔥")}).catch(()=>e.showToast("Chưa mở được Mạng Floo, thử lại nhé.","⚠️")).finally(()=>{es=!1,t.forEach(s=>s.disabled=!1),e.refreshAll(),e.root.querySelector("#neighborDialog")?.open&&me(e)})}function Ho(e,t,i){e.closeHudPopovers(),t&&(e.activeNeighborTab=t),i&&(e.focusedNeighborId=i),(e.sim.state.level>=it||e.sim.state.sandboxMode||e.sim.isHeadmasterPreview)&&Ot(e),me(e);const n=e.root.querySelector("#neighborDialog");n&&!n.open&&n.showModal(),i&&requestAnimationFrame(()=>{e.root.querySelector(`[data-neighbor-card="${i}"]`)?.scrollIntoView({block:"nearest",behavior:"smooth"})})}function qo(e,t){e.closeHudPopovers();const i=e.root.querySelector("#neighborDialog");i?.open&&i.close(),t.kind==="match3"?e.getMatch3Modal().then(s=>s.openRescue(t)):e.getPuzzleArcadeModal().then(s=>s.openRescue(t))}function Cs(e,t){ks(e);const i=e.root.querySelector("#neighborDialog");i?.open&&i.close();const s=e.sim.enterHonorGardenTour(t);s.ok&&typeof s.focusGx=="number"&&typeof s.focusGy=="number"?(e.onCameraJump?.(),we(e.cam,s.focusGx,s.focusGy)):s.ok||e.showToast(s.msg,"⚠️"),e.refreshAll()}function ct(e,t,i){const s=String(t||"").trim();if(!s)return;if(s.startsWith("tour_")){Cs(e,s);return}i&&i.length>0?e.flooQueueRows=[...i]:e.flooQueueRows.length===0&&e.flooDirectoryRows.length>0&&(e.flooQueueRows=[...e.flooDirectoryRows]),ks(e);const n=e.root.querySelector("#neighborDialog");n?.open&&n.close();const a=s.startsWith("player_")?s:`player_${s}`,p=s.startsWith("player_")?s.slice(7):s;(async()=>{try{const l=await Ge.authoritativeClient.visit({hostUid:p});typeof l.helpsLeft=="number"&&(e.flooHelpsLeft=Math.max(0,Math.min(He,Math.floor(l.helpsLeft))));const g=l.visit&&typeof l.visit=="object"?l.visit:null;if(g){const S=g.progression&&typeof g.progression=="object"?g.progression:void 0,v=Date.now(),R=Array.isArray(S?.timers)?S.timers.filter(w=>Number(w.readyAt||0)>v).length:0,r=g.decorations&&typeof g.decorations=="object"?g.decorations:void 0,y={uid:String(g.uid||p),friendCode:typeof g.friendCode=="string"?g.friendCode:void 0,username:String(g.username||"Thành Viên HPVN"),parkName:String(g.parkName||"Thung Lũng Phép Thuật"),house:g.house||"Gryffindor",avatarEmoji:typeof g.avatarEmoji=="string"?g.avatarEmoji:void 0,avatarUrl:typeof g.avatarUrl=="string"?g.avatarUrl:void 0,level:Math.max(1,Number(g.level||1)),growing:R,helped:!!g.helped,hostHelpsLeft:typeof g.hostHelpsLeft=="number"?g.hostHelpsLeft:10,fire:g.fire&&typeof g.fire=="object"?g.fire:null,scene:r?.scene},L=e.sim.syncFlooDirectoryMembers([y],Ea()),H=g.rawClientSave&&typeof g.rawClientSave=="object"?g.rawClientSave:null;if(L[0]&&H){if(Array.isArray(H.buildings)&&H.buildings.length>0){const E=H.buildings.filter(b=>b&&typeof b.itemId=="string"&&!!J(b.itemId));E.length>0&&(L[0].valleyBuildings=E)}H.tileOverrides&&typeof H.tileOverrides=="object"&&(L[0].valleyTileOverrides=H.tileOverrides),Array.isArray(H.unlockedZones)&&H.unlockedZones.length>0&&(L[0].valleyUnlockedZones=H.unlockedZones);const w=H.roadsideStand&&typeof H.roadsideStand=="object"?Mn(H.roadsideStand):void 0,h=H.neighborSocial&&typeof H.neighborSocial=="object"?H.neighborSocial:null,T=h?.coopSupplyCrate&&typeof h.coopSupplyCrate=="object"?h.coopSupplyCrate:null;Ln(L[0],{roadsideStand:w,coopWeekKey:typeof T?.weekKey=="string"?T.weekKey:void 0,coopPoints:typeof T?.contributedPoints=="number"?T.contributedPoints:void 0})}}}catch{}const o=e.sim.enterNeighborVisit(a);o.ok&&typeof o.focusGx=="number"&&typeof o.focusGy=="number"?(e.onCameraJump?.(),we(e.cam,o.focusGx,o.focusGy)):o.ok||e.showToast(o.msg,"⚠️"),e.refreshAll()})()}function Po(e,t){if(t.startsWith("tour_")){Cs(e,t);return}ks(e);const i=e.root.querySelector("#neighborDialog");i?.open&&i.close();const s=e.sim.enterNeighborVisit(t);s.ok&&typeof s.focusGx=="number"&&typeof s.focusGy=="number"?(e.onCameraJump?.(),we(e.cam,s.focusGx,s.focusGy)):s.ok||e.showToast(s.msg,"⚠️"),e.refreshAll()}function ys(e){e.flooAutoAdvanceTimer&&(window.clearTimeout(e.flooAutoAdvanceTimer),e.flooAutoAdvanceTimer=0);const t=e.sim.exitNeighborVisit(!1);if(t.ok&&(e.inspectSelection=null,e.rideCamUid=null,e.onCameraJump?.(),we(e.cam,t.focusGx,t.focusGy),typeof window<"u"&&window.location?.search)){const i=new URLSearchParams(window.location.search);if(i.has("visit")||i.has("tour")){i.delete("visit"),i.delete("tour");const s=i.toString();window.history.replaceState(null,"",`${window.location.pathname}${s?`?${s}`:""}${window.location.hash}`)}}e.refreshAll()}function gl(e){const t=e.sim.ensureNeighborSocial(),i=t.playerOwlHelpRequests.filter(g=>!!g.fulfilledAt).length,s=t.playerMinigameSos?.rescuedAt??0,n=!!t.playerMinigameSos?.claimed,a=`${t.lastSocialResetKey}|${t.friendshipTokens}|${i}|${s}|${n}|${t.homeLanternMarks.length}|${t.dailyRescuesGivenIds.length}|${t.dailyGardenHelpsCount??0}`;if(a===e.lastSocialLiveSig)return;e.lastSocialLiveSig=a,Io(e),e.root.querySelector("#questDialog")?.open&&e.activeQuestTab==="orders"&&e.renderQuestDialog();const o=e.root.querySelector("#neighborDialog"),l=document.activeElement?.id??"";o?.open&&l!=="inpFlooDisplayName"&&me(e)}function Io(e){const t=e.sim.ensureNeighborSocial(),i=Math.floor(t.friendshipTokens/ot),s=t.playerMinigameSos&&!t.playerMinigameSos.claimed&&t.playerMinigameSos.rescuedAt?1:0,n=t.homeLanternMarks.length,a=i+s+n,o=Math.max(0,vt-t.dailyRescuesGivenIds.length)>0?t.neighbors.filter(v=>v.minigameSos&&!v.minigameSos.rescuedToday&&!t.dailyRescuesGivenIds.includes(v.id)).length:0,l=e.sim.state.level>=it&&(t.dailyGardenHelpsCount??0)<He?e.flooDirectoryRows.filter(v=>xt(v)).length:0,g=e.root.querySelector("#badgeNeighborCount");if(g){const v=a>0?a:o>0?o:l;v>0?(g.textContent=String(v),g.classList.toggle("is-ready-green",a>0),g.classList.remove("hidden")):g.classList.add("hidden")}const S=e.root.querySelector("#badgeManageNeighborCount");S&&(a>0?(S.textContent=String(a),S.classList.remove("hidden")):S.classList.add("hidden"))}function ml(e){const t=e.root.querySelector("#visitorDockBar");if(!t)return;if(e.photoModeActive){t.classList.add("hidden"),t.innerHTML="";return}const i=e.sim.getActiveHonorGardenTour();if(i){t.classList.remove("hidden"),t.innerHTML=`
      <div class="visitor-dock-head">
        <span class="visitor-avatar-pill" aria-hidden="true">${d(De(i.avatarEmoji,i.titleVi))}</span>
        <div class="visitor-meta-col">
          <div class="visitor-title-row">
            <strong>${d(i.titleVi)}</strong>
            <span class="visitor-lv-tag">🏛️ Vườn Mẫu · Lv.${i.level}</span>
          </div>
          <div class="visitor-sub-row">
            <span><span class="hs-raw">${d(i.ownerName)}</span> · ${d(Rt[i.house])}</span>
          </div>
        </div>
      </div>
      <div class="visitor-dock-actions">
        <button id="btnHonorPrev" type="button" class="brass-btn" title="Vườn mẫu trước">‹</button>
        <button id="btnHonorNext" type="button" class="brass-btn gold-cta" title="Sang Vườn Mẫu kế tiếp">🏛️ Vườn mẫu tiếp ›</button>
        <button id="btnHonorShareFloo" type="button" class="brass-btn" title="Khoe vườn trên Mạng Floo">🔥 Khoe Floo</button>
        <button id="btnVisitorReturnHome" type="button" class="brass-btn visitor-home-cta" title="Về vườn nhà">🏡 Về vườn</button>
      </div>
    `,t.querySelector("#btnHonorPrev")?.addEventListener("click",()=>{const A=e.sim.cycleHonorGardenTour(-1);A.ok&&typeof A.focusGx=="number"&&typeof A.focusGy=="number"&&(e.onCameraJump?.(),we(e.cam,A.focusGx,A.focusGy)),e.refreshAll()}),t.querySelector("#btnHonorNext")?.addEventListener("click",()=>{const A=e.sim.cycleHonorGardenTour(1);A.ok&&typeof A.focusGx=="number"&&typeof A.focusGy=="number"&&(e.onCameraJump?.(),we(e.cam,A.focusGx,A.focusGy)),e.refreshAll()}),t.querySelector("#btnHonorShareFloo")?.addEventListener("click",()=>{us(e)}),t.querySelector("#btnVisitorReturnHome")?.addEventListener("click",()=>{ys(e)});return}const s=e.sim.getActiveVisitingNeighbor();if(!s){t.classList.add("hidden"),t.innerHTML="";return}const n=e.sim.ensureNeighborSocial(),a=Date.now(),p=Math.min(He,Math.max(n.dailyGardenHelpsCount??0,s.helpedViaFlooToday?1:s.helpedMarksToday.length)),o=Math.max(0,He-p),l=!!(s.helpedViaFlooToday||s.helpedMarksToday.length>0),g=(s.hostHelpsLeft??10)<=0,S=!!(s.fireUntilMs&&s.fireUntilMs>a),v=!l&&o>0&&!g,R=n.dailyLikedNeighborIds.includes(s.id),r=n.dailyMysteryClaimedIds.includes(s.id),y=s.owlHelpCrates.filter(A=>!A.fulfilledByPlayerToday).length,L=e.sim.canRescueNeighborMinigame(s.id).ok,H=y+(L?1:0),w=e.flooQueueRows.length>0?e.flooQueueRows:e.flooDirectoryRows,h=s.remoteUserId||s.id.replace(/^player_/,""),T=w.length>1?`
        <div class="floo-visit-strip" role="list" aria-label="Hàng đợi Cổng Bay Floo">
          ${w.slice(0,12).map(A=>{const c=A.uid===h,f=xt(A,a),m=!!(A.fire&&A.fire.until>a);return`
                <button
                  type="button"
                  class="floo-strip-dot ${c?"is-current":""} ${f?"is-helpable":""} ${m?"is-fire":""}"
                  data-floo-jump="${d(A.uid)}"
                  title="${d(A.username)} (Lv.${A.level})"
                >
                  ${rt(A.avatarUrl,De(A.avatarEmoji,A.username),"floo-strip-avatar")}
                  ${m?'<span class="floo-mini-fire" aria-hidden="true">🔥</span>':""}
                </button>
              `}).join("")}
        </div>
      `:"",E=l?"✓ Đã giúp (-15p)":o<=0?"Hết lượt (5/5)":g?"Đủ lượt nhận":"🔥 Chăm giúp (-15p)";t.classList.remove("hidden"),t.innerHTML=`
    ${T}
    <div class="visitor-dock-main-row">
      <div class="visitor-dock-head">
        ${rt(s.avatarUrl,De(s.avatarEmoji,s.name),"visitor-avatar-pill")}
        <div class="visitor-meta-col">
          <div class="visitor-title-row">
            <strong class="hs-raw">${d(s.name)}</strong>
            <span class="visitor-lv-tag">Lv.${s.level}</span>
            ${S?'<span class="floo-fire-tag">🔥 Đang cháy</span>':""}
          </div>
          <div class="visitor-sub-row">
            <span>🔥 Còn <strong>${o}/${He}</strong> lượt</span>
            <span>•</span>
            <span>Rương Tình Bạn <strong>${n.friendshipTokens}/${ot}</strong></span>
          </div>
        </div>
      </div>
      <div class="visitor-dock-actions">
        ${w.length>1?'<button id="btnVisitorPrevFriend" type="button" class="brass-btn" title="Vườn trước">‹</button>':""}
        <button id="btnVisitorFlooHelp" type="button" class="brass-btn ${v?"gold-cta":""}" ${v?"":"disabled"} title="Chăm giúp toàn thung lũng (-15 phút chờ)">
          ${E}
        </button>
        ${S?'<button id="btnVisitorExtinguish" type="button" class="brass-btn gold-cta" title="Dập lửa giúp hàng xóm">🧯 Dập lửa</button>':""}
        <button id="btnVisitorLike" type="button" class="brass-btn" ${R?"disabled":""} title="Thả tim khen vườn">
          ${R?"✓ Tim":"❤️ +1🍀"}
        </button>
        <button id="btnVisitorLocateGift" type="button" class="brass-btn" ${r?"disabled":""} title="Tìm Giỏ Quà Bí Ẩn">
          ${r?"✓ Quà":"🎁 Quà"}
        </button>
        <button id="btnVisitorLeaveGift" type="button" class="brass-btn" ${(n.dailyMysterySentIds??[]).includes(s.id)?"disabled":""} title="Giấu Rương Quà Bất Ngờ tặng chủ vườn (+2 🍀)">
          ${(n.dailyMysterySentIds??[]).includes(s.id)?"✓ Đã tặng":"🎁 Giấu quà"}
        </button>
        ${(()=>{const A=!!(e.sim.homeStateWhileVisiting??e.sim.state).roadsideStand?.dailyFriendBoughtIds?.includes(s.id),c=e.sim.getNeighborRoadsideOffer(s),f=le(c.itemId),m=c.isRealFriendListing?`Sạp thật của ${s.name}: ${c.qty} ${f.name} (${c.totalSickle} Sickle)`:`Mua ${c.qty} ${f.name} ưu đãi từ Sạp Đầu Ngõ (${c.totalSickle} Sickle)`;return`<button id="btnVisitorBuyStand" type="button" class="brass-btn ${!A&&c.isRealFriendListing?"gold-cta":""}" ${A?"disabled":""} title="${d(m)}">
          ${A?"✓ Sạp":c.isRealFriendListing?`🧺 Sạp (${c.qty})`:"🧺 Sạp"}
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
  `,Ba(t),t.querySelectorAll("[data-floo-jump]").forEach(A=>{A.addEventListener("click",()=>{const c=A.dataset.flooJump;c&&c!==h&&ct(e,c,w)})});const b=`${s.id}:help`;t.querySelector("#btnVisitorFlooHelp")?.addEventListener("click",async()=>{if(t.dataset.flooBusy===b)return;t.dataset.flooBusy=b;const A=t.querySelector("#btnVisitorFlooHelp");A&&(A.disabled=!0);try{let c;if(s.remoteUserId)try{const M=En(n.selectedPresetNoteId),B=await Ge.authoritativeClient.visit({hostUid:s.remoteUserId,help:!0,kind:"water_crop",noteText:M.textVi});typeof B.helpsLeft=="number"&&(c=B.helpsLeft,e.flooHelpsLeft=B.helpsLeft)}catch(M){const B=Bs(M);e.showToast(`${B.icon} ${B.text}`,B.icon),Ot(e,!0),e.refreshAll();return}if(e.sim.getActiveVisitingNeighbor()?.id!==s.id){const M=B=>B.map(q=>q.uid===h?{...q,helped:!0}:q);e.flooDirectoryRows=M(e.flooDirectoryRows),e.flooQueueRows=M(e.flooQueueRows),e.refreshAll();return}const f=e.sim.helpVisitedFlooMemberWholeGarden({serverHelpsLeft:c});if(!f.ok){e.showToast(f.msg,"🤝"),e.refreshAll();return}const m=M=>M.map(B=>B.uid===h?{...B,helped:!0}:B);if(e.flooDirectoryRows=m(e.flooDirectoryRows),e.flooQueueRows=m(e.flooQueueRows),e.refreshAll(),f.helpsLeft>0&&e.flooQueueRows.length>1){const M=Ut(e.flooQueueRows,h,1);M&&M.uid!==h&&xt(M)&&(e.flooAutoAdvanceTimer&&window.clearTimeout(e.flooAutoAdvanceTimer),e.flooAutoAdvanceTimer=window.setTimeout(()=>{e.flooAutoAdvanceTimer=0,e.sim.getActiveVisitingNeighbor()?.id===s.id&&ct(e,M.uid,e.flooQueueRows)},1600))}}finally{t.dataset.flooBusy===b&&delete t.dataset.flooBusy}});const k=`${s.id}:fire`;t.querySelector("#btnVisitorExtinguish")?.addEventListener("click",async()=>{if(t.dataset.flooBusy===k)return;t.dataset.flooBusy=k;const A=t.querySelector("#btnVisitorExtinguish");A&&(A.disabled=!0);try{let c=0;if(s.remoteUserId){const m=await Ge.authoritativeClient.fireOut({hostUid:s.remoteUserId});c=Math.max(0,Math.floor(Number(m?.price||0)))}if(c>0){const m=e.sim.homeStateWhileVisiting??e.sim.state;m.galleons=Math.max(0,m.galleons-c),e.sim.homeStateWhileVisiting&&(e.sim.state.galleons=m.galleons)}s.fireUntilMs=0;const f=m=>m.map(M=>M.uid===h?{...M,fire:null}:M);e.flooDirectoryRows=f(e.flooDirectoryRows),e.flooQueueRows=f(e.flooQueueRows),e.showToast(c>0?`🧯 Đã dập tắt đám cháy giúp thung lũng ${s.name} (-${c} Sickle)!`:`🧯 Đã dập tắt đám cháy giúp thung lũng ${s.name}!`,"🧯"),e.sim.saveToStorage(),e.refreshAll()}catch(c){const f=Bs(c);e.showToast(`${f.icon} ${f.text}`,f.icon),A&&(A.disabled=!1)}finally{t.dataset.flooBusy===k&&delete t.dataset.flooBusy}}),t.querySelector("#btnVisitorLike")?.addEventListener("click",()=>{const A=e.sim.likeVisitedNeighborFarm();A.ok||e.showToast(A.msg,"❤️"),e.refreshAll()}),t.querySelector("#btnVisitorLocateGift")?.addEventListener("click",()=>{r||(e.rideCamUid=null,e.onCameraJump?.(),we(e.cam,s.mysteryGiftGx+.5,s.mysteryGiftGy+.5),e.showToast("🎁 Giỏ Quà Bí Ẩn đang lấp lánh tại đây — nhấp trực tiếp vào hộp quà để nhận +1 🍀!","🎁"))}),t.querySelector("#btnVisitorCoopBook")?.addEventListener("click",()=>{Ho(e,"friends",s.id)}),t.querySelector("#btnVisitorPrevFriend")?.addEventListener("click",()=>{const A=Ut(w,h,-1);A&&A.uid!==h&&ct(e,A.uid,w)}),t.querySelector("#btnVisitorNextFriend")?.addEventListener("click",()=>{if(w.length>1){const c=Ut(w,h,1);if(c&&c.uid!==h){ct(e,c.uid,w);return}}const A=e.sim.cycleNextNeighborVisit();A.ok&&typeof A.focusGx=="number"&&typeof A.focusGy=="number"&&(e.rideCamUid=null,e.onCameraJump?.(),we(e.cam,A.focusGx,A.focusGy)),e.refreshAll()}),t.querySelector("#btnVisitorReturnHome")?.addEventListener("click",()=>{ys(e)});const _=`${s.id}:stand`;t.querySelector("#btnVisitorBuyStand")?.addEventListener("click",()=>{if(t.dataset.flooBusy===_)return;const A=t.querySelector("#btnVisitorBuyStand"),c=e.sim.getNeighborRoadsideOffer(s);if(s.remoteUserId&&c.isRealFriendListing&&typeof c.slotIndex=="number"){const m=e.sim.homeStateWhileVisiting??e.sim.state;if(!m.sandboxMode&&m.galleons<c.totalSickle){e.showToast(`Cần ${c.totalSickle.toLocaleString("vi-VN")} Sickle để mua Quầy Ven Đường này!`,"🧺");return}const M=e.sim.getBarnTotalUsed(),B=m.farmBarn?.capacity??60;if(M+c.qty>B){e.showToast(`Kho Đỏ cần còn trống ít nhất ${c.qty} ô trước khi mua!`,"🧺");return}const q=c.slotIndex;t.dataset.flooBusy=_,A&&(A.disabled=!0);const z=`stand_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;Ge.authoritativeClient.buyRoadsideStand({hostUid:s.remoteUserId,slotIndex:q,itemId:c.itemId,qty:c.qty,totalSickle:c.totalSickle,requestId:z}).then(V=>{if(V.status==="refused"){Ns(s,q,"Bạn HPVN"),e.showToast(`🧺 ${V.msg}`,"🧺"),e.refreshAll();return}if(V.status!=="ok"){e.showToast("🧺 Không thể kết nối máy chủ HPVN để xác thực giao dịch Quầy Ven Đường!","🧺"),e.refreshAll();return}if(e.sim.getActiveVisitingNeighbor()?.id!==s.id){Ns(s,q,"Bạn HPVN"),e.refreshAll();return}const u=e.sim.buyVisitedNeighborRoadsideOffer({atomicServerVerified:!0,expectedSlotIndex:q});u.ok?ja():e.showToast(u.msg,"🧺"),e.refreshAll()}).finally(()=>{t.dataset.flooBusy===_&&delete t.dataset.flooBusy});return}const f=e.sim.buyVisitedNeighborRoadsideOffer();f.ok||e.showToast(f.msg,"🧺"),e.refreshAll()}),t.querySelector("#btnVisitorLeaveGift")?.addEventListener("click",()=>{const A=e.sim.leaveMysteryGiftForNeighbor();A.ok||e.showToast(A.msg,"🎁"),e.refreshAll()})}function me(e){const t=e.root.querySelector("#neighborDialogContent");if(!t)return;const i=t.dataset.activeNbTab??"",s=dt(t),n=e.sim.ensureNeighborSocial(),a=e.sim.getActiveVisitingNeighbor(),p=e.sim.getActiveHonorGardenTour(),o=Date.now(),l=Ts(e),g=n.playerDisplayName?.trim()||e.sim.state.parkName?.trim()||"Phù Thủy Hang Sóc",S=Math.min(He,Math.max(0,n.dailyGardenHelpsCount??0)),v=Math.max(0,He-S),R=Math.max(0,vt-n.dailyRescuesGivenIds.length),r=Math.max(0,vt-n.dailyRescuesReceivedCount),y=Math.max(0,is-n.dailyOwlHelpRequestedCount),L=n.friendshipTokens>=ot,H=Math.min(100,Math.round(n.friendshipTokens/ot*100)),w=n.playerMinigameSos&&!n.playerMinigameSos.claimed?n.playerMinigameSos:null,h=e.sim.state.level>=it||e.sim.state.sandboxMode||e.sim.isHeadmasterPreview,T=`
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
  `;let E="";if(e.activeNeighborTab==="friends"){const c=[];(n.homeVisitorGifts?.length??0)>0&&c.push(`
        <div class="nb-alert-banner ready">
          <span>🎁 <strong>${n.homeVisitorGifts.length} Rương Quà Bạn Bè</strong> tại sân</span>
          <button id="btnNbClaimVisitorGift" type="button" class="brass-btn gold-cta nb-mini-cta">Mở quà</button>
        </div>
      `),n.homeLanternMarks.length>0&&c.push(`
        <div class="nb-alert-banner ready">
          <span>🏮 <strong>${n.homeLanternMarks.length} Đèn Lồng</strong> tại vườn</span>
          <button id="btnNbClaimAllLanterns" type="button" class="brass-btn gold-cta nb-mini-cta">Nhận +${n.homeLanternMarks.length} 🍀</button>
        </div>
      `);const f=`
      <section class="floo-identity-card">
        <div class="floo-identity-main">
          ${rt(n.playerAvatarUrl,ms[l],"floo-identity-avatar")}
          <div class="floo-identity-fields">
            <strong class="hs-card-title hs-raw">${d(g)}</strong>
            <div class="floo-identity-badges">
              <span class="nb-badge-pill">Lv.${e.sim.state.level}</span>
              <span class="nb-badge-pill house">${Rt[l]}</span>
              <span class="floo-verified-tag">HPVN</span>
            </div>
          </div>
        </div>
      </section>
    `;let m="";if(h){const B=qt(e.flooDirectoryRows,o),q=B.filter($=>xt($,o)).length,z=[...e.flooHelpersToday,...n.homeLanternMarks.map($=>({uid:$.helperId,name:$.helperName,avatarEmoji:$.helperEmoji,avatarUrl:$.helperAvatarUrl,at:$.createdAt}))],V=Array.from(new Map(z.map($=>[$.uid||$.name,$])).values()),u=V.length>0?`
            <div class="floo-helpers-strip">
              <div class="floo-helpers-avatars">
                ${V.slice(0,6).map($=>rt($.avatarUrl,De($.avatarEmoji,$.name),"floo-helper-chip")).join("")}
              </div>
              <div class="floo-helpers-text">
                <strong>${d(Bn(V))}</strong> đã giúp · −${V.length*15} phút
              </div>
            </div>
          `:"",D=B.length>0?`
            <div class="floo-portal-grid" role="list">
              ${B.map($=>{const F=!!($.fire&&$.fire.until>o),O=xt($,o),G=a?.remoteUserId===$.uid||a?.id===`player_${$.uid}`,U=F?"🔥 Đang cháy":$.helped?"✓ Đã giúp":$.growing>0?`🌱 ${$.growing} mẻ`:"🌿 Yên bình";return`
                    <button
                      type="button"
                      role="listitem"
                      class="floo-portal-tile ${F?"is-fire":""} ${O?"is-helpable":""} ${$.helped?"is-helped":""} ${G?"is-visiting":""}"
                      data-floo-portal="${d($.uid)}"
                    >
                      <div class="floo-portal-ring">
                        ${rt($.avatarUrl,De($.avatarEmoji,$.username),"floo-portal-avatar")}
                        ${F?'<span class="floo-portal-fire-badge" aria-hidden="true">🔥</span>':""}
                        <span class="floo-portal-lv">Lv.${$.level}</span>
                      </div>
                      <strong class="floo-portal-name hs-raw">${d($.username)}</strong>
                      <span class="floo-portal-park">${d(($.house?ms[$.house]:"")||"🪄")} ${d($.parkName||"")}</span>
                      <span class="floo-portal-status">${U}</span>
                    </button>
                  `}).join("")}
            </div>
          `:`
            <div class="nb-panel-card">
              ${e.flooLoading?"Đang kết nối Cổng Floo…":"Chưa có vườn trực tuyến."}
            </div>
          `,C=n.neighbors.filter($=>$.owlHelpCrates.some(F=>!F.fulfilledByPlayerToday)||!!($.minigameSos&&!$.minigameSos.rescuedToday)),P=C.length>0?`
            <section class="floo-coop-board">
              <h3 class="nb-section-title">Tương trợ</h3>
              <div class="nb-friends-list">
                ${C.slice(0,6).map($=>{const F=e.sim.canRescueNeighborMinigame($.id),O=$.minigameSos,G=O?Hn(O.kind):null,U=!!(O&&(O.rescuedToday||n.dailyRescuesGivenIds.includes($.id))),x=$.owlHelpCrates.filter(I=>!I.fulfilledByPlayerToday).map(I=>{const j=le(I.itemId),K=e.sim.getFarmItemCount(I.itemId),Q=e.sim.state.sandboxMode||K>=I.qty;return`
                          <div class="nb-crate-item">
                            <img src="${j.iconSrc}" alt="${d(j.name)}" class="nb-crate-icon" />
                            <div class="nb-crate-info">
                              <div class="nb-crate-title">${I.qty} ${d(j.name)} <span class="nb-crate-stock">(${e.sim.state.sandboxMode?"∞":K}/${I.qty})</span></div>
                              <div class="nb-crate-rew">+${I.rewardTokens} 🍀 · +${I.rewardSickle} Sickle</div>
                            </div>
                            <button type="button" class="brass-btn ${Q?"gold-cta":""} nb-mini-cta" data-nb-crate="${d($.id)}|${d(I.id)}" ${Q?"":"disabled"}>Đóng giúp</button>
                          </div>
                        `}).join(""),N=O&&G&&!U?`
                          <div class="nb-coop-section sos">
                            <div class="nb-sos-row">
                              <div class="nb-sos-info">
                                <div class="nb-sos-title">${G.icon} ${d(G.nameVi)} · <strong>Màn ${O.stage}</strong></div>
                              </div>
                              <button type="button" class="brass-btn gold-cta nb-mini-cta" data-nb-rescue="${d($.id)}" ${F.ok?"":"disabled"}>Cứu hộ</button>
                            </div>
                          </div>
                        `:"";return`
                      <article class="nb-friend-card ${e.focusedNeighborId===$.id?"focused":""}" data-neighbor-card="${d($.id)}">
                        <div class="nb-card-head">
                          ${rt($.avatarUrl,De($.avatarEmoji,$.name),"nb-avatar-circle")}
                          <div class="nb-head-info">
                            <div class="nb-name-row">
                              <strong class="nb-friend-name hs-raw">${d($.name)}</strong>
                              <span class="nb-badge-pill">Lv.${$.level}</span>
                              <span class="nb-badge-pill house">${Rt[$.house]}</span>
                            </div>
                          </div>
                          <button type="button" class="brass-btn nb-mini-cta" data-nb-visit="${d($.id)}">Bay tới</button>
                        </div>
                        ${x?`<div class="nb-coop-section"><div class="nb-crate-list">${x}</div></div>`:""}
                        ${N}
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
                Giúp vườn: ${v}/${He} · ${q} vườn chờ (−15p)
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
          ${u}
        </section>
        ${D}
        ${P}
      `}else{const B=Math.min(100,Math.round(e.sim.state.level/it*100));m=`
        <section class="floo-hearth-hero is-locked">
          <div class="floo-hearth-head">
            <div class="floo-hearth-flame" aria-hidden="true">🔥</div>
            <div class="floo-hearth-copy">
              <h3 class="floo-hearth-title">Cổng Floo Cộng Đồng · Mở Cấp ${it}</h3>
              <div class="floo-hearth-sub">
                Cấp ${e.sim.state.level}/${it} · Tự kết nối vườn thành viên HPVN
              </div>
              <div class="quest-bar floo-lv-bar">
                <div class="quest-bar-fill" style="width:${B}%"></div>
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
          ${qn.map(B=>{const q=p?.id===B.id;return`
              <article class="honor-garden-card ${q?"visiting":""}">
                <div class="honor-garden-top">
                  <span class="honor-garden-emoji" aria-hidden="true">${d(De(B.avatarEmoji,B.ownerName))}</span>
                  <div class="honor-garden-meta">
                    <strong class="honor-garden-title">${d(B.titleVi)}</strong>
                    <span class="honor-garden-owner"><span class="hs-raw">${d(B.ownerName)}</span> · Lv.${B.level} · ${Rt[B.house]}</span>
                  </div>
                </div>
                <div class="honor-garden-foot">
                  <span class="nb-badge-pill">${d(ta[B.weather]??B.weather)} · ${d(ta[B.atmosphere]??B.atmosphere)}</span>
                  ${q?'<button type="button" id="btnNbExitCurrentVisit" class="brass-btn visitor-home-cta nb-mini-cta">Về vườn</button>':`<button type="button" class="brass-btn gold-cta nb-mini-cta" data-honor-tour="${d(B.id)}">Tham quan</button>`}
                </div>
              </article>
            `}).join("")}
        </div>
      </section>
    `;E=`
      ${c.join("")}
      ${f}
      ${h?`${m}${M}`:`${M}${m}`}
    `}else if(e.activeNeighborTab==="postcard"){const c=bs(e),f=Wa(c),m=n.postcardTheme||"classic_burrow",M=Object.keys(Us).map(B=>{const q=Us[B],z=B===m;return`<button type="button" data-postcard-theme="${B}" data-active="${z}" aria-pressed="${z}" class="brass-btn ${z?"gold-cta":""}" style="font-size:12px;padding:4px 10px;">${q.badgeVi} · ${d(q.labelVi)}</button>`}).join("");E=`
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
        <div class="floo-postcard-caption">${d(f)}</div>
        <div class="floo-postcard-actions">
          <button id="btnPostcardShareFloo" type="button" class="brass-btn gold-cta">
            Chia sẻ lên Floo
          </button>
        </div>
      </section>
    `}else if(e.activeNeighborTab==="chest"){const c=n.playerOwlHelpRequests.length>0?n.playerOwlHelpRequests.map(f=>{const m=le(f.itemId);return`
                <div class="nb-crate-item ${f.fulfilledAt?"done":""}">
                  <img src="${m.iconSrc}" alt="${d(m.name)}" class="nb-crate-icon" />
                  <div class="nb-crate-info">
                    <div class="nb-crate-title">${f.qty} ${d(m.name)}</div>
                    <div class="nb-crate-rew">${f.fulfilledAt?`✓ ${d(f.helperEmoji??"🦉")} <span class="hs-raw">${d(f.helperName??"Bạn HPVN")}</span>`:"Đang chờ bạn giúp"}</div>
                  </div>
                </div>
              `}).join(""):'<div class="floo-muted-note">Chưa có đơn nhờ giúp.</div>';E=`
      <div class="nb-chest-grid">
        <section class="nb-panel-card highlight">
          <h3 class="nb-section-title">Rương Tình Bạn (${n.friendshipTokens}/${ot})</h3>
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
              Mở rương (🍀 ${ot})
            </button>
          </div>
        </section>

        <section class="nb-panel-card">
          ${(()=>{const f=e.sim.ensureCoopSupplyCrate(),m=e.sim.getNeighborhoodCoopSummary(),M=Math.min(100,Math.round(m.totalPoints/500*100)),q=["ottery_wheat","honey_carrot","garden_pumpkin","burrow_apple","cinnamon_apple_pie","farm_egg_wool"].map(u=>{const D=e.sim.getFarmItemCount(u),C=(e.sim.state.sandboxMode||D>=2)&&(e.sim.state.sandboxMode||f.playerContributedToday<js),P=le(u);return`<button type="button" data-coop-contrib="${u}" ${C?"":"disabled"} class="brass-btn ${C?"gold-cta":""}" style="font-size:12px;padding:4px 8px;">Góp 2 ${d(P.name)} (${e.sim.state.sandboxMode?"∞":D})</button>`}).join(""),z=Bi.map(u=>{const D=f.claimedMilestones.includes(u.step),C=!D&&(e.sim.state.sandboxMode||m.totalPoints>=u.target);return`<button type="button" data-coop-milestone="${u.step}" ${C?"":"disabled"} class="brass-btn ${C?"gold-cta":""}" style="font-size:12px;padding:4px 8px;">${D?`✓ Mốc ${u.step}`:`🎁 Mốc ${u.step} (${u.target}đ)`}</button>`}).join(""),V=m.syncedContributors.length>0?`<div class="hs-coop-roster">
                    <span class="hs-coop-roster-label">${m.isServerAuthoritative?`✨ Quỹ Liên Minh HPVN (+${m.syncedFriendPoints}đ):`:`🔥 Bạn Floo tuần này (+${m.syncedFriendPoints}đ):`}</span>
                    ${m.syncedContributors.slice(0,6).map(u=>`<span class="hs-coop-chip">${d(De(u.avatarEmoji||"🦉",u.displayName))} <span class="hs-raw">${d(u.displayName)}</span> +${u.points}đ</span>`).join("")}
                  </div>`:'<div class="hs-coop-roster is-empty">Ghé thăm vườn bạn qua Cổng Floo để cộng dồn điểm Kiện Hàng tuần này cùng xóm!</div>';return`
              <h3 class="nb-section-title">Kiện Hàng Tương Trợ Chung (${m.totalPoints}/500)</h3>
              <div class="quest-bar floo-lv-bar">
                <div class="quest-bar-fill" style="width:${M}%"></div>
              </div>
              <div style="font-size:12px;color:var(--ink-soft);margin:4px 0 6px;">
                Đã góp hôm nay: ${f.playerContributedToday}/${js} lượt · Vườn nhà ${m.localPoints}đ${m.syncedFriendPoints>0?` + Bạn Floo ${m.syncedFriendPoints}đ`:""}
              </div>
              ${V}
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">${z}</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">${q}</div>
            `})()}
        </section>

        <section class="nb-panel-card">
          <h3 class="nb-section-title">SOS &amp; Đơn Cú</h3>
          <div class="floo-sos-wrap">
            ${w?`
                  <div class="nb-alert-banner ${w.rescuedAt?"ready":""}">
                    <span>${w.rescuedAt?`<strong>${d(w.rescuerEmoji??"🦉")} ${d(w.rescuerName??"Bạn HPVN")}</strong> đã cứu <strong>Màn ${w.stage}</strong>`:`Đang gọi cứu <strong>Màn ${w.stage}</strong>`}</span>
                    ${w.rescuedAt?'<button id="btnNbClaimMySos" type="button" class="brass-btn gold-cta nb-mini-cta">Nhận</button>':""}
                  </div>
                `:`<div class="floo-muted-note">Cứu hộ: ${R}/${vt} · Nhận cứu: ${r}/${vt}</div>`}
          </div>
          <div>
            <div class="floo-sub-heading">Đơn Cú nhờ bạn (${y}/${is})</div>
            <div class="nb-crate-list">${c}</div>
          </div>
        </section>

        <section class="nb-panel-card">
          <h3 class="nb-section-title">Lời nhắn thăm vườn</h3>
          <div class="nb-preset-notes">
            ${Pn.map(f=>{const m=f.id===n.selectedPresetNoteId;return`
                <button type="button" data-nb-note="${f.id}" data-active="${m}" aria-pressed="${m}" class="brass-btn nb-note-btn">
                  ${f.emoji} ${d(f.shortVi)}
                </button>
              `}).join("")}
          </div>
        </section>
      </div>
    `}else E=`<div class="nb-log-list">${n.activityLog.length>0?n.activityLog.map(f=>{const m=new Date(f.timestamp),M=String(m.getHours()).padStart(2,"0"),B=String(m.getMinutes()).padStart(2,"0");return`
                <div class="nb-log-row">
                  <span class="nb-log-icon" aria-hidden="true">${d(f.icon)}</span>
                  <span class="nb-log-msg">${d(f.textVi)}</span>
                  <span class="nb-log-time">${M}:${B}</span>
                </div>
              `}).join(""):'<div class="nb-panel-card">Chưa có lưu bút.</div>'}</div>`;t.innerHTML=`
    ${T}
    ${E}
  `,t.dataset.activeNbTab=e.activeNeighborTab,Ye(t,s,!!(i&&i!==e.activeNeighborTab)),Ba(t);const b=t.querySelector("#flooPostcardCanvas");if(b){const c=bs(e);na().then(()=>ia(e.gameCanvas,c,b))}if(t.querySelectorAll("[data-nbtab]").forEach(c=>{c.addEventListener("click",()=>{e.activeNeighborTab=c.dataset.nbtab,me(e)})}),t.querySelector("#btnFlooOpenPostcardTab")?.addEventListener("click",()=>{e.activeNeighborTab="postcard",me(e)}),t.querySelector("#btnFlooQuickInvite")?.addEventListener("click",()=>{us(e),me(e)}),t.querySelector("#btnPostcardShareFloo")?.addEventListener("click",()=>{us(e),me(e)}),t.querySelectorAll("[data-postcard-theme]").forEach(c=>{c.addEventListener("click",()=>{const f=c.dataset.postcardTheme;e.sim.setPostcardFrameTheme(f),me(e)})}),t.querySelector("#btnNbClaimVisitorGift")?.addEventListener("click",()=>{const c=e.sim.claimHomeVisitorMysteryGift();c.ok||e.showToast(c.msg,"🎁"),e.refreshAll(),me(e)}),e.activeNeighborTab==="chest"){const c=e.sim.ensureCoopSupplyCrate().weekKey,f=Number(t.dataset.coopSyncedAt??0);Date.now()-f>3e4&&(t.dataset.coopSyncedAt=String(Date.now()),Ge.authoritativeClient.fetchCoopCrate({weekKey:c}).then(m=>{if(m.status!=="ok")return;Ws({weekKey:m.weekKey,totalPoints:m.totalPoints,contributors:m.contributors,syncedAt:Date.now()}),e.root.querySelector("#neighborDialog")?.open&&e.activeNeighborTab==="chest"&&me(e)}))}t.querySelectorAll("[data-coop-contrib]").forEach(c=>{c.addEventListener("click",()=>{const f=c.dataset.coopContrib,m=e.sim.contributeToCoopSupplyCrate(f,2);if(e.showToast(m.msg,m.ok?"📦":"🧺"),m.ok&&m.addedPoints>0){const M=e.sim.ensureCoopSupplyCrate().weekKey,B=`coop_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;Ge.authoritativeClient.contributeCoopCrate({weekKey:M,itemId:f,qty:2,points:m.addedPoints,requestId:B}).then(q=>{if(q.status!=="ok")return;Ws({weekKey:q.weekKey,totalPoints:q.totalPoints,contributors:q.contributors,syncedAt:Date.now()}),e.root.querySelector("#neighborDialog")?.open&&e.activeNeighborTab==="chest"&&me(e)})}e.refreshAll(),me(e)})}),t.querySelectorAll("[data-coop-milestone]").forEach(c=>{c.addEventListener("click",()=>{const f=Number(c.dataset.coopMilestone),m=e.sim.claimCoopCrateMilestone(f);e.showToast(m.msg,m.ok?"🎁":"📦"),e.refreshAll(),me(e)})}),t.querySelector("#frmFlooIdentityName")?.addEventListener("submit",c=>{c.preventDefault();const m=(t.querySelector("#inpFlooDisplayName")?.value??"").trim().slice(0,32);m&&(n.playerDisplayName=m,e.sim.saveToStorage(),Ot(e,!0),e.showToast(`🔥 Đã cập nhật biệt danh Cổng Floo: "${m}"!`,"🔥"),me(e))}),t.querySelector("#btnFlooRefreshDir")?.addEventListener("click",()=>{Ot(e,!0)}),t.querySelector("#btnFlooQuickJump")?.addEventListener("click",()=>{const c=qt(e.flooDirectoryRows,Date.now());c.length>0&&ct(e,c[0].uid,c)}),t.querySelectorAll("[data-floo-portal]").forEach(c=>{c.addEventListener("click",()=>{const f=c.dataset.flooPortal;if(!f)return;const m=qt(e.flooDirectoryRows,Date.now());ct(e,f,m)})}),t.querySelectorAll("[data-honor-tour]").forEach(c=>{c.addEventListener("click",()=>{const f=c.dataset.honorTour;f&&Cs(e,f)})});const _=()=>{const c=e.sim.openFriendshipChest();c.ok||e.showToast(c.msg,"🍀"),e.refreshAll(),me(e)};t.querySelector("#btnNbQuickOpenChest")?.addEventListener("click",_),t.querySelector("#btnNbOpenFriendshipChest")?.addEventListener("click",_);const A=e.root.querySelector("#btnNbOpenFriendsLeaderboard");A&&(A.onclick=()=>{e.sim.audio.playClick(),e.openLeaderboardDialog(void 0,"overall")}),t.querySelectorAll("#btnNbClaimMySos").forEach(c=>{c.addEventListener("click",()=>{const f=e.sim.claimPlayerMinigameSosRescue();f.ok||e.showToast(f.msg,"⚠️"),e.refreshAll(),me(e)})}),t.querySelector("#btnNbClaimAllLanterns")?.addEventListener("click",()=>{const c=[...e.sim.ensureNeighborSocial().homeLanternMarks];for(const f of c)e.sim.claimHomeLanternMark(f.id);e.refreshAll(),me(e)}),t.querySelectorAll("[data-nb-visit]").forEach(c=>{c.addEventListener("click",()=>{const f=c.dataset.nbVisit;f&&Po(e,f)})}),t.querySelector("#btnNbExitCurrentVisit")?.addEventListener("click",()=>{e.root.querySelector("#neighborDialog")?.close(),ys(e)}),t.querySelectorAll("[data-nb-crate]").forEach(c=>{c.addEventListener("click",()=>{const f=c.dataset.nbCrate??"",[m,M]=f.split("|");if(!m||!M)return;const B=e.sim.fulfillNeighborOwlCrate(m,M);B.ok||e.showToast(B.msg,"🧺"),e.refreshAll(),me(e)})}),t.querySelectorAll("[data-nb-rescue]").forEach(c=>{c.addEventListener("click",()=>{const f=c.dataset.nbRescue;if(!f)return;const m=e.sim.canRescueNeighborMinigame(f);if(!m.ok||!m.neighbor||!m.sos){e.showToast(m.reason??"Không thể giải cứu màn này lúc này!","🦉");return}qo(e,{neighborId:m.neighbor.id,neighborName:m.neighbor.name,neighborEmoji:m.neighbor.avatarEmoji,kind:m.sos.kind,stage:m.sos.stage})})}),t.querySelectorAll("[data-nb-note]").forEach(c=>{c.addEventListener("click",()=>{const f=c.dataset.nbNote;f&&(e.sim.setNeighborPresetNote(f),e.showToast("Đã cập nhật lời chúc treo Đèn Lồng Cú Đưa Thư!","🏮"),me(e))})})}function Et(e){const t=e.sim.getTutorialWorldTarget();if(!t)return;e.cam.zoom<.85&&(e.cam.zoom=.98);const s=e.seedTrayOpen||e.pastureTrayOpen||e.buildSheetOpen||!!e.activeCategory?-.35:e.tutorialMinimized?0:.95;we(e.cam,t.gx+t.bw*.5+s,t.gy+t.bh*.5+s),e.onCameraJump?.()}function Do(e){const t=e.sim.getCurrentTutorialStep();if(!t)return{el:null,label:""};if(t.id==="harvest_wheat")return!e.sim.getTutorialWorldTarget()?{el:e.root.querySelector("#btnOpenSeedSilo"),label:"👇 Đặt ruộng"}:{el:null,label:""};if(t.id==="sow_and_merge_plot")return e.activeSeedCropId?{el:null,label:""}:e.seedTrayOpen?{el:e.root.querySelector('[data-seed-brush="english_rose"]:not([disabled])')??e.root.querySelector("[data-seed-brush]:not([disabled])"),label:"🌸 Chọn Hoa"}:{el:e.root.querySelector("#btnOpenSeedSilo"),label:"🌱 Kho Hạt"};if(t.id==="pasture_harvest_and_stock"){const i=Date.now();return e.sim.state.buildings.some(n=>J(n.itemId)?.isAnimalPasturePlot&&n.pastureAnimalId&&n.pastureReadyAt&&i>=n.pastureReadyAt)&&!e.sim.state.tutorial?.pastureHarvestedInStep3?{el:null,label:""}:e.activePastureAnimalId?{el:null,label:""}:e.pastureTrayOpen?{el:e.root.querySelector('[data-pasture-brush="ottery_sheep"]:not([disabled])')??e.root.querySelector('[data-pasture-brush="burrow_hen"]:not([disabled])'),label:"🐾 Chọn thú"}:{el:e.root.querySelector("#btnOpenPastureTray"),label:"🐾 Chăn Thả"}}if(t.id==="seed_quiz_or_buy")return e.seedTrayOpen?{el:e.root.querySelector("#btnSeedTrayOpenQuiz"),label:"🪄 Nhận 0 Sickle"}:{el:e.root.querySelector("#btnTutorialPrimaryCta"),label:"🪄 Thần Chú"};if(t.id==="earn_magic_star")return{el:e.root.querySelector("#btnCornerPlayPuzzle"),label:"🍓 Chơi!"};if(t.id==="build_and_owl_order"){if(e.selectedCatalogItem)return{el:null,label:""};if(e.buildSheetOpen||e.activeCategory){const i=e.root.querySelector('[data-item-id="burrow_house_canon"]')??e.root.querySelector('[data-item-id="molly_apple_bakery"]');if(i)return{el:i,label:"✨ Chọn dựng!"}}return e.sim.getReadyOwlOrdersCount()>0?{el:e.root.querySelector("#btnOpenQuests"),label:"🦉 Giao Đơn!"}:{el:e.root.querySelector("#btnToggleBuildDock"),label:"🔨 Xây Dựng"}}return{el:null,label:""}}function sa(e){const t=e.root.querySelector("#tutorialHudSpotlight"),i=e.root.querySelector("#tutorialHudSpotlightLabel");if(e.root.querySelectorAll('[data-tutorial-anchor="true"]').forEach(g=>g.removeAttribute("data-tutorial-anchor")),!t)return;const s=!!document.querySelector("dialog[open]");if(e.photoModeActive||s||!e.sim.isTutorialActive()){t.classList.add("hidden");return}const{el:n,label:a}=Do(e);if(!n||n.id==="btnTutorialPrimaryCta"){t.classList.add("hidden");return}const p=n.getBoundingClientRect();if(p.width<8||p.height<8){t.classList.add("hidden");return}const o=!!n.closest("#seedBrushTray, #pastureBrushTray, #visitorDockBar");o||n.setAttribute("data-tutorial-anchor","true"),t.classList.toggle("use-css-anchor",!o);const l=6;t.style.setProperty("--spot-left",`${Math.round(p.left-l)}px`),t.style.setProperty("--spot-top",`${Math.round(p.top-l)}px`),t.style.setProperty("--spot-w",`${Math.round(p.width+l*2)}px`),t.style.setProperty("--spot-h",`${Math.round(p.height+l*2)}px`),t.classList.toggle("pill-below",p.top<110),i&&(i.textContent=a||"👇 Bấm"),t.classList.remove("hidden")}function Ha(){return typeof HTMLElement<"u"&&Object.prototype.hasOwnProperty.call(HTMLElement.prototype,"popover")&&typeof HTMLElement.prototype.showPopover=="function"}function Ro(e,t){if(Ha())try{t.matches(":popover-open")&&t.hidePopover()}catch{}t.classList.remove("is-legacy-open")}function No(e,t){if(Ha())try{t.matches(":popover-open")||t.showPopover();return}catch{}t.classList.add("is-legacy-open")}function Ft(e){const t=e.root.querySelector("#tutorialCoachCard");if(!t)return;const i=!!document.querySelector("dialog[open]"),s=e.manageMenuOpen||e.weatherPopoverOpen,n=e.sim.getCurrentTutorialStep();if(e.photoModeActive||i||s||!n){Ro(e,t),sa(e);return}e.sim.state.tutorial&&typeof e.sim.state.tutorial.minimized=="boolean"&&(e.tutorialMinimized=e.sim.state.tutorial.minimized);const a=e.seedTrayOpen||e.pastureTrayOpen||e.buildSheetOpen||!!e.activeCategory||!!e.selectedCatalogItem;t.classList.toggle("docked-top",a),t.classList.toggle("is-minimized",e.tutorialMinimized);const p=e.sim.getReadyOwlOrdersCount(),o=`${n.index}:${n.id}:${e.tutorialMinimized?1:0}:${a?1:0}:${p}`;if(e.lastRenderedTutorialSig!==o){e.lastRenderedTutorialSig=o;const g=Ps.map(S=>`<span class="tutorial-step-dot ${S.index<n.index?"done":S.index===n.index?"current":"upcoming"}" aria-hidden="true"></span>`).join("");if(e.tutorialMinimized)t.innerHTML=`
          <div class="tutorial-mini-bar">
            <img src="/game/trang-trai-hang-soc/sprites/${n.pose}.webp" alt="" class="tutorial-mini-avatar" />
            <div class="tutorial-mini-info">
              <h2 id="tutorialCoachTitle" class="tutorial-mini-title">${d(n.title)}</h2>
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
        `;else{const S=n.id==="earn_magic_star"?'<button id="btnTutorialSecondaryCta" type="button" class="brass-btn">5 Môn</button>':n.id==="build_and_owl_order"?`<button id="btnTutorialSecondaryCta" type="button" class="brass-btn">${p>0?"Xây":"Đơn Cú"}</button>`:"",v=n.id==="build_and_owl_order"?p>0?"Giao đơn":"Xây dựng":n.ctaLabel;t.innerHTML=`
          <div class="tutorial-portrait-col">
            <img src="/game/trang-trai-hang-soc/sprites/${n.pose}.webp" alt="" class="tutorial-molly-img" />
            <div
              class="tutorial-step-dots"
              role="progressbar"
              aria-valuemin="1"
              aria-valuemax="${Ps.length}"
              aria-valuenow="${n.index+1}"
              aria-label="Tiến độ hướng dẫn Hang Sóc"
            >
              ${g}
            </div>
          </div>
          <div class="tutorial-body-col">
            <div class="tutorial-top-row">
              <div class="tutorial-speaker-pill">${d(n.speakerName)}</div>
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
            <h2 id="tutorialCoachTitle" class="tutorial-coach-title">${d(n.title)}</h2>
            <div class="tutorial-hint-strip">${d(n.hintVi)}</div>
            <div class="tutorial-footer-row">
              <span class="tutorial-reward-pill">Thưởng: ${d(n.rewardLabel)}</span>
              <div class="tutorial-cta-group">
                ${S}
                <button
                  id="btnTutorialPrimaryCta"
                  type="button"
                  data-tutorial-focus
                  class="brass-btn gold-cta tutorial-primary-cta"
                >${d(v)}</button>
              </div>
            </div>
          </div>
        `}t.querySelector("#btnTutorialExpand")?.addEventListener("click",()=>{e.tutorialMinimized=!1,e.sim.ensureTutorialState().minimized=!1,e.sim.saveToStorage(),Ft(e)}),t.querySelector("#btnTutorialMinimize")?.addEventListener("click",()=>{e.tutorialMinimized=!0,e.sim.ensureTutorialState().minimized=!0,e.sim.saveToStorage(),Ft(e)}),t.querySelector("#btnTutorialSkip")?.addEventListener("click",()=>{e.sim.skipTutorial()}),t.querySelector("#btnTutorialSkipMini")?.addEventListener("click",()=>{e.sim.skipTutorial()}),t.querySelector("#btnTutorialPrimaryCta")?.addEventListener("click",()=>{_o(e,n.id)}),t.querySelector("#btnTutorialSecondaryCta")?.addEventListener("click",()=>{n.id==="earn_magic_star"?e.openPuzzleArcadeDialog():n.id==="build_and_owl_order"&&(p>0?(e.closeSeedTray(),e.closePastureTray(),e.buildSheetOpen=!0,e.activeCategory="shop",e.refreshAll()):(e.activeQuestTab="orders",e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()))})}No(e,t);const l=`${n.index}:${n.id}`;e.lastFocusedTutorialStepKey!==l&&(e.lastFocusedTutorialStepKey=l,requestAnimationFrame(()=>{t.querySelector("[data-tutorial-focus]")?.focus({preventScroll:!0})})),sa(e)}function _o(e,t){if(t==="harvest_wheat"){const i=e.sim.getTutorialWorldTarget();if(i)e.tutorialMinimized=!0,e.sim.ensureTutorialState().minimized=!0,e.sim.saveToStorage(),e.cam.zoom=Math.max(e.cam.zoom,1.1),Et(e),e.sim.onBuildingTactile?.(i.uid),Ft(e),e.showToast("Chạm vào ô Lúa Mì chín vàng để gặt!","🌾");else{const s=J("farmland_plot");s&&(e.selectedCatalogItem=s,e.refreshAll())}return}if(t==="sow_and_merge_plot"){Et(e),e.seedFilterMode="flowers",e.openSeedTray("english_rose");return}if(t==="pasture_harvest_and_stock"){const i=Date.now();if(e.sim.state.buildings.some(n=>J(n.itemId)?.isAnimalPasturePlot&&n.pastureAnimalId&&n.pastureReadyAt&&i>=n.pastureReadyAt)&&!e.sim.state.tutorial?.pastureHarvestedInStep3){const n=e.sim.getTutorialWorldTarget();e.tutorialMinimized=!0,e.sim.ensureTutorialState().minimized=!0,e.sim.saveToStorage(),e.cam.zoom=Math.max(e.cam.zoom,1.1),Et(e),n&&e.sim.onBuildingTactile?.(n.uid),Ft(e),e.showToast("Chạm vào ô Đồng Cỏ có trứng để thu hoạch!","🥚")}else Et(e),e.openPastureTray("ottery_sheep");return}if(t==="seed_quiz_or_buy"){e.openSeedQuizDialog("meadow_daisy",null);return}if(t==="earn_magic_star"){e.openMatch3Dialog();return}t==="build_and_owl_order"&&(e.sim.getReadyOwlOrdersCount()>0?(e.activeQuestTab="orders",e.renderQuestDialog(),e.root.querySelector("#questDialog").showModal()):(e.closeSeedTray(),e.closePastureTray(),e.buildSheetOpen=!0,e.activeCategory="shop",e.refreshAll()))}export{ws as $,zi as A,Tt as B,Ze as C,_i as D,Oi as E,va as F,Jo as G,el as H,ha as I,Vi as J,tl as K,Xo as L,Ne as M,sl as N,Sa as O,oo as P,lt as Q,nl as R,lo as S,St as T,il as U,ro as V,ol as W,$a as X,ft as Y,Wi as Z,Ki as _,ji as a,Qi as a0,cs as a1,Xi as a2,al as a3,ee as a4,pl as a5,Co as a6,Aa as a7,Ee as a8,fe as a9,Mo as aa,Jt as ab,ll as ac,te as ad,Me as ae,gl as af,Io as ag,ml as ah,me as ai,Et as aj,Do as ak,sa as al,Ro as am,No as an,Ft as ao,_o as ap,Ba as aq,rt as ar,Yo as b,oe as c,qi as d,d as e,Ho as f,cl as g,Ui as h,dl as i,ps as j,qo as k,Wo as l,Po as m,Cs as n,ct as o,Ko as p,rl as q,Ot as r,Qo as s,Bo as t,so as u,ys as v,Ni as w,Zo as x,Vt as y,ds as z};
