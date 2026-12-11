const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/seedQuizModal-B_gnHRwM.js","assets/minigameViewControls-CiAqPbEV.js","assets/minigameViewControls-Db_rq8re.css","assets/game-data-BsDmp2L0.js","assets/vendor-CRKmi7r_.js","assets/sim-core-C_drRmd2.js","assets/engine-core-BGLoz_ye.js","assets/seedQuizModal-BAAEZ8z7.css","assets/leaderboardModal-Dudukdx7.js","assets/ui-hud-BvLzh5Pn.js","assets/engine-CE2904vo.js","assets/leaderboardModal-DJStrxhy.css","assets/match3Modal--BYUcYOT.js","assets/bonusArcadeBridge-Boc34aQi.js","assets/bonusArcadeBridge-9uIRHzC9.css","assets/match3Modal-EflWF-Sy.css","assets/puzzleArcadeModal-9OA2guIW.js","assets/webgl2WorldRenderer-CJRMn3Z1.js"])))=>i.map(i=>d[i]);
var ea=Object.defineProperty;var ta=(o,t,i)=>t in o?ea(o,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[t]=i;var m=(o,t,i)=>ta(o,typeof t!="symbol"?t+"":t,i);import{_ as Mt}from"./vendor-CRKmi7r_.js";import{F as kt,b as as,f as je,a as Ds,as as $i,at as Di,V as jt,C as gs,ag as it,a1 as Xt,n as Bi,g as ie,av as ps,af as ai,aw as sa,ah as ia,ar as aa,aQ as ms,a6 as na,P as ni,aa as fs,ab as oa,U as oi,M as ri,az as ra,k as li,G as Le}from"./game-data-BsDmp2L0.js";import{h as at,M as la,i as ca,g as St,j as Ke,E as Qt,w as Tt}from"./engine-core-BGLoz_ye.js";import{S as da,I as ha,C as ua,g as ga,i as ci,c as pa}from"./engine-CE2904vo.js";import{bP as ma,bQ as fa,bR as va,bS as ya,bT as ba,bU as wa,bV as Sa,bW as Ta,bX as di,bY as Ma,bZ as xa,b_ as hi,b$ as ka,c0 as Aa,z as Pa,c1 as Ca,c2 as Ia,y as $a,c3 as Da,c4 as Ht,c5 as Ba,c6 as Yt,c7 as Jt,c8 as Ea,c9 as Ha,ca as ui,cb as xs,cc as Ei,cd as La,ce as Bs,cf as gi,cg as Ra,e as Fa,b as _a,ch as Na,ci as ks,cj as pi,ck as Rt,cl as Hi,cm as qa,cn as za,co as Oa,cp as Ua,cq as Va,cr as Wa,cs as Ga,ct as Ka,cu as ja,cv as Xa,cw as Li,b6 as Qa,cx as Ya,cy as Ja,cz as Za,bo as mi,cA as en,cB as tn,cC as fi,cD as sn,cE as vi,cF as an,cG as nn,cH as vs,s as yi,bC as ys,cI as on,E as rn,D as bi,q as ln,cJ as cn,cK as dn,cL as hn,cM as un}from"./sim-core-C_drRmd2.js";import{e as k,l as gn,h as pn,a as mn,u as fn,s as vn,c as yn,p as bn,b as wn,d as ge,f as Sn,q as Tn,g as Mn,i as xn,j as kn,k as An,m as Pn,n as Cn,o as In,r as $n,t as Dn,v as Bn,w as En,x as Hn,y as Ln,z as Rn,A as bs,B as Fn,C as _n,D as Nn,E as qn,F as zn,G as On,H as Un,I as Vn,J as Wn,K as Gn,L as Kn,M as jn,N as Xn,O as Qn,P as Yn,Q as Jn,R as Zn,S as eo,T as to,U as so,V as io,W as ao,X as no,Y as oo,Z as ro,_ as lo,$ as co,a0 as ho,a1 as uo,a2 as go,a3 as po,a4 as mo,a5 as fo,a6 as vo,a7 as yo,a8 as bo,a9 as wo,aa as So,ab as To,ac as Mo,ad as xo,ae as ko,af as Ao,ag as Po,ah as Co,ai as Io,aj as $o,ak as Do,al as Bo,am as Eo,an as Ho,ao as Lo,ap as Ro}from"./ui-hud-BvLzh5Pn.js";const Zt={colorblindMode:"none",fontScale:100,highContrast:!1,volumes:{master:.9,music:.8,sfx:.85,ambience:.75,voice:.95}};function Fo(o,t=typeof document<"u"?document:void 0){if(!t?.documentElement)return;const i=t.documentElement;i.setAttribute("data-colorblind",o.colorblindMode),i.setAttribute("data-font-scale",String(o.fontScale)),i.setAttribute("data-high-contrast",o.highContrast?"true":"false"),i.setAttribute("data-kb-focus",o.keyboardFocusVisible?"true":"false")}function _o(o,t){t.ceiling.setAllVolumes(o.volumes)}const Ri=[{index:0,actionId:"seeds",labelVi:"Túi Hạt Giống",icon:"🌱"},{index:1,actionId:"barn",labelVi:"Kho Nông Sản Đỏ",icon:"🏚️"},{index:2,actionId:"orders",labelVi:"Đơn Hàng Cú",icon:"🦉"},{index:3,actionId:"match3",labelVi:"Bùa Gặt Honeydukes",icon:"🍬"},{index:4,actionId:"arcade",labelVi:"Dò Mìn Phép Thuật",icon:"🧨"},{index:5,actionId:"seedquiz",labelVi:"Học Viện Thần Chú",icon:"🪄"},{index:6,actionId:"neighbors",labelVi:"Sổ Hàng Xóm",icon:"🏡"},{index:7,actionId:"feast",labelVi:"Đại Tiệc Mùa Gặt",icon:"🥧"}],No=.18;function es(o,t=No){if(!Number.isFinite(o)||Math.abs(o)<t)return 0;const i=o<0?-1:1,n=(Math.abs(o)-t)/Math.max(.001,1-t);return Number((i*Math.min(1,n)).toFixed(3))}function qo(o,t){if(Math.hypot(o,t)<.35)return null;let n=Math.atan2(t,o);n<0&&(n+=Math.PI*2);const l=Math.PI*2/8,h=(n+l*.5)%(Math.PI*2);return Math.floor(h/l)%8}class zo{constructor(){m(this,"prevConfirm",!1);m(this,"prevCancel",!1);m(this,"prevDpadUp",!1);m(this,"prevDpadDown",!1);m(this,"prevDpadLeft",!1);m(this,"prevDpadRight",!1)}poll(t){let i=t??null;if(!i&&typeof navigator<"u"&&typeof navigator.getGamepads=="function"){const H=navigator.getGamepads();for(const q of H)if(q&&q.connected){i=q;break}}if(!i)return this.prevConfirm=!1,this.prevCancel=!1,this.prevDpadUp=!1,this.prevDpadDown=!1,this.prevDpadLeft=!1,this.prevDpadRight=!1,{connected:!1,panDx:0,panDy:0,cursorStepGx:0,cursorStepGy:0,radialOpen:!1,radialSliceIndex:null,radialActionId:null,confirmJustPressed:!1,cancelJustPressed:!1};const n=es(i.axes[0]??0),l=es(i.axes[1]??0),h=es(i.axes[2]??0),p=es(i.axes[3]??0),s=!!i.buttons[0]?.pressed,g=!!i.buttons[1]?.pressed,c=!!i.buttons[4]?.pressed,d=!!i.buttons[12]?.pressed,e=!!i.buttons[13]?.pressed,B=!!i.buttons[14]?.pressed,$=!!i.buttons[15]?.pressed,P=s&&!this.prevConfirm,N=g&&!this.prevCancel,Q=($&&!this.prevDpadRight?1:0)-(B&&!this.prevDpadLeft?1:0),J=(e&&!this.prevDpadDown?1:0)-(d&&!this.prevDpadUp?1:0);this.prevConfirm=s,this.prevCancel=g,this.prevDpadUp=d,this.prevDpadDown=e,this.prevDpadLeft=B,this.prevDpadRight=$;const ee=c,ae=ee?qo(Math.abs(h)>0?h:n,Math.abs(p)>0?p:l):null,ne=ae!==null?Ri[ae]?.actionId??null:null;return{connected:!0,panDx:ee?0:n,panDy:ee?0:l,cursorStepGx:Q,cursorStepGy:J,radialOpen:ee,radialSliceIndex:ae,radialActionId:ne,confirmJustPressed:P,cancelJustPressed:N}}}let Fi=null,Be=null,Ce=null,ws=null,wi="";function _i(o){!Ce&&typeof document<"u"&&(Ce=document.getElementById("a11y-announcer")),!(!Ce||!o)&&(Ce.textContent="",requestAnimationFrame(()=>{Ce&&(Ce.textContent=o)}))}function Oo(o){const t=o.state.buildings.find(n=>n.itemId==="molly_apple_bakery");if(!t)return"Chưa xây dựng";const i=Date.now();if(t.constructEndsAt>i)return`Đang xây dựng (còn ${Math.max(0,Math.ceil((t.constructEndsAt-i)/1e3))} giây)`;if(t.workshopQueue&&t.workshopQueue.length>0){const n=Math.max(0,Math.ceil((t.workshopQueue[0].endsAt-i)/1e3)),l=t.workshopQueue.length;return`Đang nướng bánh (mẻ hiện tại còn ${n} giây, tổng ${l} mẻ trong hàng đợi)`}return t.readyFarmGoods&&t.readyFarmGoods.length>0?`Đã chín ${t.readyFarmGoods.length} mẻ bánh nóng (sẵn sàng thu hoạch)`:"Đang rảnh (0 giây)"}function As(o){const t=o??Fi;if(!t||(!Be&&typeof document<"u"&&(Be=document.getElementById("a11y-farm-status")),!Be))return;const i=t.state,n=i.level,l=i.galleons.toLocaleString("vi-VN"),h=i.sandboxMode?"Vô hạn":String(i.match3?.stars??0),p=i.timeSand,s=i.farmBarn?.owlOrders??[],g=s.filter(B=>t.canFulfillFarmOwlOrder(B)).length,c=`${s.length} đơn hàng (${g} đơn đủ nông sản sẵn sàng giao)`,d=Oo(t),e=`${n}|${l}|${h}|${p}|${c}|${d}`;e!==wi&&(wi=e,Be.innerHTML=`
    <h2>Trạng Thái Trang Trại Hang Sóc</h2>
    <table>
      <caption>Bảng thống kê thời gian thực</caption>
      <thead>
        <tr><th scope="col">Chỉ số</th><th scope="col">Giá trị</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row">Cấp độ trang trại</th><td>Cấp ${n}</td></tr>
        <tr><th scope="row">Sickle</th><td>${l} Sickle</td></tr>
        <tr><th scope="row">Sao Phép Thuật</th><td>${h}</td></tr>
        <tr><th scope="row">Cát Xoay Thời Gian</th><td>${p}</td></tr>
        <tr><th scope="row">Đơn Hàng Cú Đưa Thư</th><td>${c}</td></tr>
        <tr><th scope="row">Lò Bánh Bà Molly</th><td>${d}</td></tr>
      </tbody>
    </table>
  `.trim())}function Uo(o){Fi=o,!(typeof document>"u")&&(Ce||(Ce=document.getElementById("a11y-announcer"),Ce||(Ce=document.createElement("div"),Ce.id="a11y-announcer",Ce.className="visually-hidden",Ce.setAttribute("aria-live","polite"),Ce.setAttribute("aria-atomic","true"),document.body.appendChild(Ce))),Be||(Be=document.getElementById("a11y-farm-status"),Be||(Be=document.createElement("div"),Be.id="a11y-farm-status",Be.className="visually-hidden",Be.setAttribute("role","region"),Be.setAttribute("aria-label","Trạng thái trang trại"),document.body.appendChild(Be))),As(o),ws&&clearInterval(ws),ws=setInterval(()=>{typeof document<"u"&&document.hidden||As()},5e3))}const Ss={init:Uo,announce:_i,refresh:()=>As()},Vo={light:10,medium:20,heavy:35,success:[12,35,22],warning:[26,40,26],levelup:[18,40,28,40,45]};class Ni{constructor(){m(this,"runtimeKind","web");m(this,"isNativeShell",!1)}async triggerHaptic(t){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(Vo[t]??10)}catch{}}async saveLocalBackup(t,i){return!1}async loadLocalBackup(t){return null}async scheduleNotification(t){if(typeof window>"u"||!("Notification"in window)||Notification.permission!=="granted")return!1;const i=Math.max(0,t.fireAtMs-Date.now());return i>6*3600*1e3?!1:(window.setTimeout(()=>{try{new Notification(t.title,{body:t.body})}catch{}},i),!0)}}function Wo(o=typeof window<"u"?window:void 0){if(!o||typeof o!="object")return"web";const t=o;if(t.__TAURI_INTERNALS__||t.__TAURI__)return"tauri-desktop";const i=t.Capacitor;if(i&&typeof i.isNativePlatform=="function"&&i.isNativePlatform()){const n=i.getPlatform?.().toLowerCase();if(n==="ios")return"capacitor-ios";if(n==="android")return"capacitor-android"}return"web"}class Go{constructor(t,i=typeof window<"u"?window:{}){m(this,"runtimeKind");m(this,"isNativeShell",!0);m(this,"fallback",new Ni);m(this,"winRef");this.runtimeKind=t,this.winRef=i??{}}async triggerHaptic(t){const i=this.winRef.Capacitor?.Plugins?.Haptics;if(i)try{if(t==="success"||t==="levelup"){if(i.notification){await i.notification({type:"SUCCESS"});return}}else if(t==="warning"){if(i.notification){await i.notification({type:"WARNING"});return}}else if(i.impact){const n=t==="heavy"?"HEAVY":t==="medium"?"MEDIUM":"LIGHT";await i.impact({style:n});return}}catch{}await this.fallback.triggerHaptic(t)}async saveLocalBackup(t,i){const n=`hangsoc_${t.replace(/[^a-zA-Z0-9_-]/g,"_")}.json`;if(this.runtimeKind==="tauri-desktop"&&this.winRef.__TAURI_INTERNALS__?.invoke)try{return await this.winRef.__TAURI_INTERNALS__.invoke("plugin:fs|write_text_file",{path:n,contents:i}),!0}catch{}const l=this.winRef.Capacitor?.Plugins?.Filesystem;if(l?.writeFile)try{return await l.writeFile({path:n,data:i,directory:"DOCUMENTS",encoding:"utf8"}),!0}catch{}return this.fallback.saveLocalBackup(t,i)}async loadLocalBackup(t){const i=`hangsoc_${t.replace(/[^a-zA-Z0-9_-]/g,"_")}.json`;if(this.runtimeKind==="tauri-desktop"&&this.winRef.__TAURI_INTERNALS__?.invoke)try{const l=await this.winRef.__TAURI_INTERNALS__.invoke("plugin:fs|read_text_file",{path:i});if(typeof l=="string")return l}catch{}const n=this.winRef.Capacitor?.Plugins?.Filesystem;if(n?.readFile)try{const l=await n.readFile({path:i,directory:"DOCUMENTS",encoding:"utf8"});if(typeof l?.data=="string")return l.data}catch{}return this.fallback.loadLocalBackup(t)}async scheduleNotification(t){const i=this.winRef.Capacitor?.Plugins?.LocalNotifications;if(i?.schedule)try{return await i.schedule({notifications:[{id:t.id,title:t.title,body:t.body,schedule:{at:new Date(Math.max(Date.now()+1e3,t.fireAtMs))}}]}),!0}catch{}return this.fallback.scheduleNotification(t)}}let Ts=null;function Ko(o){const t=Wo(o);return t==="web"?new Ni:new Go(t,o)}function jo(){return Ts||(Ts=Ko()),Ts}const Xo={light:"light",success:"success",harvest:"medium",levelup:"levelup"},Qo={light:15,success:[20,40,20],harvest:[30,40,30],levelup:[40,60,40]};function xe(o){const t=jo();if(t.isNativeShell)return t.triggerHaptic(Xo[o]??"light"),!0;if(typeof navigator>"u"||typeof navigator.vibrate!="function")return!1;const i=navigator.userActivation;if(i&&!i.hasBeenActive)return!1;try{const n=Qo[o]??15;return navigator.vibrate(n)}catch{return!1}}const Yo="dailyProphetDialog",Si="dailyProphetDialogContent",Jo="/game/trang-trai-hang-soc/sprites/";function Zo(o){const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(o);return t?`Ngày ${t[3]}/${t[2]}/${t[1]}`:o}function er(o,t=Date.now()){const i=fa(o.sim,t),n=va(o.sim,t),l=n.crossQuest,h=kt[l.rewardSeedCropId],p=i.readDateKey!==n.dateKey,s=i.questClaimedDateKey===n.dateKey,g=ya(o.sim,t),c=Math.min(100,Math.round(i.farmProgress/Math.max(1,l.farmTarget)*100)),d=Math.min(100,Math.round(i.minigameProgress/Math.max(1,l.minigameTarget)*100)),e=i.farmProgress>=l.farmTarget,B=i.minigameProgress>=l.minigameTarget;return`
    <div class="hs-mega-panel hs-prophet-panel" data-prophet-date="${k(n.dateKey)}">
      <header class="hs-prophet-masthead">
        <div class="hs-prophet-masthead-top">
          <span class="hs-mega-kicker">Ấn bản số #${n.editionNumber} · ${k(Zo(n.dateKey))}</span>
          <span class="hs-mega-pill ${p?"is-gold":"is-ok"}">
            ${p?"Số mới hôm nay":"✓ Đã xem số hôm nay"}
          </span>
        </div>
        <h3 class="hs-prophet-banner-title">NHẬT BÁO TIÊN TRI · THUNG LŨNG OTTERY</h3>
        <p class="hs-prophet-banner-sub">Bản tin mùa vụ, ưu đãi Quầy Ven Đường và thử thách liên thông hằng ngày</p>
      </header>

      <article class="hs-mega-card hs-prophet-lead">
        <div class="hs-prophet-lead-row">
          <img
            class="hs-prophet-thumb"
            src="${k(n.illustrationSprite)}"
            alt=""
            width="64"
            height="64"
            draggable="false"
          />
          <div class="hs-prophet-lead-copy">
            <h4 class="hs-prophet-headline">${k(n.headlineVi)}</h4>
            <p class="hs-prophet-subhead">${k(n.subheadVi)}</p>
          </div>
        </div>
        <p class="hs-prophet-body">${k(n.bodyVi)}</p>
        <div class="hs-prophet-byline">— ${k(n.bylineVi)}</div>
      </article>

      <div class="hs-mega-grid-2">
        <section class="hs-mega-card hs-prophet-buff-card" aria-label="Phúc lợi mùa vụ hôm nay">
          <div class="hs-mega-card-head">
            <span class="hs-mega-card-title">Phúc Lợi Thời Tiết</span>
            <span class="hs-mega-pill is-ok">+${n.weatherBuff.bonusPct}% sản lượng</span>
          </div>
          <div class="hs-prophet-highlight-main">
            <img
              class="hs-mega-item-img"
              src="${Jo}res_herb.webp"
              alt=""
              width="40"
              height="40"
              draggable="false"
            />
            <div class="hs-mega-item-copy">
              <strong class="hs-mega-item-name">${k(n.weatherBuff.categoryLabelVi)}</strong>
              <span class="hs-mega-item-sub">${k(n.weatherBuff.weatherNoteVi)}</span>
            </div>
          </div>
        </section>

        <section class="hs-mega-card hs-prophet-hot-card" aria-label="Món hót trong ngày">
          <div class="hs-mega-card-head">
            <span class="hs-mega-card-title">Món Hót Trong Ngày</span>
            <span class="hs-mega-pill is-gold">+${n.hotItem.bonusPct}% Sickle</span>
          </div>
          <div class="hs-prophet-highlight-main">
            <img
              class="hs-mega-item-img"
              src="${k(n.hotItem.iconSrc)}"
              alt="${k(n.hotItem.nameVi)}"
              width="40"
              height="40"
              draggable="false"
            />
            <div class="hs-mega-item-copy">
              <strong class="hs-mega-item-name">${k(n.hotItem.nameVi)}</strong>
              <span class="hs-mega-item-sub">
                Quầy Ven Đường: ${n.hotItem.baseSellValue} → ${n.hotItem.boostedSellValue} Sickle/món
              </span>
            </div>
          </div>
          <div class="hs-mega-card-actions">
            <button type="button" class="hs-mega-btn is-paper" data-prophet-open-stand="1">
              → Mở Quầy Ven Đường
            </button>
          </div>
        </section>
      </div>

      <section class="hs-mega-card hs-prophet-quest-card ${g?"is-ready":s?"is-done":""}" aria-label="Nhiệm vụ liên thông hôm nay">
        <div class="hs-mega-card-head">
          <strong class="hs-mega-card-title">${k(l.titleVi)}</strong>
          <span class="hs-mega-pill ${s?"is-ok":g?"is-gold":""}">
            ${s?"✓ Đã nhận hôm nay":g?"Sẵn sàng nhận thưởng":"Liên Thông Nông Trại ↔ Mini Game"}
          </span>
        </div>

        <div class="hs-mega-progress-list">
          <div class="hs-mega-prog-row ${e?"is-done":""}">
            <div class="hs-mega-prog-top">
              <span>${k(l.farmLabelVi)}</span>
              <strong>${Math.min(i.farmProgress,l.farmTarget)}/${l.farmTarget}</strong>
            </div>
            <div class="hs-mega-bar" role="progressbar" aria-label="${k(l.farmLabelVi)}" aria-valuemin="0" aria-valuemax="${l.farmTarget}" aria-valuenow="${Math.min(i.farmProgress,l.farmTarget)}">
              <div class="hs-mega-bar-fill ${e?"is-ok":""}" style="width:${c}%"></div>
            </div>
          </div>

          <div class="hs-mega-prog-row ${B?"is-done":""}">
            <div class="hs-mega-prog-top">
              <span>${k(l.minigameLabelVi)}</span>
              <strong>${Math.min(i.minigameProgress,l.minigameTarget)}/${l.minigameTarget}</strong>
            </div>
            <div class="hs-mega-bar" role="progressbar" aria-label="${k(l.minigameLabelVi)}" aria-valuemin="0" aria-valuemax="${l.minigameTarget}" aria-valuenow="${Math.min(i.minigameProgress,l.minigameTarget)}">
              <div class="hs-mega-bar-fill ${B?"is-ok":""}" style="width:${d}%"></div>
            </div>
          </div>
        </div>

        <div class="hs-mega-reward-strip">
          <span class="hs-mega-rew-chip is-gold">+${l.rewardSickle} Sickle</span>
          <span class="hs-mega-rew-chip">+${l.rewardXp} XP</span>
          <span class="hs-mega-rew-chip is-sky">+${l.rewardMorningDew} Sương Mai</span>
          <span class="hs-mega-rew-chip is-ok">+${l.rewardSeedQty} hạt ${k(h.name)}</span>
        </div>

        <div class="hs-mega-card-actions">
          ${s?'<span class="hs-mega-done-banner">✓ Đã hoàn tất ấn bản hôm nay · Hẹn gặp lại ở số báo sáng mai!</span>':g?'<button type="button" class="hs-mega-btn is-green" data-prophet-claim-quest="1">Nhận Thưởng Liên Thông</button>':`
                  <button type="button" class="hs-mega-btn is-paper" data-prophet-go-farm="1">→ Ra Nông Trại</button>
                  <button type="button" class="hs-mega-btn is-gold" data-prophet-go-minigame="1">→ Chơi Mini Game</button>
                `}
        </div>
      </section>

      <footer class="hs-mega-foot-stats">
        <span>Đã đọc: <strong>${i.editionsReadCount}</strong> ấn bản</span>
        <span>Hoàn tất Liên Thông: <strong>${i.crossQuestsCompletedCount}</strong> ngày</span>
      </footer>
    </div>
  `}function tr(o,t,i){const n=()=>{o.closest("dialog")?.close()};o.querySelector("[data-prophet-open-stand]")?.addEventListener("click",()=>{n(),t.openWorkshopDialog("stand")}),o.querySelector("[data-prophet-go-farm]")?.addEventListener("click",()=>{n(),t.showToast("Thu hoạch ruộng, xưởng hoặc đồng cỏ để hoàn thành mục tiêu Nhật Báo hôm nay!","🌾")}),o.querySelector("[data-prophet-go-minigame]")?.addEventListener("click",()=>{n(),t.openLastPlayedMinigame()}),o.querySelector("[data-prophet-claim-quest]")?.addEventListener("click",()=>{const l=ba(t.sim);l.ok||t.showToast(l.msg,"📜"),t.refreshHeader(),i()})}function sr(o,t){const i=t??o.root.querySelector(`#${Yo}`),n=i?.querySelector(`#${Si}`)??o.root.querySelector(`#${Si}`);if(!i||!n)return!1;ma(o.sim);const l=()=>{n.innerHTML=er(o),tr(n,o,l)};return l(),i.dataset.prophetCloseBound||(i.dataset.prophetCloseBound="1",i.addEventListener("close",()=>{i.open||o.refreshHeader()})),i.open||i.showModal(),!0}const ir="hogwartsExpressDialog",Ti="hogwartsExpressDialogContent",ar="/game/trang-trai-hang-soc/sprites/",Ps=new WeakMap;function nr(o,t=Date.now()){const i=Sa(o.sim,t),n=!!o.sim.state.sandboxMode,l=Math.max(0,Math.ceil((i.phaseEndsAt-t)/1e3)),h=Ta(o.sim.state.level,i.trainNumber),p=i.crates.filter($=>$.loaded).length,s=p>=i.crates.length,g=Math.max(i.helpRequestsUsedThisTrain,i.crates.filter($=>$.helpRequested).length),c=i.crates.map($=>{const P=as($.itemId),N=o.sim.getFarmItemCount($.itemId),Q=n||N>=$.qty,J=n?`∞/${$.qty}`:`${N}/${$.qty}`,ee=!$.loaded&&!$.helpRequested&&g<di,ae=$.loaded?$.helpFulfilled?`<span class="hs-mega-pill is-ok">✓ ${k($.helperName??"Hàng Xóm")} đóng hộ</span>`:'<span class="hs-mega-pill is-ok">✓ Đã xếp xong</span>':$.helpRequested?'<span class="hs-mega-pill is-gold">Đã gọi Bạn Bè hỗ trợ</span>':`<span class="hs-mega-pill">Toa #${$.index+1}</span>`,ne=$.loaded?'<div class="hs-mega-done-banner">✓ Kiện hàng đã niêm phong an toàn</div>':`
          <div class="hs-mega-card-actions">
            ${Q?`<button type="button" class="hs-mega-btn is-green" data-express-load="${$.index}">Xếp Kiện Hàng</button>`:`<button type="button" class="hs-mega-btn is-paper" data-express-find="${k($.itemId)}">→ Tìm nguồn</button>`}
            ${ee?`<button type="button" class="hs-mega-btn is-gold" data-express-help="${$.index}" title="Nhờ Hàng Xóm hoặc thành viên Nhà đóng hộ 1 kiện mỗi chuyến">Nhờ Bạn Bè</button>`:$.helpRequested?'<span class="hs-mega-subtle-note">Đang chờ Hàng Xóm ghé đóng hộ kiện này</span>':""}
          </div>
        `;return`
        <article class="hs-mega-card hs-express-crate ${$.loaded?"is-done":Q?"is-ready":""}">
          <div class="hs-mega-card-head">
            <strong class="hs-mega-card-title">Kiện Toa #${$.index+1}</strong>
            ${ae}
          </div>
          <div class="hs-express-crate-item">
            <img
              class="hs-mega-item-img"
              src="${k(P.iconSrc)}"
              alt="${k(P.name)}"
              width="44"
              height="44"
              draggable="false"
            />
            <div class="hs-mega-item-copy">
              <strong class="hs-mega-item-name">${k(P.name)}</strong>
              <span class="hs-mega-stock ${Q||$.loaded?"is-ok":"is-lack"}">
                Kho Đỏ: ${J}
              </span>
            </div>
          </div>
          <div class="hs-mega-reward-strip">
            <span class="hs-mega-rew-chip is-gold">+${$.rewardSickle} Sickle</span>
            <span class="hs-mega-rew-chip">+${$.rewardXp} XP</span>
            <span class="hs-mega-rew-chip is-ok">+${$.rewardFeastPoints} Mùa Gặt</span>
          </div>
          ${ne}
        </article>
      `}).join(""),d=`
        <section class="hs-mega-section" aria-label="3 Kiện Hàng Toa Tàu">
          <div class="hs-mega-sec-head">
            <h4 class="hs-mega-sec-title">3 Kiện Tiếp Tế Chuyến #${i.trainNumber}</h4>
            <span class="hs-mega-pill ${s?"is-ok":""}">${p}/3 kiện đã xếp</span>
          </div>
          <div class="hs-mega-grid-3">${c}</div>
        </section>
  `,e=`
        <section class="hs-mega-card hs-express-treasure ${s?"is-ready":""}" aria-label="Rương Bảo Vật Hogsmeade">
          <div class="hs-mega-card-head">
            <strong class="hs-mega-card-title">Rương Bảo Vật Hogsmeade</strong>
            <span class="hs-mega-pill is-gold">Thưởng đủ 3/3 kiện</span>
          </div>
          <div class="hs-mega-reward-strip">
            <span class="hs-mega-rew-chip is-gold">+${h.rewardStars} Sao Phép Thuật</span>
            <span class="hs-mega-rew-chip is-sky">${k(h.supplyLabelVi)}</span>
            <span class="hs-mega-rew-chip is-ok">+${h.rewardSickle} Sickle</span>
            <span class="hs-mega-rew-chip">+${h.rewardXp} XP</span>
          </div>
          <div class="hs-mega-card-actions">
            <button
              type="button"
              class="hs-mega-btn ${s||n?"is-green":"is-muted"}"
              data-express-dispatch="1"
              ${s||n?"":"disabled"}
            >
              ${s||n?"Khởi Hành & Mở Rương Hogsmeade":`Xếp thêm ${3-p} kiện để khởi hành`}
            </button>
          </div>
        </section>
  `,B=i.phase==="docked"?s?`${e}${d}`:`${d}${e}`:`
        <section class="hs-mega-card hs-express-restock" aria-label="Tàu đang tiếp hàng">
          <div class="hs-express-restock-copy">
            <h4 class="hs-mega-card-title">Tàu Hogwarts Express Đang Quay Về Tiếp Hàng</h4>
            <p class="hs-mega-item-sub">
              Chuyến #${i.trainNumber+1} sẽ tự động cập ga Hogsmeade sau
              <strong data-express-countdown-end="${i.phaseEndsAt}">${je(l)}</strong>.
            </p>
          </div>
          <div class="hs-mega-card-actions">
            <button type="button" class="hs-mega-btn is-gold" data-express-call-early="1">
              Đón Tàu Sớm (${Ma} Cát Thời Gian)
            </button>
          </div>
        </section>
      `;return`
    <div class="hs-mega-panel hs-express-panel" data-express-phase="${i.phase}">
      <header class="hs-mega-hero hs-express-hero">
        <img
          class="hs-mega-hero-img"
          src="${ar}yule_hogwarts_snow_loco.webp"
          alt="Tàu Hogwarts Express"
          width="58"
          height="58"
          draggable="false"
        />
        <div class="hs-mega-hero-copy">
          <div class="hs-mega-hero-top-row">
            <h3 class="hs-mega-hero-title">Tàu Hỏa Tốc Hogwarts Express · Chuyến #${i.trainNumber}</h3>
            <span class="hs-mega-pill ${i.phase==="docked"?"is-ok":"is-gold"}">
              ${i.phase==="docked"?"Đang đỗ tại ga":"Đang tiếp hàng"}
            </span>
          </div>
          <p class="hs-mega-hero-sub">
            ${i.phase==="docked"?`Rời ga sau <strong data-express-countdown-end="${i.phaseEndsAt}">${je(l)}</strong> · Hỗ trợ Hàng Xóm: ${g}/${di}`:`Chuyến kế tiếp cập bến sau <strong data-express-countdown-end="${i.phaseEndsAt}">${je(l)}</strong>`}
          </p>
        </div>
      </header>

      ${B}

      <footer class="hs-mega-foot-stats">
        <span>Chuyến đã khởi hành: <strong>${i.trainsDispatched}</strong></span>
        <span>Tổng kiện đã xếp: <strong>${i.cratesLoadedTotal}</strong></span>
      </footer>
    </div>
  `}function ts(o){const t=Ps.get(o);t&&(window.clearInterval(t),Ps.delete(o))}function Mi(o){const t=o.sim.state.hogwartsExpress;return t?`${t.trainNumber}|${t.phase}|${t.crates.map(i=>`${i.loaded?1:0}${i.helpRequested?1:0}`).join("")}`:""}function or(o,t,i){if(typeof window>"u"||typeof window.setInterval!="function"||(ts(o),!o.querySelector("[data-express-countdown-end]")))return;const n=Mi(t),l=window.setInterval(()=>{const h=o.closest("dialog");if(!o.isConnected||!o.querySelector(".hs-express-panel")||h&&!h.open){ts(o);return}const p=Date.now();let s=Mi(t)!==n;o.querySelectorAll("[data-express-countdown-end]").forEach(g=>{const c=Number(g.dataset.expressCountdownEnd);if(!Number.isFinite(c))return;const d=Math.max(0,Math.ceil((c-p)/1e3));g.textContent=je(d),d<=0&&(s=!0)}),s&&(ts(o),i())},1e3);Ps.set(o,l)}function rr(o,t,i){o.querySelectorAll("[data-express-load]").forEach(n=>{n.addEventListener("click",()=>{const l=Number(n.dataset.expressLoad),h=Date.now(),p=xa(t.sim,l,h);p.ok?p.allCratesLoaded&&hi(t.sim,h):t.showToast(p.msg,"📦"),t.refreshHeader(),i()})}),o.querySelectorAll("[data-express-find]").forEach(n=>{n.addEventListener("click",()=>{const l=n.dataset.expressFind;l&&(o.closest("dialog")?.close(),t.jumpToMissingFarmItem(l))})}),o.querySelectorAll("[data-express-help]").forEach(n=>{n.addEventListener("click",()=>{const l=Number(n.dataset.expressHelp),h=ka(t.sim,l);h.ok||t.showToast(h.msg,"🦉"),i()})}),o.querySelector("[data-express-dispatch]")?.addEventListener("click",()=>{const n=hi(t.sim);n.ok||t.showToast(n.msg,"🎁"),t.refreshHeader(),i()}),o.querySelector("[data-express-call-early]")?.addEventListener("click",()=>{const n=Aa(t.sim);n.ok||t.showToast(n.msg,"⏳"),t.refreshHeader(),i()}),or(o,t,i)}function lr(o,t){const i=t??o.root.querySelector(`#${ir}`),n=i?.querySelector(`#${Ti}`)??o.root.querySelector(`#${Ti}`);if(!i||!n)return!1;const l=()=>{wa(o.sim,Date.now(),!1),n.innerHTML=nr(o),rr(n,o,l)};return l(),i.dataset.expressCloseBound||(i.dataset.expressCloseBound="1",i.addEventListener("close",()=>{i.open||(ts(n),o.refreshHeader())})),i.open||i.showModal(),!0}const cr="dobbyHelperDialog",xi="dobbyHelperDialogContent",dr="/game/trang-trai-hang-soc/sprites/",Cs=new WeakMap;function hr(o,t=Date.now()){const i=Pa(o.sim),n=Ca(o.sim,t),l=Ia(o.sim,t),h=$a(i),p=Math.min(100,Math.round(h/Ht*100)),s=!!o.sim.state.sandboxMode,g=o.sim.state.galleons,c=Da(o.sim),d=Object.entries(i.basket).filter(([,$])=>typeof $=="number"&&$>0),e=d.length>0?d.map(([$,P])=>{const N=as($);return`
              <div class="hs-dobby-basket-chip">
                <img
                  class="hs-dobby-chip-img"
                  src="${k(N.iconSrc)}"
                  alt="${k(N.name)}"
                  width="28"
                  height="28"
                  draggable="false"
                />
                <span class="hs-dobby-chip-name">${k(N.name)}</span>
                <strong class="hs-dobby-chip-qty">×${P}</strong>
              </div>
            `}).join(""):`<div class="hs-mega-empty">Giỏ đang trống — khi hoạt động, Dobby tự thu hoạch luống chín và sản vật đồng cỏ bỏ vào đây (tối đa ${Ht} món).</div>`,B=Ba.map($=>{const P=Ds[$],N=o.sim.getFarmItemCount($),Q=s||N>=1;return`
      <button
        type="button"
        class="hs-mega-btn ${Q?"is-green":"is-muted"} hs-dobby-meal-btn"
        data-dobby-hire-meal="${k($)}"
        ${Q?"":"disabled"}
      >
        <span>Mời 1 ${k(P.name)}</span>
        <small>(Kho: ${s?"∞":N})</small>
      </button>
    `}).join("");return`
    <div class="hs-mega-panel hs-dobby-panel" data-dobby-active="${n?"1":"0"}">
      <header class="hs-mega-hero hs-dobby-hero">
        <img
          class="hs-mega-hero-img"
          src="${dr}yule_dobby_sock_tree.webp"
          alt="Trợ Lý Gia Tinh Dobby"
          width="58"
          height="58"
          draggable="false"
        />
        <div class="hs-mega-hero-copy">
          <div class="hs-mega-hero-top-row">
            <h3 class="hs-mega-hero-title">Trợ Lý Gia Tinh Dobby</h3>
            <span class="hs-mega-pill ${n?"is-ok":""}">
              ${n?`Đang trực · <span data-dobby-countdown-end="${i.expiresAt}">${je(l)}</span>`:"Đang nghỉ ngơi"}
            </span>
          </div>
          <p class="hs-mega-hero-sub">${k(i.lastActionVi)}</p>
        </div>
      </header>

      <div class="hs-mega-stat-strip">
        <div class="hs-mega-stat-cell">
          <span class="hs-mega-stat-k">Luống tưới Aguamenti</span>
          <strong class="hs-mega-stat-v">${i.totalPlotsWatered}</strong>
        </div>
        <div class="hs-mega-stat-cell">
          <span class="hs-mega-stat-k">Đồng cỏ đã chăm</span>
          <strong class="hs-mega-stat-v">${i.totalPasturesTended}</strong>
        </div>
        <div class="hs-mega-stat-cell">
          <span class="hs-mega-stat-k">Nông sản đã gom</span>
          <strong class="hs-mega-stat-v">${i.totalItemsCollected}</strong>
        </div>
      </div>

      <section class="hs-mega-card hs-dobby-basket-card ${h>0?"is-ready":""}" aria-label="Giỏ thu hoạch của Dobby">
        <div class="hs-mega-card-head">
          <strong class="hs-mega-card-title">Giỏ Thu Hoạch Của Dobby</strong>
          <span class="hs-mega-pill ${h>=Ht?"is-gold":h>0?"is-ok":""}">
            ${h}/${Ht} món
          </span>
        </div>
        <div class="hs-mega-bar" role="progressbar" aria-label="Sức chứa giỏ Dobby" aria-valuemin="0" aria-valuemax="${Ht}" aria-valuenow="${h}">
          <div class="hs-mega-bar-fill ${h>0?"is-ok":""}" style="width:${p}%"></div>
        </div>
        <div class="hs-dobby-basket-grid">${e}</div>
        ${i.pendingSickle>0?`<div class="hs-mega-subtle-note">Kèm tiền bán phần tràn giỏ: +${i.pendingSickle} Sickle chờ nhận</div>`:""}
        <div class="hs-mega-card-actions">
          <button
            type="button"
            class="hs-mega-btn ${h>0||i.pendingSickle>0?"is-green":"is-muted"}"
            data-dobby-claim-basket="1"
            ${h>0||i.pendingSickle>0?"":"disabled"}
          >
            Nhận Toàn Bộ Vào Kho Đỏ
          </button>
          ${n?'<button type="button" class="hs-mega-btn is-paper" data-dobby-sweep-now="1">Tuần Tra Ngay</button>':""}
        </div>
      </section>

      <section class="hs-mega-section" aria-label="Thuê hoặc mời Dobby chăm vườn">
        <div class="hs-mega-sec-head">
          <h4 class="hs-mega-sec-title">Mời Dobby Trông Coi Trang Trại</h4>
          <span class="hs-mega-pill">Tưới −25% · Chăm thú · Gom 24 món</span>
        </div>

        <div class="hs-mega-grid-2">
          <article class="hs-mega-card hs-dobby-plan-card">
            <div class="hs-mega-card-head">
              <strong class="hs-mega-card-title">Ca 6 Giờ</strong>
              <span class="hs-mega-pill is-gold">${Yt.toLocaleString("vi-VN")} Sickle</span>
            </div>
            <p class="hs-mega-item-sub">Tự tưới Aguamenti (−25%), cho ăn đồng cỏ & thu hoạch vào giỏ suốt 6 giờ.</p>
            <div class="hs-mega-card-actions">
              <button
                type="button"
                class="hs-mega-btn ${s||g>=Yt?"is-gold":"is-muted"}"
                data-dobby-hire-plan="6h_sickle"
                ${s||g>=Yt?"":"disabled"}
              >
                Thuê 6 Giờ (${Yt.toLocaleString("vi-VN")} Sickle)
              </button>
            </div>
          </article>

          <article class="hs-mega-card hs-dobby-plan-card">
            <div class="hs-mega-card-head">
              <strong class="hs-mega-card-title">Ca 12 Giờ</strong>
              <span class="hs-mega-pill is-gold">${Jt.toLocaleString("vi-VN")} Sickle</span>
            </div>
            <p class="hs-mega-item-sub">Tiết kiệm hơn cho ca dài ngày — cộng dồn trực tiếp nếu Dobby đang làm việc!</p>
            <div class="hs-mega-card-actions">
              <button
                type="button"
                class="hs-mega-btn ${s||g>=Jt?"is-gold":"is-muted"}"
                data-dobby-hire-plan="12h_sickle"
                ${s||g>=Jt?"":"disabled"}
              >
                Thuê 12 Giờ (${Jt.toLocaleString("vi-VN")} Sickle)
              </button>
            </div>
          </article>
        </div>

        <article class="hs-mega-card hs-dobby-meal-card ${c?"is-ready":""}">
          <div class="hs-mega-card-head">
            <strong class="hs-mega-card-title">Vé 6 Giờ Miễn Phí Bằng Đặc Sản Bếp Bà Molly</strong>
            <span class="hs-mega-pill is-ok">0 Sickle</span>
          </div>
          <p class="hs-mega-item-sub">
            Tặng Dobby 1 phần bánh nướng hoặc súp nấm nóng hổi để mời Dobby chăm vườn miễn phí trọn 6 giờ!
          </p>
          <div class="hs-dobby-meal-grid">${B}</div>
        </article>
      </section>
    </div>
  `}function ss(o){const t=Cs.get(o);t&&(window.clearInterval(t),Cs.delete(o))}function ur(o,t){if(typeof window>"u"||typeof window.setInterval!="function"||(ss(o),!o.querySelector("[data-dobby-countdown-end]")))return;const i=window.setInterval(()=>{const n=o.closest("dialog");if(!o.isConnected||!o.querySelector(".hs-dobby-panel")||n&&!n.open){ss(o);return}const l=Date.now();let h=!1;o.querySelectorAll("[data-dobby-countdown-end]").forEach(p=>{const s=Number(p.dataset.dobbyCountdownEnd);if(!Number.isFinite(s))return;const g=Math.max(0,Math.ceil((s-l)/1e3));p.textContent=je(g),g<=0&&(h=!0)}),h&&(ss(o),t())},1e3);Cs.set(o,i)}function gr(o,t,i){o.querySelector("[data-dobby-claim-basket]")?.addEventListener("click",()=>{const n=Ea(t.sim);n.ok||t.showToast(n.msg,"🧺"),t.refreshHeader(),i()}),o.querySelector("[data-dobby-sweep-now]")?.addEventListener("click",()=>{const n=Ha(t.sim,Date.now(),!1);n.wateredPlots+n.tendedPastures+n.harvestedCrops+n.harvestedPastures>0?(t.sim.saveToStorage(),t.showToast(`Dobby vừa tuần tra xong: tưới ${n.wateredPlots} luống, chăm ${n.tendedPastures} đồng cỏ, gom ${n.itemsAddedToBasket} món!`,"🧙")):t.showToast("Mọi luống cây và đồng cỏ hiện đã được Dobby chăm sóc chu đáo!","🧙"),i()}),o.querySelectorAll("[data-dobby-hire-plan]").forEach(n=>{n.addEventListener("click",()=>{const l=n.dataset.dobbyHirePlan;if(l!=="6h_sickle"&&l!=="12h_sickle")return;const h=ui(t.sim,l);h.ok||t.showToast(h.msg,"🧙"),t.refreshHeader(),i()})}),o.querySelectorAll("[data-dobby-hire-meal]").forEach(n=>{n.addEventListener("click",()=>{const l=n.dataset.dobbyHireMeal;if(!l)return;const h=ui(t.sim,"6h_meal",{mealGoodId:l});h.ok||t.showToast(h.msg,"🥧"),t.refreshHeader(),i()})}),ur(o,i)}function pr(o,t){const i=t??o.root.querySelector(`#${cr}`),n=i?.querySelector(`#${xi}`)??o.root.querySelector(`#${xi}`);if(!i||!n)return!1;const l=()=>{n.innerHTML=hr(o),gr(n,o,l)};return l(),i.dataset.dobbyCloseBound||(i.dataset.dobbyCloseBound="1",i.addEventListener("close",()=>{i.open||(ss(n),o.refreshHeader())})),i.open||i.showModal(),!0}const mr="riverFishingDialog",ki="riverFishingDialogContent",Ai="/game/trang-trai-hang-soc/sprites/",Is=new WeakMap;function Es(o){let t=Is.get(o);return t||(t={selectedBait:"wheat_bait",rafId:0},Is.set(o,t)),t}function is(o){const t=Is.get(o);t&&t.rafId&&(window.cancelAnimationFrame(t.rafId),t.rafId=0)}function fr(o,t="wheat_bait",i=Date.now(),n){const l=Bs(o.sim),h=l.activeBiome??"river_pond",p=ks[h],s=gi(h),g=Ra(o.sim),c=!!o.sim.state.sandboxMode,d=l.activeSession,e=Fa(o.sim),B=_a(o.sim,i),$=xs(o.sim,"cornish_sea"),P=Na.map(A=>{const L=ks[A],E=xs(o.sim,A),W=A===h,z=gi(A),se=z.filter(re=>(l.almanac[re.id]?.caughtCount??0)>0).length;return`
      <button
        type="button"
        class="hs-fish-bait-pill ${W?"is-selected":""}"
        data-fish-select-biome="${A}"
        ${d?"disabled":""}
      >
        <img src="${k(L.iconSrc)}" alt="" width="24" height="24" draggable="false" />
        <span class="hs-fish-bait-pill-copy">
          <strong>${k(L.nameVi)}</strong>
          <small>${E?`${se}/${z.length} loài`:`Mở Cấp ${L.unlockLevel}`}</small>
        </span>
      </button>
    `}).join(""),N=pi.map(A=>{const L=Rt[A],E=l.baits[A]??0;return`
      <button
        type="button"
        class="hs-fish-bait-pill ${A===t?"is-selected":""}"
        data-fish-select-bait="${A}"
        ${d?"disabled":""}
      >
        <img src="${k(L.iconSrc)}" alt="" width="24" height="24" draggable="false" />
        <span class="hs-fish-bait-pill-copy">
          <strong>${k(L.nameVi)}</strong>
          <small>Còn: ${c?"∞":E}</small>
        </span>
      </button>
    `}).join("");let Q="";if(d)if(d.phase==="casting")Q=`
      <div class="hs-fish-water-stage is-casting">
        <div class="hs-fish-bobber-wrap" aria-live="polite">
          <span class="hs-fish-bobber-dot"></span>
          <strong class="hs-fish-stage-alert">Đang chờ sinh vật sông Ottery cắn mồi…</strong>
        </div>
        <span class="hs-mega-subtle-note">Đừng vội kéo sớm — đợi tín hiệu cá đớp phao!</span>
        <button type="button" class="hs-mega-btn is-paper" data-fish-reel="1">Kéo Thử Sớm</button>
      </div>
    `;else{const A=Hi(d,i),L=Math.max(8,d.sweetZoneEnd-d.sweetZoneStart),E=d.sweetZoneStart+L*.32,W=L*.36;Q=`
      <div class="hs-fish-water-stage is-nibbling" aria-live="assertive">
        <div class="hs-fish-bite-head">
          <strong class="hs-fish-stage-alert">Cá Đã Cắn Câu! Kéo Khi Kim Vào Vùng Sáng!</strong>
          <span class="hs-mega-pill is-gold" data-fish-bite-timer="1">${Math.max(0,Math.ceil((d.biteExpiresAtMs-i)/1e3))}s</span>
        </div>
        <div class="hs-fish-tension-track" role="meter" aria-label="Thanh lực kéo cần câu" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(A)}">
          <div class="hs-fish-sweet-zone" style="left:${d.sweetZoneStart}%;width:${L}%"></div>
          <div class="hs-fish-perfect-zone" style="left:${E}%;width:${W}%"></div>
          <div class="hs-fish-needle" data-fish-needle="1" style="left:${A.toFixed(1)}%"></div>
        </div>
        <div class="hs-mega-card-actions">
          <button type="button" class="hs-mega-btn is-green hs-fish-reel-btn" data-fish-reel="1">
            Kéo Cần Ngay!
          </button>
        </div>
      </div>
    `}else{const A=Rt[t],L=c||(l.baits[t]??0)>=1;Q=`
      <div class="hs-fish-water-stage is-idle">
        <div class="hs-fish-stage-copy">
          <strong>${k(p.nameVi)}</strong>
          <span>${k(p.subtitleVi)}</span>
        </div>
        <button
          type="button"
          class="hs-mega-btn ${L?"is-gold":"is-muted"} hs-fish-cast-btn"
          data-fish-cast="1"
          ${L?"":"disabled"}
        >
          ${L?`Thả Cần Với ${k(A.nameVi)}`:`Hết ${k(A.nameVi)} · Hãy chế thêm bên dưới`}
        </button>
      </div>
    `}const J=l.lastCatch?(()=>{const A=qa[l.lastCatch.speciesId];return`
          <div class="hs-fish-last-catch is-rarity-${k(l.lastCatch.rarity)}">
            <img
              class="hs-mega-item-img"
              src="${k(A?.iconSrc??`${Ai}m3_icon_star.webp`)}"
              alt="${k(l.lastCatch.speciesNameVi)}"
              width="40"
              height="40"
              draggable="false"
            />
            <div class="hs-mega-item-copy">
              <div class="hs-fish-catch-title-row">
                <strong class="hs-mega-item-name">${k(l.lastCatch.speciesNameVi)} · ${l.lastCatch.weightKg.toFixed(2)} kg</strong>
                ${l.lastCatch.isNewSpecies?'<span class="hs-mega-pill is-gold">Loài Mới!</span>':""}
                ${l.lastCatch.perfect?'<span class="hs-mega-pill is-ok">Hoàn Hảo</span>':""}
              </div>
              <span class="hs-mega-item-sub">
                +${l.lastCatch.rewardSickle} Sickle · +${l.lastCatch.rewardXp} XP${l.lastCatch.bonusLootVi?` · ${k(l.lastCatch.bonusLootVi)}`:""}
              </span>
            </div>
          </div>
        `})():"",ee=pi.map(A=>{const L=Rt[A],E=o.sim.state.galleons>=L.costSickle;let W=!0;const z=L.cropInputs.map(re=>{const de=as(re.cropId),we=o.sim.getFarmItemCount(re.cropId),Y=c||we>=re.qty;return Y||(W=!1),`<span class="hs-mega-rew-chip ${Y?"is-ok":"is-lack"}">${k(de.name)} ${c?"∞":we}/${re.qty}</span>`}).join(""),se=c||E&&W;return`
      <article class="hs-mega-card hs-fish-craft-card">
        <div class="hs-mega-card-head">
          <div class="hs-fish-craft-head">
            <img src="${k(L.iconSrc)}" alt="" width="28" height="28" draggable="false" />
            <strong class="hs-mega-card-title">${k(L.nameVi)}</strong>
          </div>
          <span class="hs-mega-pill">×${L.yieldQty} mồi</span>
        </div>
        <p class="hs-mega-item-sub">${k(L.descVi)}</p>
        <div class="hs-mega-reward-strip">
          <span class="hs-mega-rew-chip ${c||E?"is-gold":"is-lack"}">${L.costSickle.toLocaleString("vi-VN")} Sickle</span>
          ${z}
        </div>
        <div class="hs-mega-card-actions">
          <button
            type="button"
            class="hs-mega-btn ${se?"is-green":"is-muted"}"
            data-fish-craft="${A}"
            ${se?"":"disabled"}
          >
            Chế +${L.yieldQty} Mồi
          </button>
        </div>
      </article>
    `}).join(""),ae=za.map(A=>{const L=l.claimedAlmanacMilestones.includes(A.speciesTarget),E=c||g.discoveredCount>=A.speciesTarget,W=!L&&E;return`
      <div class="hs-mega-card hs-fish-ms-card ${L?"is-done":W?"is-ready":""}">
        <div class="hs-mega-item-copy">
          <strong class="hs-mega-item-name">${k(A.titleVi)}</strong>
          <span class="hs-mega-item-sub">${k(A.rewardLabelVi)}</span>
        </div>
        ${L?'<span class="hs-mega-pill is-ok">✓ Đã nhận</span>':`<button type="button" class="hs-mega-btn ${W?"is-gold":"is-muted"}" data-fish-claim-ms="${A.speciesTarget}" ${W?"":"disabled"}>
                ${W?"Mở Rương":`${g.discoveredCount}/${A.speciesTarget}`}
              </button>`}
      </div>
    `}).join(""),ne=s.map(A=>{const L=l.almanac[A.id],E=!!(L&&L.caughtCount>0);return`
      <article class="hs-fish-almanac-card ${E?`is-discovered is-rarity-${A.rarity}`:"is-locked"}">
        <div class="hs-fish-almanac-top">
          <img
            class="hs-fish-almanac-img"
            src="${k(E?A.iconSrc:`${Ai}ui_lock.webp`)}"
            alt="${k(E?A.nameVi:"Chưa khám phá")}"
            width="34"
            height="34"
            draggable="false"
          />
          <span class="hs-mega-pill hs-fish-rarity-pill is-rarity-${A.rarity}">${k(A.rarityLabelVi)}</span>
        </div>
        <strong class="hs-fish-almanac-name">${k(E?A.nameVi:"??? Sinh vật ẩn mình")}</strong>
        ${E&&L?`
              <div class="hs-fish-almanac-stats">
                <span>Kỷ lục: <strong>${L.maxWeightKg.toFixed(2)} kg</strong></span>
                <span>Đã câu: <strong>${L.caughtCount}</strong></span>
              </div>
              <p class="hs-fish-almanac-lore">${k(A.loreVi)}</p>
            `:`<p class="hs-fish-almanac-lore">Thử thả mồi tại ${k(p.nameVi)} để khám phá loài này.</p>`}
      </article>
    `}).join(""),H=e.map(A=>{const L=!!(A.baitId&&i>=A.readyAtMs),E=A.baitId?Math.max(1,Math.ceil((A.readyAtMs-i)/6e4)):0;return`
        <div class="hs-mega-milestone-card">
          <div class="hs-mega-item-copy">
            <strong>Lồng Tôm #${A.slotIndex+1}</strong>
            <span class="hs-mega-item-sub">${A.baitId?L?"Đầy ắp tôm hùm & sò ngọc!":`Đang ngâm sóng · còn ~${E} phút`:"Trống · Thả 1 mồi thu sau 30p"}</span>
          </div>
          ${A.baitId?L?`<button type="button" class="hs-mega-btn is-gold" data-fish-collect-pot="${A.slotIndex}">Kéo Lồng</button>`:`<span class="hs-mega-pill">⏳ ${E}p</span>`:`<button type="button" class="hs-mega-btn ${$?"is-paper":"is-muted"}" data-fish-deploy-pot="${A.slotIndex}" ${$?"":"disabled"}>Thả Lồng</button>`}
        </div>
      `}).join(""),q=B.map(A=>`
      <div class="hs-mega-milestone-card">
        <div class="hs-mega-item-copy">
          <strong>${k(A.labelVi)}</strong>
          <span class="hs-mega-item-sub">Bãi Cát Vàng (${A.gx}, ${A.gy})</span>
        </div>
        ${A.collected?'<span class="hs-mega-pill is-ok">✓ Đã nhặt</span>':`<button type="button" class="hs-mega-btn ${$?"is-gold":"is-muted"}" data-fish-beachcomb="${k(A.id)}" ${$?"":"disabled"}>Nhặt Ngay</button>`}
      </div>
    `).join("");return`
    <div class="hs-mega-panel hs-fish-panel" data-fish-phase="${d?d.phase:"idle"}">
      <header class="hs-mega-hero hs-fish-hero">
        <img
          class="hs-mega-hero-img"
          src="${k(p.iconSrc)}"
          alt="${k(p.nameVi)}"
          width="58"
          height="58"
          draggable="false"
        />
        <div class="hs-mega-hero-copy">
          <div class="hs-mega-hero-top-row">
            <h3 class="hs-mega-hero-title">Đại Bến Câu Ao · Hồ Sen · Biển Cornish</h3>
            <span class="hs-mega-pill is-gold">Tuyển tập ${g.discoveredCount}/${g.totalSpecies} loài</span>
          </div>
          <p class="hs-mega-hero-sub">
            Chuyển tự do giữa 3 thủy vực Ao Sông, Hồ Sen Ngọc &amp; Vịnh Biển Cornish — săn 24 loài thủy sản, kéo Lồng Tôm Hùm &amp; nhặt Vỏ Sò bãi cát!
          </p>
        </div>
      </header>

      <section class="hs-mega-card hs-fish-dock-card" aria-label="Khu vực thả câu">
        <div class="hs-fish-bait-row">${P}</div>
        <div class="hs-fish-bait-row">${N}</div>
        ${Q}
        ${n?`<div class="hs-fish-status-notice" role="status">${k(n)}</div>`:""}
        ${J}
      </section>

      <section class="hs-mega-section" aria-label="Lồng Bắt Tôm Hùm & Nhặt Vỏ Sò Bãi Biển">
        <div class="hs-mega-sec-head">
          <h4 class="hs-mega-sec-title">Lồng Tôm Hùm Vịnh Cornish &amp; Báu Vật Bãi Cát</h4>
          <span class="hs-mega-pill">${$?`Đã kéo: ${l.crabPotsCollected??0} · Vỏ sò: ${l.beachcombsCollected??0}`:"Mở Vịnh Biển Cấp 25"}</span>
        </div>
        <div class="hs-mega-grid-2">${H}</div>
        <div class="hs-mega-grid-2">${q}</div>
      </section>

      <section class="hs-mega-section" aria-label="Chế mồi câu phép thuật">
        <div class="hs-mega-sec-head">
          <h4 class="hs-mega-sec-title">Bàn Chế Mồi Câu Phép Thuật</h4>
          <span class="hs-mega-pill">3 bậc mồi</span>
        </div>
        <div class="hs-mega-grid-3">${ee}</div>
      </section>

      <section class="hs-mega-section" aria-label="Tuyển tập sinh vật thủy sinh">
        <div class="hs-mega-sec-head">
          <h4 class="hs-mega-sec-title">Tuyển Tập ${k(p.nameVi)} (Tổng ${g.completionPct}%)</h4>
          <span class="hs-mega-pill">Tổng câu: ${l.totalCatches} · Hoàn hảo: ${l.perfectCatches}</span>
        </div>
        <div class="hs-mega-grid-2">${ae}</div>
        <div class="hs-fish-almanac-grid">${ne}</div>
      </section>
    </div>
  `}function vr(o,t,i){if(typeof window>"u"||typeof window.requestAnimationFrame!="function")return;is(o);const n=Es(o),l=()=>{const h=o.closest("dialog");if(!o.isConnected||!o.querySelector(".hs-fish-panel")||h&&!h.open){n.rafId=0;return}const s=Bs(t.sim).activeSession;if(!s){n.rafId=0;return}const g=Date.now(),c=s.phase,d=Xa(t.sim,g);if(d.phase==="escaped"){n.rafId=0,n.lastStatusMsg=d.msg,i();return}if(d.phase!==c){n.rafId=0,n.lastStatusMsg=d.msg,i();return}if(s.phase==="nibbling"){const e=Hi(s,g),B=o.querySelector("[data-fish-needle]");B&&(B.style.left=`${e.toFixed(1)}%`);const $=o.querySelector(".hs-fish-tension-track");$&&$.setAttribute("aria-valuenow",String(Math.round(e)));const P=o.querySelector("[data-fish-bite-timer]");P&&(P.textContent=`${Math.max(0,Math.ceil((s.biteExpiresAtMs-g)/1e3))}s`)}n.rafId=window.requestAnimationFrame(l)};n.rafId=window.requestAnimationFrame(l)}function yr(o,t,i){const n=Es(o);o.querySelectorAll("[data-fish-select-bait]").forEach(h=>{h.addEventListener("click",()=>{const p=h.dataset.fishSelectBait;!p||!(p in Rt)||(n.selectedBait=p,n.lastStatusMsg=void 0,i())})}),o.querySelector("[data-fish-cast]")?.addEventListener("click",()=>{const h=Oa(t.sim,n.selectedBait);n.lastStatusMsg=h.msg,h.ok||t.showToast(h.msg,"💧"),t.refreshHeader(),i()}),o.querySelector("[data-fish-reel]")?.addEventListener("click",()=>{is(o);const h=Ua(t.sim);n.lastStatusMsg=h.msg,h.caught||t.showToast(h.msg,"💧"),t.refreshHeader(),i()}),o.querySelectorAll("[data-fish-craft]").forEach(h=>{h.addEventListener("click",()=>{const p=h.dataset.fishCraft;if(!p||!(p in Rt))return;const s=Va(t.sim,p,1);n.lastStatusMsg=s.msg,s.ok?n.selectedBait=p:t.showToast(s.msg,"🌿"),t.refreshHeader(),i()})}),o.querySelectorAll("[data-fish-select-biome]").forEach(h=>{h.addEventListener("click",()=>{const p=h.dataset.fishSelectBiome;if(!p||!(p in ks))return;const s=Ei(t.sim,p);n.lastStatusMsg=s.msg,s.ok||t.showToast(s.msg,"🌊"),i()})}),o.querySelectorAll("[data-fish-deploy-pot]").forEach(h=>{h.addEventListener("click",()=>{const p=Number(h.dataset.fishDeployPot);if(!Number.isInteger(p))return;const s=Wa(t.sim,p,n.selectedBait);n.lastStatusMsg=s.msg,s.ok||t.showToast(s.msg,"🦞"),t.refreshHeader(),i()})}),o.querySelectorAll("[data-fish-collect-pot]").forEach(h=>{h.addEventListener("click",()=>{const p=Number(h.dataset.fishCollectPot);if(!Number.isInteger(p))return;const s=Ga(t.sim,p);n.lastStatusMsg=s.msg,s.ok||t.showToast(s.msg,"🦞"),t.refreshHeader(),i()})}),o.querySelectorAll("[data-fish-beachcomb]").forEach(h=>{h.addEventListener("click",()=>{const p=h.dataset.fishBeachcomb;if(!p)return;const s=Ka(t.sim,p);n.lastStatusMsg=s.msg,s.ok||t.showToast(s.msg,"🐚"),t.refreshHeader(),i()})}),o.querySelectorAll("[data-fish-claim-ms]").forEach(h=>{h.addEventListener("click",()=>{const p=Number(h.dataset.fishClaimMs);if(p!==4&&p!==8&&p!==16&&p!==24)return;const s=ja(t.sim,p);n.lastStatusMsg=s.msg,s.ok||t.showToast(s.msg,"🏆"),t.refreshHeader(),i()})}),Bs(t.sim).activeSession?vr(o,t,i):is(o)}function br(o,t,i){const n=t??o.root.querySelector(`#${mr}`),l=n?.querySelector(`#${ki}`)??o.root.querySelector(`#${ki}`);if(!n||!l)return!1;i&&xs(o.sim,i)&&Ei(o.sim,i);const h=Es(l),p=()=>{l.innerHTML=fr(o,h.selectedBait,Date.now(),h.lastStatusMsg),yr(l,o,p)};return p(),n.dataset.fishingCloseBound||(n.dataset.fishingCloseBound="1",n.addEventListener("close",()=>{n.open||(is(l),La(o.sim),o.refreshHeader())})),n.open||n.showModal(),!0}function wr(o,t,i){t&&(o.activeSuitcaseTab=t),i&&(o.selectedSuitcaseHabitatUid=i),be(o);const n=o.root.querySelector("#suitcaseDialog");n.open||n.showModal()}function Sr(o){const t=o.root.querySelector("#badgeSuitcaseCount");if(!t)return;const i=o.sim.getSuitcaseReadySummary();i.badgeCount>0?(t.textContent=String(i.badgeCount),t.classList.remove("hidden")):t.classList.add("hidden")}function Tr(o){const t=o.root.querySelector("#suitcaseDialogContent");if(!t)return;const i=Date.now(),n=o.sim.state.suitcase,l=!!(n.activeIncubation&&i>=n.activeIncubation.endsAt),h=!!(n.activeExpedition&&i>=n.activeExpedition.endsAt);if((l!==o.lastSuitcaseIncReady||h!==o.lastSuitcaseExpReady)&&document.activeElement?.id!=="inpSuitcasePetName"){be(o);return}if(n.activeIncubation&&i<n.activeIncubation.endsAt){const p=Math.max(1,Math.ceil((n.activeIncubation.endsAt-i)/1e3)),s=Math.max(1e3,n.activeIncubation.endsAt-n.activeIncubation.startedAt),g=Math.min(100,Math.round((i-n.activeIncubation.startedAt)/s*100)),c=t.querySelector("[data-suitcase-inc-left]");c&&(c.textContent=`${p}s`);const d=t.querySelector("[data-suitcase-inc-prog]");d&&(d.value=g)}if(n.activeExpedition&&i<n.activeExpedition.endsAt){const p=Math.max(1,Math.ceil((n.activeExpedition.endsAt-i)/1e3)),s=Math.max(1e3,n.activeExpedition.endsAt-n.activeExpedition.startedAt),g=Math.min(100,Math.round((i-n.activeExpedition.startedAt)/s*100)),c=t.querySelector("[data-suitcase-exp-left]");c&&(c.textContent=`${p}s`);const d=t.querySelector("[data-suitcase-exp-prog]");d&&(d.value=g)}if(o.activeSuitcaseTab==="care"&&!o.sim.state.sandboxMode){const p=o.sim.state.buildings.find(s=>s.uid===o.selectedSuitcaseHabitatUid);if(p){const s=Math.max(0,Math.ceil(($i-(i-(p.lastGroomedAt??0)))/1e3)),g=Math.max(0,Math.ceil((Di-(i-(p.lastTrainedAt??0)))/1e3)),c=t.querySelector("#btnScGroom");c&&(c.textContent=s>0?`🪮 (${s}s)`:"🪮 Chải (+30💝)");const d=t.querySelector("#btnScTrain");d&&(d.textContent=g>0?`🎾 (${g}s)`:`🎾 Tập (${Li.toLocaleString("vi-VN")} Sickle • +45💝)`)}}}function be(o){const t=o.root.querySelector("#suitcaseDialogContent");if(!t)return;const i=o.sim.state,n=i.suitcase,l=Date.now(),h=o.sim.getBuiltCreatureHabitats();(!o.selectedSuitcaseHabitatUid||!h.some(H=>H.building.uid===o.selectedSuitcaseHabitatUid))&&(o.selectedSuitcaseHabitatUid=h[0]?.building.uid??null);const p=new Set(n.discoveredMorphs),s=gs.length*3,g=p.size,c=ia(g),d=i.supply.ingredients.starlight_dust??0;o.lastSuitcaseIncReady=!!(n.activeIncubation&&l>=n.activeIncubation.endsAt),o.lastSuitcaseExpReady=!!(n.activeExpedition&&l>=n.activeExpedition.endsAt);const e=H=>H?`<span class="nb-tab-badge">${H}</span>`:"",B=(H,q,A,L="")=>H?l>=H.endsAt?`<span class="nb-tab-badge" aria-label="${q}">!</span>`:`<span class="nb-tab-badge hs-tab-dot" aria-label="${A}"></span>`:L,$=B(n.activeIncubation,"trứng đã nở","đang ấp"),P=B(n.activeExpedition,"đã về","đang đi",e(`${g}/${s}`)),N=`
      <div class="suitcase-summary-bar">
        <span>🐾 <strong>${h.length}</strong></span>
        <span>📖 <strong>${g}/${s}</strong> (+${c}%)</span>
        <span>Bụi Sao <strong>${i.sandboxMode?"∞":d}</strong> • ⏳ <strong>${i.sandboxMode?"∞":i.timeSand}</strong></span>
      </div>
      <div class="workshop-tabs" role="group" aria-label="Vali Sinh Vật">
        <button type="button" data-sc-tab="care" data-active="${o.activeSuitcaseTab==="care"}" aria-pressed="${o.activeSuitcaseTab==="care"}" class="brass-btn">
          Chăm Sóc ${e(h.length)}
        </button>
        <button type="button" data-sc-tab="morph" data-active="${o.activeSuitcaseTab==="morph"}" aria-pressed="${o.activeSuitcaseTab==="morph"}" class="brass-btn">
          Ấp Trứng ${$}
        </button>
        <button type="button" data-sc-tab="expedition" data-active="${o.activeSuitcaseTab==="expedition"}" aria-pressed="${o.activeSuitcaseTab==="expedition"}" class="brass-btn">
          Thám Hiểm ${P}
        </button>
      </div>
    `;let Q="";if(o.activeSuitcaseTab==="care")if(h.length===0)Q=`
          <div class="quest-card-mini" style="text-align:center;">
            <div class="hs-card-title" style="color:#45230c;margin-bottom:10px;">
              Chưa có chuồng thú
            </div>
            <button id="btnScOpenCreatureBuild" type="button" class="brass-btn gold-cta">
              🐾 Xây chuồng
            </button>
          </div>
        `;else{const H=h.find(_=>_.building.uid===o.selectedSuitcaseHabitatUid)??h[0],q=H.building,A=H.item,L=jt(A.id)??gs[0],E=q.creatureMorph??"normal",W=it[E],z=q.creatureBondLevel??1,se=q.creatureBondXp??0,re=z>=Xt?100:aa(z),de=z>=Xt?100:se,we=Math.round((ai(z)-1)*100),Y=q.creatureNickname||A.creatureName||A.name,he=o.sim.getBuildingProductionPerCycle(q,A),Fe=o.sim.biomeCache.get(q.uid),Xe=Math.round(q.creatureHunger??90),Ft=Math.max(800,Math.round(A.cost*.04)),ht=i.sandboxMode?0:Math.max(0,Math.ceil(($i-(l-(q.lastGroomedAt??0)))/1e3)),nt=i.sandboxMode?0:Math.max(0,Math.ceil((Di-(l-(q.lastTrainedAt??0)))/1e3)),_e=n.activeExpedition?.habitatUid===q.uid;Q=`
          ${`
          <div class="suitcase-pet-strip" role="group" aria-label="Danh sách sinh vật đang nuôi">
            ${h.map(({building:_,item:vt})=>{const _t=jt(vt.id),At=_.creatureMorph??"normal",Nt=it[At],Se=_.creatureNickname||vt.creatureName||vt.name,Qe=_.uid===q.uid;return`
                  <button type="button" data-select-pet="${k(_.uid)}" aria-pressed="${Qe}" class="suitcase-pet-chip">
                    <img src="/game/trang-trai-hang-soc/sprites/${_t?.beastSpriteKey??vt.spriteKey}.webp" alt="" class="suitcase-pet-chip-img" style="filter:${Nt.cssFilter};" />
                    <div style="min-width:0;">
                      <div style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:130px;">
                        ${k(Se)}
                      </div>
                      <div style="font-size:11px;color:#78350f;font-weight:700;">
                        💝 Lv.${_.creatureBondLevel??1}
                      </div>
                    </div>
                  </button>
                `}).join("")}
          </div>
        `}
          <div class="suitcase-care-layout">
            <div class="suitcase-diorama" style="background:${L.dioramaGradient};">
              <div style="width:100%;display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;font-weight:700;">
                <span>🏡 ${k(L.sanctuaryRoomTitle)}</span>
                <span class="morph-pill ${E==="radiant"?"radiant":E==="mystic"?"mystic":""}" style="color:#1e293b;">
                  ${W.badge}
                </span>
              </div>

              <button id="btnScPetStage" type="button" class="suitcase-diorama-stage" aria-label="Vuốt ve ${k(Y)}" title="Vuốt ve" style="background:none;border:none;">
                <img
                  src="/game/trang-trai-hang-soc/sprites/${L.beastSpriteKey}.webp"
                  alt="${k(Y)}"
                  class="suitcase-diorama-img"
                  style="filter:${W.cssFilter} drop-shadow(0 0 18px ${W.glowColor});"
                />
              </button>

              <div style="text-align:center;width:100%;">
                <div style="font-size:16px;font-weight:700;text-shadow:0 1px 4px rgba(0,0,0,0.65);">
                  ${L.emoji} ${k(Y)}
                </div>
                <div style="font-size:12px;opacity:0.92;margin-top:2px;">
                  ${k(L.morphNames[E])}${_e?" • 🧭":""}
                </div>
              </div>
            </div>

            <div class="suitcase-care-details">
              <form id="formSuitcaseRename" class="suitcase-rename-form">
                <label for="inpSuitcasePetName" style="font-size:13px;font-weight:700;color:#5c2d0c;">
                  🏷️
                </label>
                <input
                  id="inpSuitcasePetName"
                  name="petName"
                  type="text"
                  maxlength="28"
                  enterkeyhint="done"
                  autocomplete="off"
                  class="suitcase-name-input"
                  placeholder="${k(A.creatureName??A.name)}"
                  value="${k(q.creatureNickname??"")}"
                />
                <button type="submit" class="brass-btn" style="padding:5px 11px;">Lưu</button>
              </form>

              <div class="quest-card-mini">
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:700;margin-bottom:4px;">
                  <span>💝 Lv.${z}/${Xt} (+${we}%)</span>
                  <span style="color:#b45309;">${z>=Xt?"MAX":`${se}/${re}`}</span>
                </div>
                <progress max="${re}" value="${de}" aria-label="Điểm gắn kết sinh vật"></progress>
                <div style="font-size:12px;margin-top:5px;color:#5c2d0c;">
                  🍬 ${k(L.favoriteTreat)} · <strong>+${he.galleons.toLocaleString("vi-VN")} Sickle / ${Bi(A.cycleSec)}</strong>
                </div>
              </div>

              <div class="quest-card-mini">
                <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:4px;">
                  <span>🥩 ${Xe}%</span>
                  <span>🌿 ${Fe?.score??60}% ${q.hasBabyOffspring?"• 🐣":""}</span>
                </div>
                <progress max="100" value="${Xe}" aria-label="Độ no bụng"></progress>
              </div>

              <div class="suitcase-actions-grid">
                <button id="btnScFeed" type="button" class="brass-btn">
                  🥩 Ăn (${i.sandboxMode?"0 Sickle":`${Ft.toLocaleString("vi-VN")} Sickle`} · +22💝)
                </button>
                <button id="btnScGroom" type="button" class="brass-btn ${ht===0?"gold-cta":""}">
                  ${ht>0?`🪮 (${ht}s)`:"🪮 Chải (+30💝)"}
                </button>
                <button id="btnScTrain" type="button" class="brass-btn">
                  ${nt>0?`🎾 (${nt}s)`:`🎾 Tập (${Li.toLocaleString("vi-VN")} Sickle · +45💝)`}
                </button>
                <button id="btnScLocate" type="button" class="brass-btn">
                  📍 Tới chuồng
                </button>
                <button id="btnScToggleRoam" type="button" class="brass-btn ${n.activeRoamingPetId===q.uid?"gold-cta":""}" style="grid-column:1 / -1;">
                  ${n.activeRoamingPetId===q.uid?"🏡 Đang đi dạo ngoài sân (Bấm cho về chuồng)":"🐾 Dắt thú cưng đi dạo ngoài sân"}
                </button>
              </div>
            </div>
          </div>
        `}else if(o.activeSuitcaseTab==="morph"){const H=n.activeIncubation;let q="";if(H){const L=ie(H.itemId),E=jt(H.itemId),W=l>=H.endsAt,z=Math.max(0,Math.ceil((H.endsAt-l)/1e3)),se=Math.max(1e3,H.endsAt-H.startedAt),re=W?100:Math.min(100,Math.round((l-H.startedAt)/se*100));q=`
          <div class="quest-card-mini">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <div style="font-size:14px;font-weight:700;color:#78350f;">
                🥚 ${k(E?.speciesName??L?.name??"Trứng")}
                ${H.boostedWithStarlight?'<span style="color:#0369a1;"> · Bụi Sao ×2</span>':""}
              </div>
              <span data-suitcase-inc-left="1" style="font-size:13px;font-weight:700;color:#b45309;">
                ${W?"✨ Nở!":`${z}s`}
              </span>
            </div>
            <progress data-suitcase-inc-prog="1" max="100" value="${re}" aria-label="Tiến độ ấp trứng"></progress>
            <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px;">
              ${W?'<button id="btnScClaimEgg" type="button" class="brass-btn gold-cta">🐣 Tách vỏ</button>':'<button id="btnScSpeedEgg" type="button" class="brass-btn gold-cta">⏳ 1 Cát</button>'}
            </div>
          </div>
        `}else q=`
          <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div class="hs-card-title" style="color:#7c2d12;">🧬 Lồng ấp (75s)</div>
            <label style="display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:#0369a1;cursor:pointer;">
              <input id="chkScStarlight" type="checkbox" ${o.useStarlightForIncubation&&(i.sandboxMode||d>0)?"checked":""} />
              ✨ +1 Bụi Sao
            </label>
          </div>
        `;const A=h.length===0?'<div class="quest-card-mini" style="font-size:13px;">Chưa có chuồng thú</div>':`
            <div class="grid-2col">
              ${h.map(({building:L,item:E})=>{const W=jt(E.id),z=L.creatureMorph??"normal",se=o.sim.getMorphIncubationCost(E),re=L.creatureNickname||E.creatureName||E.name;return`
                    <div class="crate-card">
                      <div style="display:flex;gap:10px;align-items:center;">
                        <img src="/game/trang-trai-hang-soc/sprites/${W?.beastSpriteKey??E.spriteKey}.webp" alt="" style="width:52px;height:52px;object-fit:contain;filter:${it[z].cssFilter};" />
                        <div style="min-width:0;">
                          <div class="hs-card-title" style="color:#45230c;">${k(re)}</div>
                          <div style="font-size:12px;color:#78350f;"><strong>${it[z].badge}</strong></div>
                        </div>
                      </div>
                      <div style="display:flex;gap:5px;flex-wrap:wrap;">
                        ${["normal","mystic","radiant"].map(de=>{const we=p.has(`${E.id}:${de}`);return`<span class="morph-pill ${we?de==="radiant"?"radiant":de==="mystic"?"mystic":"":"locked"}">${we?it[de].badge:`🔒 ${it[de].shortLabel}`}</span>`}).join("")}
                      </div>
                      <button
                        type="button"
                        data-incubate-uid="${k(L.uid)}"
                        class="brass-btn ${H?"":"gold-cta"}"
                        ${H?"disabled":""}
                      >
                        ${H?"🥚 Đang ấp":`🥚 Ấp (${i.sandboxMode?"0 Sickle":`${se.toLocaleString("vi-VN")} Sickle`})`}
                      </button>
                    </div>
                  `}).join("")}
            </div>
          `;Q=`${q}${A}`}else{const H=n.activeExpedition;let q="";if(H){const L=ps.find(Y=>Y.id===H.expeditionId)??ps[0],E=i.buildings.find(Y=>Y.uid===H.habitatUid),W=E?ie(E.itemId):void 0,z=E?.creatureNickname||W?.creatureName||"Thú cưng",se=l>=H.endsAt,re=Math.max(0,Math.ceil((H.endsAt-l)/1e3)),de=Math.max(1e3,H.endsAt-H.startedAt),we=se?100:Math.min(100,Math.round((l-H.startedAt)/de*100));q=`
          <div class="quest-card-mini">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <div style="font-size:14px;font-weight:700;color:#14532d;">
                ${L.emoji} ${k(z)} · ${k(L.name)}
              </div>
              <span data-suitcase-exp-left="1" style="font-size:13px;font-weight:700;color:#15803d;">
                ${se?"🎒 Đã về!":`${re}s`}
              </span>
            </div>
            <progress data-suitcase-exp-prog="1" max="100" value="${we}" aria-label="Tiến độ thám hiểm"></progress>
            <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px;">
              ${se?'<button id="btnScClaimExp" type="button" class="brass-btn gold-cta">🎒 Nhận</button>':'<button id="btnScSpeedExp" type="button" class="brass-btn gold-cta">⏳ 1 Cát</button>'}
            </div>
          </div>
        `}else if(h.length===0)q=`
          <div class="quest-card-mini" style="font-size:13px;">
            🧭 Chưa có chuồng thú
          </div>
        `;else{const E=(h.find(z=>z.building.uid===o.selectedSuitcaseHabitatUid)??h[0]).building,W=ai(E.creatureBondLevel??1)*it[E.creatureMorph??"normal"].incomeMult;q=`
          <div class="quest-card-mini" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <label for="selScExpPet" style="font-size:13px;font-weight:700;color:#45230c;">
              🐾 Thú:
            </label>
            <select id="selScExpPet" class="suitcase-select" style="max-width:340px;">
              ${h.map(({building:z,item:se})=>{const re=z.creatureNickname||se.creatureName||se.name,de=it[z.creatureMorph??"normal"].shortLabel;return`<option value="${k(z.uid)}" ${z.uid===E.uid?"selected":""}>${k(re)} (💝Lv.${z.creatureBondLevel??1} • ${de})</option>`}).join("")}
            </select>
          </div>
          <div class="crate-grid" style="margin-bottom:16px;">
            ${ps.map(z=>{const se=!i.sandboxMode&&i.level<z.minParkLevel,re=Math.round(z.baseGold*W),de=Math.round(z.baseXp*W),we=(E.creatureBondLevel??1)>=5?1:0,Y=z.guaranteedIngredients.map(he=>`+${he.qty+we} ${sa[he.id].emoji}`).join(" ");return`
                <div class="crate-card">
                  <div class="hs-card-title" style="color:#45230c;">
                    ${z.emoji} ${k(z.name)} <span style="font-size:12px;color:#78350f;">(${z.durationSec}s)</span>
                  </div>
                  <div style="font-size:12px;font-weight:700;color:#15803d;">
                    +${re} Sickle · +${de} ⭐ · ${Y}
                  </div>
                  <button
                    type="button"
                    data-start-exp="${z.id}"
                    class="brass-btn ${se?"":"gold-cta"}"
                    ${se?"disabled":""}
                  >
                    ${se?`🔒 Lv.${z.minParkLevel}`:"🧭 Cử đi"}
                  </button>
                </div>
              `}).join("")}
          </div>
        `}const A=`
        <div class="quest-card-mini">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:700;margin-bottom:4px;">
            <span>📖 Sổ tay (${g}/${s})</span>
            <span style="color:#15803d;">+${c}%</span>
          </div>
          <progress max="${s}" value="${g}" aria-label="Tiến độ Sổ Tay"></progress>
        </div>
        <div class="compendium-grid">
          ${gs.map(L=>`
              <div class="crate-card" style="gap:6px;">
                <div style="display:flex;gap:8px;align-items:center;">
                  <img src="/game/trang-trai-hang-soc/sprites/${L.beastSpriteKey}.webp" alt="" style="width:44px;height:44px;object-fit:contain;" />
                  <div>
                    <div style="font-size:13px;font-weight:700;color:#45230c;">${L.emoji} ${k(L.speciesName)}</div>
                  </div>
                </div>
                <div style="display:flex;gap:4px;flex-wrap:wrap;">
                  ${["normal","mystic","radiant"].map(E=>{const W=p.has(`${L.habitatItemId}:${E}`);return`<span class="morph-pill ${W?E==="radiant"?"radiant":E==="mystic"?"mystic":"":"locked"}">${W?it[E].shortLabel:"🔒"}</span>`}).join("")}
                </div>
              </div>
            `).join("")}
        </div>
      `;Q=`${q}${A}`}t.innerHTML=`${N}${Q}`,t.querySelectorAll("[data-sc-tab]").forEach(H=>{H.addEventListener("click",()=>{o.activeSuitcaseTab=H.dataset.scTab,be(o)})}),t.querySelector("#btnScOpenCreatureBuild")?.addEventListener("click",()=>{o.root.querySelector("#suitcaseDialog").close(),o.activeCategory="creature",o.refreshDock()}),t.querySelectorAll("[data-select-pet]").forEach(H=>{H.addEventListener("click",()=>{o.selectedSuitcaseHabitatUid=H.dataset.selectPet??null,be(o)})});const J=t.querySelector("#formSuitcaseRename"),ee=t.querySelector("#inpSuitcasePetName");if(ee&&ee.addEventListener("keydown",H=>{H.isComposing||H.stopPropagation()}),J&&ee&&o.selectedSuitcaseHabitatUid){const H=o.selectedSuitcaseHabitatUid;J.addEventListener("submit",q=>{q.preventDefault();const A=o.sim.renameCreature(H,ee.value);o.showToast(A.msg,"🏷️"),be(o)})}if(o.selectedSuitcaseHabitatUid){const H=o.selectedSuitcaseHabitatUid,q=()=>{const A=o.sim.groomCreature(H);o.showToast(A.msg,A.ok?"🪮":"⏳"),be(o)};t.querySelector("#btnScPetStage")?.addEventListener("click",q),t.querySelector("#btnScGroom")?.addEventListener("click",q),t.querySelector("#btnScFeed")?.addEventListener("click",()=>{o.sim.feedCreature(H),be(o)}),t.querySelector("#btnScTrain")?.addEventListener("click",()=>{const A=o.sim.trainCreatureTrick(H);o.showToast(A.msg,A.ok?"🎾":"🪙"),be(o)}),t.querySelector("#btnScLocate")?.addEventListener("click",()=>{const A=i.buildings.find(L=>L.uid===H);A&&(o.root.querySelector("#suitcaseDialog").close(),at(o.cam,A.gx+1,A.gy+1),o.inspectSelection={kind:"building",uid:A.uid},o.renderInspector())}),t.querySelector("#btnScToggleRoam")?.addEventListener("click",()=>{const A=n.activeRoamingPetId===H?null:H,L=o.sim.setActiveRoamingPet(A);o.showToast(L.msg,"🐾"),be(o),o.refreshAll()})}const ae=t.querySelector("#chkScStarlight");ae&&ae.addEventListener("change",()=>{o.useStarlightForIncubation=ae.checked}),t.querySelectorAll("[data-incubate-uid]").forEach(H=>{H.addEventListener("click",()=>{const q=H.dataset.incubateUid,A=o.useStarlightForIncubation&&(i.sandboxMode||(i.supply.ingredients.starlight_dust??0)>=1),L=o.sim.startMorphIncubation(q,A);o.showToast(L.msg,L.ok?"🥚":"⚠️"),be(o)})}),t.querySelector("#btnScSpeedEgg")?.addEventListener("click",()=>{const H=o.sim.speedUpIncubationWithSand();o.showToast(H.msg,H.ok?"⏳":"⚠️"),be(o)}),t.querySelector("#btnScClaimEgg")?.addEventListener("click",()=>{o.sim.claimMorphIncubation(),be(o)});const ne=t.querySelector("#selScExpPet");ne&&ne.addEventListener("change",()=>{o.selectedSuitcaseHabitatUid=ne.value,be(o)}),t.querySelectorAll("[data-start-exp]").forEach(H=>{H.addEventListener("click",()=>{const q=H.dataset.startExp,A=o.selectedSuitcaseHabitatUid??h[0]?.building.uid;if(!A)return;const L=o.sim.startSuitcaseExpedition(A,q);o.showToast(L.msg,L.ok?"🧭":"⚠️"),be(o)})}),t.querySelector("#btnScSpeedExp")?.addEventListener("click",()=>{const H=o.sim.speedUpExpeditionWithSand();o.showToast(H.msg,H.ok?"⏳":"⚠️"),be(o)}),t.querySelector("#btnScClaimExp")?.addEventListener("click",()=>{o.sim.claimSuitcaseExpedition(),be(o)})}class Mr{constructor(t,i,n,l,h){m(this,"sim");m(this,"cam");m(this,"gameCanvas");m(this,"activeCategory",null);m(this,"christmasTabActive",!1);m(this,"activeChristmasFilter","all");m(this,"selectedCatalogItem",null);m(this,"rotation",0);m(this,"activeDecorFilter","all");m(this,"recentDecorIds",[]);m(this,"bulldozerActive",!1);m(this,"moveModeActive",!1);m(this,"moveKeepActiveAfterDrop",!1);m(this,"quickStashBrushActive",!1);m(this,"movingBuildingUid",null);m(this,"pincerActive",!1);m(this,"pincerPicked",null);m(this,"seedTrayOpen",!1);m(this,"seedFilterMode","all");m(this,"activeSeedCropId",null);m(this,"pendingSowPlotUid",null);m(this,"pastureTrayOpen",!1);m(this,"activePastureAnimalId",null);m(this,"pendingStockPastureUid",null);m(this,"rideCamUid",null);m(this,"rideCamSpeedText","");m(this,"pendingTouchTile",null);m(this,"onTouchConfirmPlace",null);m(this,"onTouchCancelPlace",null);m(this,"onTouchStashActiveBuilding",null);m(this,"onSelectCatalogItem",null);m(this,"onAutoPlaceSelected",null);m(this,"onBuildStateReset",null);m(this,"onRotateActivePlacement",null);m(this,"onStartMoveBuilding",null);m(this,"onCameraJump",null);m(this,"onFocusGridSmooth",null);m(this,"activeBuildCycleIdx",-1);m(this,"photoModeActive",!1);m(this,"inspectSelection",null);m(this,"minimapCanvas");m(this,"questCollapsed",!1);m(this,"minimapCollapsed",!1);m(this,"manageMenuOpen",!1);m(this,"weatherPopoverOpen",!1);m(this,"mapToolsExpanded",!1);m(this,"buildSheetOpen",!1);m(this,"minimapHudVisible",!1);m(this,"hudRolledUp",!1);m(this,"inspectorCollapsed",!1);m(this,"lastInspectedKey","");m(this,"displayedSickle",-1);m(this,"galleonRollRaf",0);m(this,"activeWorkshopTab","barn");m(this,"activeFeastTab","feast");m(this,"selectedStandItemId","ottery_wheat");m(this,"selectedStandPriceTier","fair");m(this,"activeQuestTab","orders");m(this,"activeAlbumTab","cup");m(this,"hasShownHouseCupIntro",!1);m(this,"activeProfileSubTab","login7");m(this,"activeAchievementFilterCat","all");m(this,"selectedOwlOrderId",null);m(this,"lastWsBrewId",null);m(this,"activeSuitcaseTab","care");m(this,"selectedSuitcaseHabitatUid",null);m(this,"useStarlightForIncubation",!0);m(this,"lastSuitcaseIncReady",!1);m(this,"lastSuitcaseExpReady",!1);m(this,"activeNeighborTab","friends");m(this,"focusedNeighborId",null);m(this,"flooDirectoryRows",[]);m(this,"flooQueueRows",[]);m(this,"flooHelpsLeft",null);m(this,"flooLoading",!1);m(this,"flooLastLoadedAt",0);m(this,"flooAutoAdvanceTimer",0);m(this,"flooHelpersToday",[]);m(this,"lastSocialLiveSig","");m(this,"tutorialMinimized",!1);m(this,"lastRenderedTutorialSig","");m(this,"lastFocusedTutorialStepKey","");m(this,"ribbonBannerTimer",0);m(this,"yuleReadySig","");m(this,"drawerEdgeObserver",null);m(this,"dialogOpenObserver",null);m(this,"match3Modal",null);m(this,"puzzleArcadeModal",null);m(this,"leaderboardModal",null);m(this,"match3ModalPromise",null);m(this,"puzzleArcadeModalPromise",null);m(this,"seedQuizModalPromise",null);m(this,"leaderboardModalPromise",null);m(this,"root");m(this,"sprites");this.root=t,this.sim=i,this.cam=n,this.gameCanvas=l,this.sprites=h,this.recentDecorIds=gn(),this.questCollapsed=window.innerHeight<=520||window.innerWidth<=640,this.tutorialMinimized=!!this.sim.state.tutorial?.minimized,this.minimapCollapsed=!this.sim.isHeadmasterPreview&&this.sim.state.unlockedZones.length<3,"switch"in HTMLInputElement.prototype||Mt(()=>import("./vendor-CRKmi7r_.js").then(c=>c.i),[]).catch(()=>{}),this.mountDOM(),this.installDialogLightDismissFallback(),typeof MutationObserver<"u"&&(this.dialogOpenObserver=new MutationObserver(c=>{for(const d of c)if(d.target instanceof HTMLDialogElement){this.renderTutorialCoach();break}}),this.dialogOpenObserver.observe(document.body,{attributes:!0,attributeFilter:["open"],subtree:!0})),window.addEventListener("resize",()=>this.updateTutorialHudSpotlight()),this.wireDraggableBanner(),this.bindEvents(),this.applyStoredA11ySettings(),this.refreshAll();const p=this.root.querySelector("#match3Dialog"),s=this.root.querySelector("#puzzleArcadeDialog"),g=this.root.querySelector("#seedQuizDialog");window.setInterval(()=>{if(typeof document<"u"&&document.hidden||(this.match3Modal?.tickLiveHeaderTimer(),p?.open||s?.open||g?.open))return;if(this.refreshHeaderClock(),this.refreshFloatingBanner(),pn(this),mn(this),this.root.querySelector("#workshopDialog")?.open&&this.updateWorkshopLiveTimers(),this.root.querySelector("#harvestFeastDialog")?.open&&this.activeFeastTab==="fair"){const B=this.root.querySelector("#harvestFeastDialogContent");B&&fn(B,this,Date.now())&&this.renderHarvestFeastDialog()}if(this.root.querySelector("#suitcaseDialog")?.open&&this.updateSuitcaseLiveTimers(),this.refreshSuitcaseBadge(),this.syncLiveNeighborSocialUI(),this.inspectSelection?.kind==="building"&&document.activeElement?.id!=="inpBuildingPrice"){const B=this.sim.state.buildings.find(N=>this.inspectSelection?.kind==="building"&&N.uid===this.inspectSelection.uid),$=B?ie(B.itemId):void 0,P=Date.now();B&&(P<B.constructEndsAt||B.workshopQueue&&B.workshopQueue.length>0||B.cropId&&B.cropReadyAt&&P<B.cropReadyAt+1200||B.pastureAnimalId&&B.pastureReadyAt&&P<B.pastureReadyAt+1200||$&&$.cycleSec>0&&$.baseIncome>0)&&this.renderInspector()}},1e3)}mountDOM(){return vn(this)}clearBuildToolModes(){yn(this)}recordRecentDecorItem(t){const i=ie(t);!i||i.category!=="decor"||(this.recentDecorIds=bn(this.recentDecorIds,t))}triggerRotateAction(){if(this.sim.isVisitingNeighbor){this.showToast("Chế độ Khách Tham Quan — không thể xoay công trình vườn bạn!","🏡");return}if(!this.selectedCatalogItem&&!(this.moveModeActive&&this.movingBuildingUid)&&this.inspectSelection?.kind==="building"){const t=this.inspectSelection.uid,i=this.sim.state.buildings.find(h=>h.uid===t),n=i?ie(i.itemId):void 0,l=this.sim.rotatePlacedBuilding(t);if(!l.ok){this.showToast(l.reason??"Không thể xoay công trình tại vị trí này!","⚠️");return}this.rotation=l.newRotation??this.rotation,this.refreshAll(),this.showToast(`🔄 Đã xoay "${n?.name??"công trình"}" (${(l.newRotation??0)*90}°)`,"🔄");return}this.rotation=(this.rotation+1)%4,this.onRotateActivePlacement?.(),this.refreshDock(),this.refreshFloatingBanner(),this.refreshTouchConfirmBar(),this.showToast(`🔄 Hướng đặt công trình: ${this.rotation*90}°`,"🔄")}wireDraggableBanner(){const t=this.root.querySelector("#floatingModeBanner"),i=this.root.querySelector("#floatingBannerGrip");if(!t||!i)return;i.classList.remove("hidden");const n=(g,c)=>{t.classList.add("is-floating-dragged");const d=Math.max(0,window.innerWidth-t.offsetWidth),e=Math.max(0,window.innerHeight-t.offsetHeight);t.style.right="auto",t.style.left=`${Math.max(0,Math.min(g,d))}px`,t.style.top=`${Math.max(0,Math.min(c,e))}px`};let l=0,h=0,p=0,s=0;i.addEventListener("pointerdown",g=>{if(g.button!==0)return;const c=t.getBoundingClientRect();l=g.clientX-c.left,h=g.clientY-c.top,p=g.clientX,s=g.clientY,i.setPointerCapture(g.pointerId)}),i.addEventListener("pointermove",g=>{i.hasPointerCapture(g.pointerId)&&(Math.hypot(g.clientX-p,g.clientY-s)>=4&&i.classList.add("dragging"),n(g.clientX-l,g.clientY-h))}),i.addEventListener("lostpointercapture",()=>{i.classList.remove("dragging")}),i.addEventListener("keydown",g=>{let d=0,e=0;if(g.key==="ArrowLeft")d=-15;else if(g.key==="ArrowRight")d=15;else if(g.key==="ArrowUp")e=-15;else if(g.key==="ArrowDown")e=15;else return;g.preventDefault();const B=t.getBoundingClientRect();n(B.left+d,B.top+e)}),window.addEventListener("resize",()=>{if(!t.classList.contains("hidden")&&t.classList.contains("is-floating-dragged")){const g=t.getBoundingClientRect();n(g.left,g.top)}})}installDialogLightDismissFallback(){const t=()=>{const i=!!this.root.querySelector("dialog[open]");this.sim.audio?.setModalMuffle?.(i)};for(const i of Array.from(this.root.querySelectorAll("dialog")))i.addEventListener("close",()=>{i.returnValue="",t()});if(typeof MutationObserver<"u"&&new MutationObserver(()=>t()).observe(this.root,{subtree:!0,attributes:!0,attributeFilter:["open"]}),this.root.addEventListener("contentvisibilityautostatechange",i=>{const n=i.target;if(n&&typeof n.matches=="function"&&n.matches(".aaa-codex-scroll")){const l=!!i.skipped;n.dataset.cvSkipped=l?"true":"false"}},{capture:!0}),typeof document<"u"&&!("contentVisibility"in document.documentElement.style)&&typeof IntersectionObserver<"u"){const i=new IntersectionObserver(n=>{for(const l of n)l.target.dataset.cvSkipped=l.isIntersecting?"false":"true"},{rootMargin:"200px"});for(const n of Array.from(this.root.querySelectorAll(".aaa-codex-scroll")))i.observe(n)}if(typeof HTMLDialogElement<"u"&&!("closedBy"in HTMLDialogElement.prototype)){const i=(n,l)=>{const h=l.getBoundingClientRect();return n.clientX<h.left||n.clientX>h.right||n.clientY<h.top||n.clientY>h.bottom};for(const n of Array.from(this.root.querySelectorAll('dialog[closedby="any"]'))){let l=!1;n.addEventListener("pointerdown",h=>{l=i(h,n)}),n.addEventListener("pointerup",h=>{l&&i(h,n)&&n.close()})}}}wireRangeProgressFallback(t){const i=()=>{const n=Number(t.min||0),l=Number(t.max||100),h=Number(t.value||0),p=Math.round((h-n)/Math.max(1,l-n)*100);t.style.setProperty("--progress",`${p}%`)};i(),CSS.supports("accent-color: #b45309")||t.addEventListener("input",i)}togglePhotoMode(t){return wn(this,t)}openNeighborDialog(t,i){return ge("neighbor"),Sn(this,t,i)}openHarvestFeastDialog(t){return ge("events"),Tn(this,t)}refreshHarvestFeastBadges(){return Mn(this)}showRibbonUnveilBanner(t){return xn(this,t)}renderHarvestFeastDialog(){return ge("events"),kn(this)}openMinigameRescue(t){return An(this,t)}enterVisitFromHud(t){return ge("neighbor"),Pn(this,t)}enterHonorTourFromHud(t){return ge("neighbor"),Cn(this,t)}enterFlooMemberVisitFromHud(t,i){return ge("neighbor"),In(this,t,i)}refreshFlooDirectoryFromHud(t){return $n(this,t)}applyAuthoritativeSnapshot(t){Dn(this,t)}exitVisitFromHud(){return Bn(this)}isBuildingFocusMode(){return En(this)}toggleHudRollup(t){return Hn(this,t)}syncHudFocusVisibility(){return Ln(this)}openWorkshopDialog(t){return ge("workshop"),Rn(this,t)}jumpToMissingFarmItem(t){const i=this.sim.locateItemSource(t);if(this.showToast(i.msg,i.kind==="workshop"?"🔥":i.kind==="pasture"?"🐾":"🌱"),typeof i.gx=="number"&&typeof i.gy=="number"&&(this.onFocusGridSmooth?this.onFocusGridSmooth(i.gx,i.gy,1.05):at(this.cam,i.gx,i.gy)),i.kind==="plot"&&i.cropId){const n=i.uid?this.sim.state.buildings.find(l=>l.uid===i.uid):void 0;n&&!n.cropId?this.openSeedTray(i.cropId,n.uid):n&&(this.inspectSelection={kind:"building",uid:n.uid},this.refreshAll())}else if(i.kind==="pasture"&&i.uid){const n=this.sim.state.buildings.find(l=>l.uid===i.uid);n&&!n.pastureAnimalId&&i.animalId?this.openPastureTray(i.animalId,n.uid):n&&(this.inspectSelection={kind:"building",uid:n.uid},this.refreshAll())}else i.kind==="workshop"&&i.uid&&(this.inspectSelection={kind:"building",uid:i.uid},this.refreshAll())}openSuitcaseDialog(t,i){return ge("suitcase"),wr(this,t,i)}getSeedQuizModal(){return this.seedQuizModalPromise??(this.seedQuizModalPromise=Mt(async()=>{const{SeedQuizModalController:t}=await import("./seedQuizModal-B_gnHRwM.js");return{SeedQuizModalController:t}},__vite__mapDeps([0,1,2,3,4,5,6,7])).then(({SeedQuizModalController:t})=>{const i=new t(this.root,this.sim,()=>this.refreshAll(),(n,l)=>this.showToast(n,l),(n,l)=>{const h=kt[n];if(l){const s=this.sim.state.buildings.find(g=>g.uid===l);if(s&&ie(s.itemId)?.isFarmlandPlot&&!s.cropId){const g=this.sim.plantCropOnPlot(s.uid,n),c=!!this.sim.state.sandboxMode||this.sim.getSeedCount(n)>0;this.activeSeedCropId=g.ok&&c?n:null,this.seedTrayOpen=!1,this.pendingSowPlotUid=null,this.inspectSelection=null,this.showToast(g.msg,g.ok?"🌱":"🪙"),this.refreshAll();return}}const p=!!this.sim.state.sandboxMode||this.sim.getSeedCount(n)>0;this.activeSeedCropId=p?n:null,this.seedTrayOpen=!1,this.pendingSowPlotUid=null,this.inspectSelection=null,this.refreshAll(),this.activeSeedCropId&&this.showToast(`${h.name} · ${this.sim.getSeedCount(n)} hạt · chạm hoặc kéo qua ô đất trống để gieo`,h.emoji)});return i.onOpenLeaderboard=()=>this.openLeaderboardDialog("match3"),i}).catch(t=>{throw this.seedQuizModalPromise=null,console.error(t),this.showToast("Chưa mở được Học Viện — hãy bấm lại nhé."),t})),this.seedQuizModalPromise}getLeaderboardModal(){return this.leaderboardModalPromise??(this.leaderboardModalPromise=Mt(async()=>{const{LeaderboardModalController:t}=await import("./leaderboardModal-Dudukdx7.js");return{LeaderboardModalController:t}},__vite__mapDeps([8,5,3,4,6,9,10,11])).then(({LeaderboardModalController:t})=>{const i=new t(this.root,this.sim);return this.leaderboardModal=i,i.onJumpToGame=n=>{const l=this.root.querySelector("#match3Dialog"),h=this.root.querySelector("#puzzleArcadeDialog"),p=this.root.querySelector("#seedQuizDialog");if(n==="match3")h?.close(),p?.close(),this.openMatch3Dialog();else if(n==="farm"){l?.close(),h?.close(),p?.close();const s=this.sim.getFarmScoreSummary();this.showToast(`🌾 Nông Trại · Mốc #${s.currentMilestone} (${s.milestoneXp}/${s.milestoneXpRequired} XP) · Mốc tuần ${s.weeklyMilestonesCleared}/${s.minMilestonesForHouseCup}!`,"🌾")}else n==="seedquiz"?(l?.close(),h?.close(),this.openSeedQuizDialog()):(l?.close(),p?.close(),this.openPuzzleArcadeDialog(n))},i.onVisitNeighbor=n=>{this.root.querySelector("#match3Dialog")?.close(),this.root.querySelector("#puzzleArcadeDialog")?.close(),this.root.querySelector("#seedQuizDialog")?.close(),this.root.querySelector("#neighborDialog")?.close(),this.enterVisitFromHud(n)},i.onOpenNeighborBook=()=>{this.openNeighborDialog("friends")},i.onEnsureMounted=()=>{this.activeAlbumTab="leaderboard",this.renderAlbumDialog()},i}).catch(t=>{throw this.leaderboardModalPromise=null,console.error(t),this.showToast("Chưa mở được Bảng Xếp Hạng — hãy bấm lại nhé."),t})),this.leaderboardModalPromise}async getMatch3Modal(){return this.match3Modal?this.match3Modal:(this.match3ModalPromise||(this.match3ModalPromise=Mt(async()=>{const{Match3ModalController:t}=await import("./match3Modal--BYUcYOT.js");return{Match3ModalController:t}},__vite__mapDeps([12,13,5,3,4,6,14,1,2,15])).then(({Match3ModalController:t})=>(this.match3Modal=new t(this.root,this.sim,()=>this.refreshAll(),(i,n)=>this.showToast(i,n),this.sprites),this.match3Modal.onSwitchToPuzzleArcade=i=>this.openPuzzleArcadeDialog(i),this.match3Modal.onOpenLeaderboard=()=>this.openLeaderboardDialog("match3"),this.match3Modal)).catch(t=>{throw this.match3ModalPromise=null,console.error(t),this.showToast("Chưa mở được màn chơi — hãy bấm lại nhé."),t})),this.match3ModalPromise)}async getPuzzleArcadeModal(){return this.puzzleArcadeModal?this.puzzleArcadeModal:(this.puzzleArcadeModalPromise||(this.puzzleArcadeModalPromise=Mt(async()=>{const{PuzzleArcadeModalController:t}=await import("./puzzleArcadeModal-9OA2guIW.js").then(i=>i.p);return{PuzzleArcadeModalController:t}},__vite__mapDeps([16,13,5,3,4,6,14,1,2,10])).then(({PuzzleArcadeModalController:t})=>(this.puzzleArcadeModal=new t(this.root,this.sim,()=>this.refreshAll(),(i,n)=>this.showToast(i,n),()=>this.openMatch3Dialog(),this.sprites),this.puzzleArcadeModal.onOpenLeaderboard=i=>this.openLeaderboardDialog(i),this.puzzleArcadeModal)).catch(t=>{throw this.puzzleArcadeModalPromise=null,console.error(t),this.showToast("Chưa mở được màn chơi — hãy bấm lại nhé."),t})),this.puzzleArcadeModalPromise)}openHouseCupAndLeaderboardDialog(t="cup"){if(ge("album"),this.closeHudPopovers(),this.root.querySelector("#neighborDialog")?.close(),t==="leaderboard"){this.openLeaderboardDialog();return}this.activeAlbumTab="cup",this.renderAlbumDialog();const i=this.root.querySelector("#albumDialog");i&&!i.open&&i.showModal(),this.getLeaderboardModal().then(n=>{n.configure(this.sim.getLastPlayedMinigame()),n.syncCloud()},()=>{})}openLeaderboardDialog(t,i){ge("album"),this.closeHudPopovers(),this.root.querySelector("#neighborDialog")?.close();const n=t??this.sim.getLastPlayedMinigame();this.activeAlbumTab="leaderboard",this.getLeaderboardModal().then(l=>{l.configure(n,i),this.renderAlbumDialog();const h=this.root.querySelector("#albumDialog");h&&!h.open&&h.showModal(),l.syncCloud()},()=>{})}openMatch3Dialog(t,i=!1){this.closeHudPopovers(),this.hideOpenFloatingTrays(),this.sim.setLastPlayedMinigame("match3"),this.getMatch3Modal().then(n=>{n.open(t,i),bs(this)},()=>{})}openPuzzleArcadeDialog(t,i,n=!1){this.closeHudPopovers(),this.hideOpenFloatingTrays(),t&&this.sim.setLastPlayedMinigame(t),this.getPuzzleArcadeModal().then(l=>{l.open(t,i,n),bs(this)},()=>{})}openSeedQuizDialog(t,i,n,l,h,p){this.closeHudPopovers(),this.hideOpenFloatingTrays(),i||this.sim.setLastPlayedMinigame("seedquiz"),this.getSeedQuizModal().then(s=>{s.open(t,i,n,l,h,p),bs(this)},()=>{})}openLastPlayedMinigame(){this.closeHudPopovers();const t=this.sim.getLastPlayedMinigame();if(t==="farm"){const i=this.sim.getRequiredLevelTrial()?.kind;i&&i!=="match3"?this.openPuzzleArcadeDialog(i):this.openMatch3Dialog();return}t==="match3"?this.openMatch3Dialog():t==="seedquiz"?this.openSeedQuizDialog():this.openPuzzleArcadeDialog(t)}openTrialMinigame(t){if(this.closeHudPopovers(),!t){this.openLastPlayedMinigame();return}t==="match3"?this.openMatch3Dialog():this.openPuzzleArcadeDialog(t)}closeHudPopovers(){return Fn(this)}collapseBuildDock(){return _n(this)}hasOpenFloatingTray(){return Nn(this)}hideOpenFloatingTrays(){return qn(this)}positionFloatingPopover(t,i){return zn(this,t,i)}toggleManagePopover(t){return On(this,t)}toggleWeatherPopover(t){return Un(this,t)}renderWeatherPopover(){return Vn(this)}animateSickleTo(t){return Wn(this,t)}spawnFlyReward(t,i,n,l){return Gn(this,t,i,n,l)}bindEvents(){return Kn(this)}showToast(t,i="🦉"){return jn(this,t,i)}showOfflineModal(t){return Xn(this,t)}refreshFloatingBanner(){return Qn(this)}openSeedTray(t,i){return Yn(this,t,i)}closeSeedTray(){return Jn(this)}toggleSeedTray(){return Zn(this)}openPastureTray(t,i){return eo(this,t,i)}closePastureTray(){return to(this)}togglePastureTray(){return so(this)}renderSeedTray(){return io(this)}renderPastureTray(){return ao(this)}askConfirm(t){const i=this.root.querySelector("#confirmDialog");return i.querySelector("#confirmDialogText").textContent=t,new Promise(n=>{let l=!1;i.querySelector("#btnConfirmDelete").onclick=()=>{l=!0,i.close()},i.querySelector("#btnConfirmKeep").onclick=()=>i.close(),i.onclose=()=>{i.onclose=null,n(l)},i.showModal()})}refreshTouchConfirmBar(){return no(this)}refreshAll(){return oo(this)}refreshHeaderClock(){return ro(this)}refreshHeader(){return lo(this)}syncProgressiveHudVisibility(){return co(this)}refreshQuestTracker(){return ho(this)}refreshDock(){return uo(this)}renderStaffDrawer(t){return go(this,t)}syncContextualMapToolsBar(){return po(this)}renderInspector(){return mo(this)}renderFinanceDialog(){return fo(this)}openHouseCupIntroDialog(){return vo(this)}openDailyProphetDialog(){ge("megaSystems"),sr(this,this.root.querySelector("#dailyProphetDialog"))}openHogwartsExpressDialog(){ge("megaSystems"),lr(this,this.root.querySelector("#hogwartsExpressDialog"))}openDobbyHelperDialog(){ge("megaSystems"),pr(this,this.root.querySelector("#dobbyHelperDialog"))}openRiverFishingDialog(t){ge("megaSystems"),br(this,this.root.querySelector("#riverFishingDialog"),t)}renderHouseCupIntroDialog(){return yo(this)}renderAlbumDialog(){return ge("album"),bo(this)}renderQuestDialog(){return ge("quest"),wo(this)}handleStoryStepResult(t,i=!1){return So(this,t,i)}renderRoadmapDialog(){return To(this)}updateWorkshopLiveTimers(){return Mo(this)}renderWorkshopDialog(){return ge("workshop"),xo(this)}renderSettingsDialog(){return ge("settings"),ko(this)}refreshSuitcaseBadge(){return Sr(this)}updateSuitcaseLiveTimers(){return Tr(this)}renderSuitcaseDialog(){return ge("suitcase"),be(this)}syncLiveNeighborSocialUI(){return Ao(this)}refreshNeighborBadges(){return Po(this)}renderVisitorDockBar(){return(this.sim.getActiveHonorGardenTour()||this.sim.getActiveVisitingNeighbor())&&ge("neighbor"),Co(this)}renderNeighborDialog(){return ge("neighbor"),Io(this)}panCameraToTutorialTarget(){return $o(this)}resolveTutorialHudTarget(){return Do(this)}updateTutorialHudSpotlight(){return Bo(this)}hideTutorialPopover(t){return Eo(this,t)}showTutorialPopover(t){return Ho(this,t)}renderTutorialCoach(){return Lo(this)}handleTutorialPrimaryAction(t){return Ro(this,t)}getEffectiveA11ySettings(){const t=this.sim.state.a11ySettings;return{colorblindMode:t?.colorblindMode??Zt.colorblindMode,fontScale:t?.fontScale??Zt.fontScale,highContrast:t?.highContrast??Zt.highContrast,keyboardFocusVisible:t?.keyboardFocusVisible??!0,volumes:{...Zt.volumes,...t?.volumes??{}}}}applyStoredA11ySettings(){const t=this.getEffectiveA11ySettings();Fo(t),this.sim.audio?.ceiling&&_o(t,this.sim.audio)}playStoryCutscene(t){const i=Qa.find(l=>l.id===t);if(!i)return;if(this.sim.state.level<i.unlockLevel&&!this.sim.isHeadmasterPreview){this.showToast(`Cần đạt Cấp ${i.unlockLevel} để mở khoá ${i.titleVi}!`,"🔒");return}this.root.querySelector("#albumDialog")?.close(),this.sim.audio.playSpell(),this.showToast(`🎬 ${i.titleVi}`,"🎬");let n=120;i.keyframes.forEach((l,h)=>{window.setTimeout(()=>{at(this.cam,l.cameraFocusGx,l.cameraFocusGy),this.onCameraJump?.(),this.showToast(`🎬 ${l.captionVi}`,h===i.keyframes.length-1?"✨":"🕯️"),i.chapterNumber===3&&h===i.keyframes.length-1&&this.sim.launchFireworksShow(10)},n),n+=l.durationMs})}}const xr="/game/trang-trai-hang-soc/sprites/ui_icon_golden_sickle.webp",kr="/game/trang-trai-hang-soc/sprites/ui_icon_watering_can.webp",Pi="/game/trang-trai-hang-soc/sprites/ui_icon_crop_ottery_wheat.webp",Ar="/game/trang-trai-hang-soc/sprites/ui_icon_crop_burrow_apple.webp",Pr=8,Cr=6,Ir={grain:"Ngũ cốc",produce:"Rau củ",flower:"Hoa cảnh",magical:"Thảo dược"};function ct(o,t,i,n,l){return i<t?Math.max(4,Math.round((n-l)/2)):Math.max(t,Math.min(i,o))}function $r(o){return o<=1?[-90]:o===2?[-116,-64]:o===3?[-138,-90,-42]:o===4?[-156,-112,-68,-24]:o===5?[-178,-134,-90,-46,-2]:[-182,-142,-108,-72,-38,2]}class Dr{constructor(t,i,n){m(this,"mountParent");m(this,"sim");m(this,"callbacks");m(this,"root");m(this,"activeState",null);m(this,"dragSession",null);m(this,"countdownTimer",null);m(this,"suppressedClickTarget",null);m(this,"previousFocusEl",null);m(this,"destroyed",!1);m(this,"handleDocPointerDown");m(this,"handleDocKeyDown");m(this,"handleWindowPointerMove");m(this,"handleWindowPointerUp");m(this,"handleWindowPointerCancel");m(this,"handleWindowResize");this.mountParent=t,this.sim=i,this.callbacks=n,this.root=document.createElement("div"),this.root.className="hs-diegetic-overlay-root",this.root.dataset.hdMode="closed",this.root.hidden=!0,this.mountParent.appendChild(this.root),this.handleDocPointerDown=l=>{if(!this.activeState)return;const h=l.target;h&&this.root.contains(h)||this.close()},this.handleDocKeyDown=l=>{l.key==="Escape"&&this.activeState&&(l.preventDefault(),this.close())},this.handleWindowPointerMove=l=>{const h=this.dragSession;if(!h)return;const p=typeof l.pointerId=="number"?l.pointerId:0;if(p!==h.pointerId||!h.canDrag||h.startedSwipe)return;if(Math.hypot(l.clientX-h.startX,l.clientY-h.startY)>Pr){h.startedSwipe=!0,this.suppressedClickTarget=h.targetEl;const{tool:g,cropId:c,plotUid:d}=h;this.clearDragSession(),this.close(),this.callbacks.onStartSwipeTool(g,c,l.clientX,l.clientY,p,d)}},this.handleWindowPointerUp=l=>{const h=this.dragSession;if(!h||(typeof l.pointerId=="number"?l.pointerId:0)!==h.pointerId)return;const{tool:s,cropId:g,plotUid:c,startedSwipe:d,targetEl:e}=h;this.clearDragSession(),d||(this.suppressedClickTarget=e,this.close(),this.callbacks.onTapQuickAction(s,g,c))},this.handleWindowPointerCancel=l=>{const h=this.dragSession;!h||(typeof l.pointerId=="number"?l.pointerId:0)!==h.pointerId||this.clearDragSession()},this.handleWindowResize=()=>{this.activeState&&this.close()},document.addEventListener("pointerdown",this.handleDocPointerDown),document.addEventListener("keydown",this.handleDocKeyDown),window.addEventListener("resize",this.handleWindowResize)}isOpen(){return this.activeState!==null}openPlotWheel(t,i,n){if(this.destroyed)return;const l=this.findPlot(t);if(!l){this.close();return}const h=Date.now();if(l.constructEndsAt>h){this.close();return}this.stopCountdownTimer(),this.clearDragSession(),this.activeState={kind:"plot",plotUid:t,screenX:i,screenY:n},this.root.hidden=!1,l.cropId&&l.cropReadyAt&&h>=l.cropReadyAt?this.renderRipePlotWheel(l,i,n):l.cropId&&l.cropReadyAt&&h<l.cropReadyAt?this.renderGrowingPlotWheel(l,i,n,h):l.cropId?this.renderRipePlotWheel(l,i,n):this.renderEmptyPlotSeedArc(l,i,n)}openPastureWheel(t,i,n){if(this.destroyed)return;const l=this.findPlot(t);if(!l||!l.pastureAnimalId){this.close();return}const h=Date.now();if(l.constructEndsAt>h){this.close();return}this.stopCountdownTimer(),this.clearDragSession(),this.activeState={kind:"pasture",pastureUid:t,screenX:i,screenY:n},this.root.hidden=!1,!l.pastureReadyAt||h>=l.pastureReadyAt?this.renderReadyPastureWheel(l,i,n):this.renderGrazingPastureWheel(l,i,n,h)}openOrchardRevivePopover(t,i,n){if(this.destroyed)return;const l=this.findPlot(t);if(!l||l.constructEndsAt>Date.now()){this.close();return}this.stopCountdownTimer(),this.clearDragSession(),this.activeState={kind:"orchard",orchardUid:t,screenX:i,screenY:n},this.root.hidden=!1,this.renderOrchardRevivePopover(l,i,n)}openVisitorPopover(t,i,n){if(this.destroyed)return;const l=Date.now(),p=this.sim.getFarmVisitors(l).find(s=>s.id===t);if(!p||p.arrivesAt&&p.arrivesAt>l){this.close();return}this.stopCountdownTimer(),this.clearDragSession(),this.activeState={kind:"visitor",visitorId:t,screenX:i,screenY:n},this.root.hidden=!1,this.renderVisitorPopover(p,i,n)}close(){this.stopCountdownTimer(),this.clearDragSession();const t=this.previousFocusEl;this.previousFocusEl=null,this.activeState=null,this.root.dataset.hdMode="closed",this.root.innerHTML="",this.root.hidden=!0,t&&t.isConnected&&typeof t.focus=="function"&&t.focus({preventScroll:!0})}destroy(){this.destroyed||(this.destroyed=!0,this.close(),document.removeEventListener("pointerdown",this.handleDocPointerDown),document.removeEventListener("keydown",this.handleDocKeyDown),window.removeEventListener("resize",this.handleWindowResize),this.root.remove())}findPlot(t){return this.sim.state.buildings.find(i=>i.uid===t)}getViewportBounds(){const t=typeof window<"u"?window.visualViewport:null,i=Math.max(320,Math.round(t?.width||window.innerWidth||this.mountParent.clientWidth||1024)),n=Math.max(320,Math.round(t?.height||window.innerHeight||this.mountParent.clientHeight||768)),l=i<=480,h=n<480;let p=0,s=0,g=0,c=0;try{const d=window.getComputedStyle(this.root);p=Number.parseFloat(d.paddingTop)||0,s=Number.parseFloat(d.paddingRight)||0,g=Number.parseFloat(d.paddingBottom)||0,c=Number.parseFloat(d.paddingLeft)||0}catch{}return{vw:i,vh:n,padLeft:Math.round(Math.max(l?12:16,c)),padRight:Math.round(Math.max(l?12:16,s)),padTop:Math.round(Math.max(h?12:l?64:68,p+(h?4:52))),padBottom:Math.round(Math.max(h?14:l?88:80,g+(h?8:12)))}}stopCountdownTimer(){this.countdownTimer!==null&&(window.clearInterval(this.countdownTimer),this.countdownTimer=null)}clearDragSession(){this.dragSession&&(this.dragSession.targetEl.classList.remove("is-pressing"),this.dragSession=null),window.removeEventListener("pointermove",this.handleWindowPointerMove),window.removeEventListener("pointerup",this.handleWindowPointerUp),window.removeEventListener("pointercancel",this.handleWindowPointerCancel)}bindDraggableToolHandle(t,i,n,l,h){t.addEventListener("pointerdown",p=>{if(p.pointerType==="mouse"&&p.button!==0)return;p.stopPropagation(),p.preventDefault(),this.clearDragSession();const s=typeof p.pointerId=="number"?p.pointerId:0;t.classList.add("is-pressing"),this.dragSession={tool:i,cropId:n,plotUid:l,pointerId:s,startX:p.clientX,startY:p.clientY,canDrag:h,startedSwipe:!1,targetEl:t},window.addEventListener("pointermove",this.handleWindowPointerMove),window.addEventListener("pointerup",this.handleWindowPointerUp),window.addEventListener("pointercancel",this.handleWindowPointerCancel)}),t.addEventListener("click",p=>{if(p.stopPropagation(),this.suppressedClickTarget===t){this.suppressedClickTarget=null;return}this.close(),this.callbacks.onTapQuickAction(i,n,l)})}renderRipePlotWheel(t,i,n){this.root.dataset.hdMode="ripe";const l=t.cropId?kt[t.cropId]:null,h=l?`
        <div class="hs-radial-crop-chip">
          <img src="${ms(l.id)}" alt="${k(l.name)}" draggable="false" />
          <span class="hs-radial-crop-name">${k(l.name)}</span>
        </div>
      `:"";this.root.innerHTML=`
      <div class="hs-radial-panel hs-radial-ripe" role="group" aria-label="Công cụ thu hoạch luống chín">
        ${h}
        <div class="hs-radial-handle-wrap">
          <button
            type="button"
            class="hs-radial-handle is-sickle"
            data-hd-drag-tool="sickle"
            data-hd-plot-uid="${k(t.uid)}"
            aria-label="Kéo gặt ${l?k(l.name):"nông sản"}"
            title="Chạm để gặt nhanh hoặc kéo quét qua các luống chín"
          >
            <img class="hs-radial-handle-img" src="${xr}" alt="" aria-hidden="true" draggable="false" />
            <span class="hs-radial-handle-tag">Kéo gặt</span>
          </button>
        </div>
        <div class="hs-radial-actions-row">
          <button
            type="button"
            class="hs-radial-pill-btn"
            data-hd-action="inspector"
            data-hd-plot-uid="${k(t.uid)}"
          >Chi tiết</button>
        </div>
      </div>
    `;const p=this.root.querySelector(".hs-radial-panel");p&&this.positionBoxNearAnchor(p,i,n,176,172,118);const s=this.root.querySelector('[data-hd-drag-tool="sickle"]');s&&this.bindDraggableToolHandle(s,"sickle",null,t.uid,!0),this.bindSimpleButton('[data-hd-action="inspector"]',()=>{this.close(),this.callbacks.onOpenPlotInspector(t.uid)})}renderGrowingPlotWheel(t,i,n,l){this.root.dataset.hdMode="growing";const h=t.cropId?kt[t.cropId]:null,p=Math.max(1,Math.ceil(((t.cropReadyAt??l)-l)/1e3)),s=Math.max(0,Math.floor(this.sim.state.morningDewPhials??0)),g=s>0||!!this.sim.state.sandboxMode,c=!t.cropWateredBoost,d=c?`
        <div class="hs-radial-handle-wrap">
          <button
            type="button"
            class="hs-radial-handle is-water"
            data-hd-drag-tool="water"
            data-hd-plot-uid="${k(t.uid)}"
            aria-label="Kéo tưới giảm 30% thời gian lớn"
            title="Chạm để tưới nhanh hoặc kéo quét tưới toàn bộ luống đang lớn"
          >
            <img class="hs-radial-handle-img" src="${kr}" alt="" aria-hidden="true" draggable="false" />
            <span class="hs-radial-handle-tag">Kéo tưới -30%</span>
          </button>
        </div>
      `:'<div class="hs-radial-watered-badge">💧 Đã tưới -30%</div>',e=g?`
        <button
          type="button"
          class="hs-radial-pill-btn is-dew"
          data-hd-action="morning-dew"
          data-hd-plot-uid="${k(t.uid)}"
          title="Dùng Bình Sương Mai giúp cây chín nhanh hơn"
        >
          <span>🧪 Sương Mai</span>
          <span class="hs-dew-count">${this.sim.state.sandboxMode?"∞":`×${s}`}</span>
        </button>
      `:"";this.root.innerHTML=`
      <div class="hs-radial-panel hs-radial-growing" role="group" aria-label="Công cụ chăm sóc luống đang lớn">
        <div class="hs-radial-crop-chip">
          ${h?`<img src="${ms(h.id)}" alt="${k(h.name)}" draggable="false" />`:""}
          <span class="hs-radial-crop-name">${k(h?.name??"Luống cây")}</span>
          <span class="hs-radial-countdown" data-hd-countdown>⏳ ${je(p)}</span>
        </div>
        ${d}
        <div class="hs-radial-actions-row">
          ${e}
          <button
            type="button"
            class="hs-radial-pill-btn"
            data-hd-action="inspector"
            data-hd-plot-uid="${k(t.uid)}"
          >Chi tiết</button>
        </div>
      </div>
    `;const B=this.root.querySelector(".hs-radial-panel");if(B){const P=g?256:210,N=c?182:142;this.positionBoxNearAnchor(B,i,n,P,N,c?122:96)}const $=this.root.querySelector('[data-hd-drag-tool="water"]');$&&this.bindDraggableToolHandle($,"water",null,t.uid,!0),this.bindSimpleButton('[data-hd-action="morning-dew"]',()=>{this.close(),this.callbacks.onUseMorningDew(t.uid)}),this.bindSimpleButton('[data-hd-action="inspector"]',()=>{this.close(),this.callbacks.onOpenPlotInspector(t.uid)}),this.countdownTimer=window.setInterval(()=>{if(this.destroyed||!this.activeState||this.activeState.kind!=="plot"){this.stopCountdownTimer();return}const P=this.findPlot(t.uid);if(!P||!P.cropId){this.close();return}const N=Date.now();if(!P.cropReadyAt||N>=P.cropReadyAt){this.dragSession||this.openPlotWheel(t.uid,i,n);return}const Q=Math.max(1,Math.ceil((P.cropReadyAt-N)/1e3)),J=this.root.querySelector("[data-hd-countdown]");J&&(J.textContent=`⏳ ${je(Q)}`)},1e3)}renderEmptyPlotSeedArc(t,i,n){this.root.dataset.hdMode="empty";const l=!!this.sim.state.sandboxMode,h=Object.values(kt).filter(E=>l||this.sim.state.level>=E.unlockLevel).map(E=>({crop:E,plantable:this.sim.getPlantableSeedCount(E.id)})).sort((E,W)=>{const z=E.plantable>0?1:0,se=W.plantable>0?1:0;return se!==z?se-z:W.plantable!==E.plantable?W.plantable-E.plantable:E.crop.unlockLevel!==W.crop.unlockLevel?E.crop.unlockLevel-W.crop.unlockLevel:E.crop.growSec-W.crop.growSec}).slice(0,Cr),p=this.getViewportBounds(),s=Math.max(280,p.vw-p.padLeft-p.padRight),g=p.vw<=480,c=g?362:394,d=Math.min(c,s),e=d/c,B=g?250:262,$=(g?150:162)*e,P=(g?110:116)*e,N=d/2,Q=g?148:156,J=this.sim.getPlotEffectiveSoilTier(t),ee=oa(J),ae=this.sim.state.plotSoilState?.[`${t.gx},${t.gy}`],ne=ae?.lastFamily?Ir[ae.lastFamily]??ae.lastFamily:null,H=ne?`🌱 Đất ${ee.labelRom} · 🍀 ×2 nếu khác họ ${ne}`:`🌱 Đất ${ee.labelRom} · ${ee.nameVi}`,q=$r(h.length),A=h.map(({crop:E,plantable:W},z)=>{const se=q[z]*Math.PI/180,re=Math.round(N+Math.cos(se)*$),de=Math.round(Q+Math.sin(se)*P),we=this.sim.state.cropMastery?.[E.id]??0,Y=na(0,!1,we,E.growSec).growSec,he=Bi(Y),Fe=W>0||l,Xe=z*22;return`
          <button
            type="button"
            class="hs-seed-arc-tile ${Fe?"has-seed":"is-empty-stock"}"
            data-hd-drag-tool="seed"
            data-hd-crop-id="${k(E.id)}"
            data-hd-plot-uid="${k(t.uid)}"
            data-hd-can-drag="${Fe?"1":"0"}"
            style="left:${re}px;top:${de}px;animation-delay:${Xe}ms;"
            aria-label="${k(E.name)} (×${W}, ${he})"
            title="${k(E.name)} · ×${W} · ${he}"
          >
            <img class="hs-seed-arc-img" src="${ms(E.id)}" alt="" aria-hidden="true" draggable="false" />
            <span class="hs-seed-arc-count">×${W}</span>
            <span class="hs-seed-arc-time">${k(he)}</span>
          </button>
        `}).join("");this.root.innerHTML=`
      <div
        class="hs-radial-seed-arc"
        role="group"
        aria-label="Vòng chọn hạt giống nhanh"
        style="width:${d}px;height:${B}px;"
      >
        <div class="hs-seed-arc-halo" aria-hidden="true"></div>
        ${A}
        <div class="hs-seed-arc-footer">
          <span class="hs-seed-soil-pill" data-hd-soil-hint>${k(H)}</span>
          <span class="hs-seed-arc-hint">Kéo gieo lên đất</span>
          <div class="hs-seed-arc-btns">
            <button
              type="button"
              class="hs-radial-pill-btn is-primary"
              data-hd-action="all-seeds"
              data-hd-plot-uid="${k(t.uid)}"
            >🌱 Tất cả</button>
            <button
              type="button"
              class="hs-radial-pill-btn"
              data-hd-action="inspector"
              data-hd-plot-uid="${k(t.uid)}"
            >Chi tiết</button>
          </div>
        </div>
      </div>
    `;const L=this.root.querySelector(".hs-radial-seed-arc");if(L){const E=ct(Math.round(i-d/2),p.padLeft,p.vw-p.padRight-d,p.vw,d),W=Math.round(n-Q-10),z=ct(W,p.padTop,p.vh-p.padBottom-B,p.vh,B);L.style.left=`${E}px`,L.style.top=`${z}px`}this.root.querySelectorAll('[data-hd-drag-tool="seed"]').forEach(E=>{const W=E.dataset.hdCropId;if(!W)return;const z=E.dataset.hdCanDrag==="1";this.bindDraggableToolHandle(E,"seed",W,t.uid,z)}),this.bindSimpleButton('[data-hd-action="all-seeds"]',()=>{this.close(),this.callbacks.onOpenFullSeedTray(t.uid)}),this.bindSimpleButton('[data-hd-action="inspector"]',()=>{this.close(),this.callbacks.onOpenPlotInspector(t.uid)})}renderReadyPastureWheel(t,i,n){this.root.dataset.hdMode="pasture_ready";const l=t.pastureAnimalId?ni[t.pastureAnimalId]:null,h=l?.goodId?Ds[l.goodId]:null,p=h?`/game/trang-trai-hang-soc/sprites/${h.iconKey}.webp`:"/game/trang-trai-hang-soc/sprites/ui_icon_egg_basket.webp",s=l?`/game/trang-trai-hang-soc/sprites/${l.spritePair[0]}.webp`:p,g=l?Math.round(l.sellValue*(t.pastureGourmetBoost?1.5:1)):0;this.root.innerHTML=`
      <div class="hs-radial-panel hs-radial-pasture-ready" role="group" aria-label="Công cụ thu hoạch đồng cỏ">
        <div class="hs-radial-crop-chip">
          <img src="${s}" alt="${k(l?.name??"Đồng cỏ")}" draggable="false" />
          <span class="hs-radial-crop-name">${k(l?.name??"Đồng cỏ")}</span>
          ${g>0?`<span class="hs-radial-countdown">+🪙${g}</span>`:""}
        </div>
        <div class="hs-radial-handle-wrap">
          <button
            type="button"
            class="hs-radial-handle is-pasture-harvest"
            data-hd-drag-tool="pasture_harvest"
            data-hd-plot-uid="${k(t.uid)}"
            aria-label="Kéo thu hoạch ${k(l?.name??"đồng cỏ")}"
            title="Chạm để thu hoạch nhanh hoặc kéo quét qua các đồng cỏ đã sẵn sàng"
          >
            <img class="hs-radial-handle-img" src="${p}" alt="" aria-hidden="true" draggable="false" />
            <span class="hs-radial-handle-tag">Kéo thu hoạch</span>
          </button>
        </div>
        <div class="hs-radial-actions-row">
          <button
            type="button"
            class="hs-radial-pill-btn"
            data-hd-action="inspector"
            data-hd-plot-uid="${k(t.uid)}"
          >Chi tiết</button>
        </div>
      </div>
    `;const c=this.root.querySelector(".hs-radial-panel");c&&this.positionBoxNearAnchor(c,i,n,196,178,122);const d=this.root.querySelector('[data-hd-drag-tool="pasture_harvest"]');d&&this.bindDraggableToolHandle(d,"pasture_harvest",null,t.uid,!0),this.bindSimpleButton('[data-hd-action="inspector"]',()=>{this.close(),this.callbacks.onOpenPlotInspector(t.uid)})}renderGrazingPastureWheel(t,i,n,l){this.root.dataset.hdMode="pasture_grazing";const h=t.pastureAnimalId?ni[t.pastureAnimalId]:null,p=h?`/game/trang-trai-hang-soc/sprites/${h.spritePair[0]}.webp`:Pi,s=Math.max(1,Math.ceil(((t.pastureReadyAt??l)-l)/1e3)),g=!!this.sim.state.sandboxMode,c=Math.max(0,Math.floor(this.sim.state.morningDewPhials??0)),d=c>0||g,e=!t.pastureFedBoost,B=this.sim.getAvailableGourmetFeedCrop(),$=B?kt[B]:null,P=B?this.sim.getFarmItemCount(B):0,N=!t.pastureGourmetBoost&&(g||!!$),Q=e?`
        <div class="hs-radial-handle-wrap">
          <button
            type="button"
            class="hs-radial-handle is-feed"
            data-hd-drag-tool="feed"
            data-hd-plot-uid="${k(t.uid)}"
            aria-label="Kéo cho ăn Cỏ Mật giảm 35% thời gian"
            title="Chạm để cho ăn hoặc kéo quét qua các đồng cỏ đang chăn thả"
          >
            <img class="hs-radial-handle-img" src="${Pi}" alt="" aria-hidden="true" draggable="false" />
            <span class="hs-radial-handle-tag">🌾 Cỏ Mật (−35%)</span>
          </button>
        </div>
      `:'<div class="hs-radial-watered-badge is-fed">🌾 Đã ăn Cỏ Mật (−35%)</div>',J=$?`${$.name} (${g?"∞":P}/${fs})`:`Cần ${fs} nông sản`,ee=t.pastureGourmetBoost?'<span class="hs-radial-pill-btn is-gourmet-done">✓ Bữa Thượng Hạng (×2 · +2 🌿)</span>':`
        <button
          type="button"
          class="hs-radial-pill-btn is-gourmet"
          data-hd-action="pasture-gourmet"
          data-hd-plot-uid="${k(t.uid)}"
          ${N?"":"disabled"}
          title="Cho ăn ${fs} nông sản để nhận ×2 sản vật &amp; +2 Phân Ủ"
        >
          <span>🌽 Bữa Thượng Hạng (×2 &amp; +2 🌿)</span>
          <span class="hs-gourmet-sub">${k(J)}</span>
        </button>
      `,ae=d?`
        <button
          type="button"
          class="hs-radial-pill-btn is-dew"
          data-hd-action="morning-dew"
          data-hd-plot-uid="${k(t.uid)}"
          title="Dùng 1 Bình Sương Mai rút ngắn 15 phút"
        >
          <span>🧪 Sương Mai</span>
          <span class="hs-dew-count">${g?"∞":`×${c}`}</span>
        </button>
      `:"";this.root.innerHTML=`
      <div class="hs-radial-panel hs-radial-pasture-grazing" role="group" aria-label="Công cụ chăm sóc đồng cỏ">
        <div class="hs-radial-crop-chip">
          <img src="${p}" alt="${k(h?.name??"Đồng cỏ")}" draggable="false" />
          <span class="hs-radial-crop-name">${k(h?.name??"Đồng cỏ")}</span>
          <span class="hs-radial-countdown" data-hd-countdown>⏳ ${je(s)}</span>
        </div>
        ${Q}
        <div class="hs-radial-actions-row hs-pasture-actions-row">
          ${ee}
        </div>
        <div class="hs-radial-actions-row">
          ${ae}
          <button
            type="button"
            class="hs-radial-pill-btn"
            data-hd-action="inspector"
            data-hd-plot-uid="${k(t.uid)}"
          >Chi tiết</button>
        </div>
      </div>
    `;const ne=this.root.querySelector(".hs-radial-panel");if(ne){const A=e?242:196;this.positionBoxNearAnchor(ne,i,n,286,A,e?156:126)}const H=this.root.querySelector('[data-hd-drag-tool="feed"]');H&&this.bindDraggableToolHandle(H,"feed",null,t.uid,!0),this.bindSimpleButton('[data-hd-action="pasture-gourmet"]',()=>{N&&(this.close(),this.callbacks.onFeedPastureGourmet?.(t.uid))}),this.bindSimpleButton('[data-hd-action="morning-dew"]',()=>{this.close(),this.callbacks.onUseMorningDew(t.uid)}),this.bindSimpleButton('[data-hd-action="inspector"]',()=>{this.close(),this.callbacks.onOpenPlotInspector(t.uid)}),this.countdownTimer=window.setInterval(()=>{if(this.destroyed||!this.activeState||this.activeState.kind!=="pasture"){this.stopCountdownTimer();return}const q=this.findPlot(t.uid);if(!q||!q.pastureAnimalId){this.close();return}const A=Date.now();if(!q.pastureReadyAt||A>=q.pastureReadyAt){this.dragSession||this.openPastureWheel(t.uid,i,n);return}const L=Math.max(1,Math.ceil((q.pastureReadyAt-A)/1e3)),E=this.root.querySelector("[data-hd-countdown]");E&&(E.textContent=`⏳ ${je(L)}`)},1e3)}renderOrchardRevivePopover(t,i,n){this.root.dataset.hdMode="orchard_revive";const l=!!this.sim.state.sandboxMode,h=Math.max(0,Math.floor(this.sim.state.herbalCompost??0)),p=!!t.needsTreeRevival&&(l||h>=1),s=l?"Phân Ủ: ∞ / 1":`Phân Ủ: ${h} / 1`;typeof document<"u"&&typeof HTMLElement<"u"&&document.activeElement instanceof HTMLElement&&!this.root.contains(document.activeElement)&&(this.previousFocusEl=document.activeElement),this.root.innerHTML=`
      <div
        class="hs-visitor-popover hs-orchard-popover is-above"
        role="dialog"
        tabindex="-1"
        aria-label="Hồi sinh Vườn Táo Hang Sóc"
      >
        <div class="hs-visitor-head">
          <div class="hs-visitor-name">🍎 Vườn Táo Cần Hồi Sinh</div>
          <button
            type="button"
            class="hs-visitor-close"
            data-hd-action="close"
            aria-label="Đóng bảng hồi sinh vườn táo"
          ><span>✕</span></button>
        </div>
        <p class="hs-visitor-quote">${t.needsTreeRevival?"Cây táo đã hết sức sau 3 vụ thu hoạch. Bón 1 Phân Ủ Thảo Dược để xanh tươi trở lại và nhận ngay +2 Táo!":`Vườn táo đang xanh tốt (còn ${Math.max(0,3-(t.orchardHarvestsUsed??0))}/3 vụ).`}</p>
        <div class="hs-visitor-offer-box">
          <div class="hs-visitor-item-wrap">
            <img
              class="hs-visitor-item-img"
              src="${Ar}"
              alt="Táo Đỏ Hang Sóc"
              draggable="false"
            />
          </div>
          <div class="hs-visitor-offer-info">
            <div class="hs-visitor-item-line">Hồi sinh +2 🍎 Táo Đỏ</div>
            <div class="hs-visitor-stock-line">
              <span class="hs-visitor-stock-pill ${p?"is-ready":"is-short"}">${s}</span>
            </div>
          </div>
        </div>
        <div class="hs-visitor-actions">
          <button
            type="button"
            class="hs-visitor-btn is-accept"
            data-hd-action="orchard-revive"
            data-hd-plot-uid="${k(t.uid)}"
            ${p?"":"disabled"}
          >🌿 Hồi sinh ngay (1 Phân Ủ)</button>
          <button
            type="button"
            class="hs-visitor-btn is-dismiss"
            data-hd-action="inspector"
            data-hd-plot-uid="${k(t.uid)}"
          >Chi tiết</button>
        </div>
      </div>
    `;const g=this.root.querySelector(".hs-visitor-popover");if(g){const c=this.getViewportBounds(),d=g.getBoundingClientRect(),e=d.width>0?Math.round(d.width):Math.min(308,c.vw-c.padLeft-c.padRight),B=d.height>0?Math.round(d.height):212,$=ct(Math.round(i-e/2),c.padLeft,c.vw-c.padRight-e,c.vw,e),P=Math.round(n-B-22),N=P<c.padTop,Q=N?Math.round(n+24):P,J=ct(Q,c.padTop,c.vh-c.padBottom-B,c.vh,B);g.classList.toggle("is-above",!N),g.classList.toggle("is-below",N),g.style.left=`${$}px`,g.style.top=`${J}px`;const ee=Math.max(24,Math.min(e-24,Math.round(i-$)));g.style.setProperty("--hs-tail-x",`${ee}px`),g.addEventListener("pointerdown",ae=>{ae.stopPropagation()}),typeof g.focus=="function"&&g.focus({preventScroll:!0})}this.bindSimpleButton('[data-hd-action="orchard-revive"]',()=>{p&&(this.close(),this.callbacks.onReviveOrchard?.(t.uid))}),this.bindSimpleButton('[data-hd-action="inspector"]',()=>{this.close(),this.callbacks.onOpenPlotInspector(t.uid)}),this.bindSimpleButton('[data-hd-action="close"]',()=>{this.close()})}renderVisitorPopover(t,i,n){this.root.dataset.hdMode="visitor";const l=as(t.itemId),h=this.sim.getFarmItemCount(t.itemId),p=!!this.sim.state.sandboxMode,s=p||h>=t.qty,g=p?`Kho: ∞ / ${t.qty}`:`Kho: ${h} / ${t.qty}`;typeof document<"u"&&typeof HTMLElement<"u"&&document.activeElement instanceof HTMLElement&&!this.root.contains(document.activeElement)&&(this.previousFocusEl=document.activeElement),this.root.innerHTML=`
      <div
        class="hs-visitor-popover is-above"
        role="dialog"
        tabindex="-1"
        aria-label="Đề nghị mua hàng của ${k(t.visitorName)}"
      >
        <div class="hs-visitor-head">
          <div class="hs-visitor-name">${k(t.visitorName)}</div>
          <button
            type="button"
            class="hs-visitor-close"
            data-hd-action="close"
            aria-label="Đóng đề nghị khách ghé thăm"
          ><span>✕</span></button>
        </div>
        <p class="hs-visitor-quote">"${k(t.quoteVi)}"</p>
        <div class="hs-visitor-offer-box">
          <div class="hs-visitor-item-wrap">
            <img
              class="hs-visitor-item-img"
              src="${l.iconSrc}"
              alt="${k(l.name)}"
              draggable="false"
            />
          </div>
          <div class="hs-visitor-offer-info">
            <div class="hs-visitor-item-line">Mua ${t.qty} × ${k(l.name)}</div>
            <div class="hs-visitor-stock-line">
              <span class="hs-visitor-stock-pill ${s?"is-ready":"is-short"}">${g}</span>
            </div>
            <div class="hs-visitor-reward-line">+🪙${t.offerSickle.toLocaleString("vi-VN")} · +⭐${t.offerXp.toLocaleString("vi-VN")}</div>
          </div>
        </div>
        <div class="hs-visitor-actions">
          <button
            type="button"
            class="hs-visitor-btn is-accept"
            data-hd-action="visitor-accept"
            data-hd-visitor-id="${k(t.id)}"
            ${s?"":"disabled"}
          >✓ Bán ngay</button>
          <button
            type="button"
            class="hs-visitor-btn is-dismiss"
            data-hd-action="visitor-dismiss"
            data-hd-visitor-id="${k(t.id)}"
          >✕ Hẹn dịp khác</button>
        </div>
      </div>
    `;const c=this.root.querySelector(".hs-visitor-popover");if(c){const d=this.getViewportBounds(),e=c.getBoundingClientRect(),B=e.width>0?Math.round(e.width):Math.min(304,d.vw-d.padLeft-d.padRight),$=e.height>0?Math.round(e.height):216,P=ct(Math.round(i-B/2),d.padLeft,d.vw-d.padRight-B,d.vw,B),N=Math.round(n-$-22),Q=N<d.padTop,J=Q?Math.round(n+24):N,ee=ct(J,d.padTop,d.vh-d.padBottom-$,d.vh,$);c.classList.toggle("is-above",!Q),c.classList.toggle("is-below",Q),c.style.left=`${P}px`,c.style.top=`${ee}px`;const ae=Math.max(24,Math.min(B-24,Math.round(i-P)));c.style.setProperty("--hs-tail-x",`${ae}px`),c.addEventListener("pointerdown",ne=>{ne.stopPropagation()}),typeof c.focus=="function"&&c.focus({preventScroll:!0})}this.bindSimpleButton('[data-hd-action="visitor-accept"]',()=>{s&&(this.close(),this.callbacks.onVisitorAccepted(t.id))}),this.bindSimpleButton('[data-hd-action="visitor-dismiss"]',()=>{this.close(),this.callbacks.onVisitorDismissed(t.id)}),this.bindSimpleButton('[data-hd-action="close"]',()=>{this.close()})}positionBoxNearAnchor(t,i,n,l,h,p){const s=this.getViewportBounds(),g=t.getBoundingClientRect(),c=g.width>0?Math.round(g.width):l,d=g.height>0?Math.round(g.height):h,e=ct(Math.round(i-c/2),s.padLeft,s.vw-s.padRight-c,s.vw,c),B=Math.round(n-p),$=B<s.padTop?Math.round(n+28):B,P=ct($,s.padTop,s.vh-s.padBottom-d,s.vh,d);t.style.left=`${e}px`,t.style.top=`${P}px`}bindSimpleButton(t,i){const n=this.root.querySelector(t);n&&(n.addEventListener("pointerdown",l=>{l.stopPropagation()}),n.addEventListener("click",l=>{l.stopPropagation(),i()}))}}class Br{constructor(){m(this,"unhandledErrors",0);m(this,"fpsSamples",[]);m(this,"assetLoadLatencyMs",0);m(this,"offlineQueue",[])}recordFrameFps(t){if(!Number.isFinite(t)||t<=0)return;const i=Math.max(1,Math.min(240,t));this.fpsSamples.push(i),this.fpsSamples.length>120&&this.fpsSamples.shift()}recordAssetLoadLatency(t){!Number.isFinite(t)||t<0||(this.assetLoadLatencyMs=Math.round(t))}recordUnhandledError(){this.unhandledErrors++}enqueueOfflineEvent(t,i={},n=Date.now()){this.offlineQueue.length>=100&&this.offlineQueue.shift(),this.offlineQueue.push({event:t,props:i,queuedAt:n})}flushOfflineQueue(t){if(this.offlineQueue.length===0)return 0;const i=[...this.offlineQueue];return t(i)?(this.offlineQueue=[],i.length):0}getHealthReport(){const t=this.fpsSamples.length;let i=60,n=60;if(t>0){const l=this.fpsSamples.reduce((s,g)=>s+g,0);i=Number((l/t).toFixed(1));const h=[...this.fpsSamples].sort((s,g)=>s-g),p=Math.max(0,Math.floor((t-1)*.05));n=Number(h[p].toFixed(1))}return{sessionCrashFree:this.unhandledErrors===0,unhandledErrorCount:this.unhandledErrors,avgFps:i,p5LowFps:n,assetLoadLatencyMs:this.assetLoadLatencyMs,pendingOfflineEvents:this.offlineQueue.length}}}const fe=160,Ve=480,dt=32,Er={galleons:0,stars:1,sand:2,xp:3},Ci=["#fbbf24","#fde047","#38bdf8","#34d399"],Hr=["#fef08a","#fef9c3","#7dd3fc","#6ee7b7"],Ii=["rgba(251, 191, 36, 0.45)","rgba(253, 224, 71, 0.52)","rgba(56, 189, 248, 0.45)","rgba(52, 211, 153, 0.45)"];function Lr(o,t,i,n,l,h=0){const p=9.2*l,s=Math.abs(h);if(o.save(),o.translate(i,n),h!==0&&(o.rotate(h*.22),t===0&&o.scale(1-s*.12,1)),o.lineJoin="round",o.lineCap="round",t===0)o.fillStyle="#f59e0b",o.strokeStyle="#78350f",o.lineWidth=Math.max(1.2,1.6*l),o.beginPath(),o.arc(0,0,p,0,Math.PI*2),o.fill(),o.stroke(),o.fillStyle="#fde047",o.beginPath(),o.arc(0,0,p*.76,0,Math.PI*2),o.fill(),o.strokeStyle="#b45309",o.lineWidth=Math.max(.8,1*l),o.beginPath(),o.arc(0,0,p*.56,0,Math.PI*2),o.stroke(),o.fillStyle="#fffef2",o.beginPath(),o.arc(-p*.28,-p*.3,p*.22,0,Math.PI*2),o.fill();else if(t===1){const g=p*1.12,c=g*.46;o.beginPath();for(let d=0;d<10;d++){const e=-Math.PI*.5+d*Math.PI/5,B=d%2===0?g:c,$=Math.cos(e)*B,P=Math.sin(e)*B;d===0?o.moveTo($,P):o.lineTo($,P)}o.closePath(),o.fillStyle="#facc15",o.strokeStyle="#92400e",o.lineWidth=Math.max(1.2,1.5*l),o.fill(),o.stroke(),o.fillStyle="#fef9c3",o.beginPath(),o.arc(0,0,c*.75,0,Math.PI*2),o.fill()}else if(t===2){const g=p*.68,c=p*.96;o.fillStyle="#e0f2fe",o.strokeStyle="#78350f",o.lineWidth=Math.max(1.1,1.4*l),o.beginPath(),o.moveTo(-g*.82,-c*.78),o.lineTo(g*.82,-c*.78),o.lineTo(g*.14,0),o.lineTo(g*.82,c*.78),o.lineTo(-g*.82,c*.78),o.lineTo(-g*.14,0),o.closePath(),o.fill(),o.stroke(),o.fillStyle="#38bdf8",o.beginPath(),o.moveTo(-g*.45,-c*.44),o.lineTo(g*.45,-c*.44),o.lineTo(0,-c*.06),o.closePath(),o.fill(),o.beginPath(),o.moveTo(-g*.56,c*.72),o.lineTo(g*.56,c*.72),o.lineTo(0,c*.24),o.closePath(),o.fill(),o.fillStyle="#d97706",o.strokeStyle="#451a03",o.lineWidth=Math.max(1,1.2*l),o.fillRect(-g,-c,g*2,c*.24),o.strokeRect(-g,-c,g*2,c*.24),o.fillRect(-g,c*.76,g*2,c*.24),o.strokeRect(-g,c*.76,g*2,c*.24)}else{const g=p*1.12,c=g*.34;o.beginPath(),o.moveTo(0,-g),o.lineTo(c,-c),o.lineTo(g,0),o.lineTo(c,c),o.lineTo(0,g),o.lineTo(-c,c),o.lineTo(-g,0),o.lineTo(-c,-c),o.closePath(),o.fillStyle="#34d399",o.strokeStyle="#065f46",o.lineWidth=Math.max(1.2,1.5*l),o.fill(),o.stroke(),o.fillStyle="#ecfdf5",o.beginPath(),o.arc(0,0,c*.7,0,Math.PI*2),o.fill()}s>.08&&(o.globalAlpha=Math.min(.88,.28+s*.52),o.fillStyle="#ffffff",o.beginPath(),o.arc(-p*.26+h*p*.16,-p*.3,p*(.16+s*.1),0,Math.PI*2),o.fill()),o.restore()}class Rr{constructor(t,i={}){m(this,"root");m(this,"cb");m(this,"canvas",null);m(this,"ctx",null);m(this,"rafId",null);m(this,"lastTs",0);m(this,"arrivalSeq",0);m(this,"fActive",new Uint8Array(fe));m(this,"fKind",new Uint8Array(fe));m(this,"fAge",new Float32Array(fe));m(this,"fDur",new Float32Array(fe));m(this,"fDelay",new Float32Array(fe));m(this,"fP0x",new Float32Array(fe));m(this,"fP0y",new Float32Array(fe));m(this,"fP1x",new Float32Array(fe));m(this,"fP1y",new Float32Array(fe));m(this,"fP2x",new Float32Array(fe));m(this,"fP2y",new Float32Array(fe));m(this,"fP3x",new Float32Array(fe));m(this,"fP3y",new Float32Array(fe));m(this,"fTrailAccum",new Float32Array(fe));m(this,"mActive",new Uint8Array(Ve));m(this,"mKind",new Uint8Array(Ve));m(this,"mX",new Float32Array(Ve));m(this,"mY",new Float32Array(Ve));m(this,"mVx",new Float32Array(Ve));m(this,"mVy",new Float32Array(Ve));m(this,"mAge",new Float32Array(Ve));m(this,"mDur",new Float32Array(Ve));m(this,"mSize",new Float32Array(Ve));m(this,"rActive",new Uint8Array(dt));m(this,"rKind",new Uint8Array(dt));m(this,"rX",new Float32Array(dt));m(this,"rY",new Float32Array(dt));m(this,"rAge",new Float32Array(dt));m(this,"rDur",new Float32Array(dt));m(this,"flyerCursor",0);m(this,"moteCursor",0);m(this,"ringCursor",0);m(this,"lastPulseByKind",new Map);this.root=t,this.cb=i}isReducedMotion(){return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}ensureCanvas(){if(typeof document>"u")return null;if(!this.canvas||!this.canvas.isConnected){const i=document.getElementById("aaaFlyCollectiblesCanvas")??document.createElement("canvas");i.id="aaaFlyCollectiblesCanvas",i.setAttribute("aria-hidden","true"),i.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9400;",i.isConnected||document.body.appendChild(i),this.canvas=i,this.ctx=i.getContext("2d"),this.syncCanvasSize()}return this.ctx}syncCanvasSize(){if(!this.canvas||typeof window>"u")return;const t=Math.min(2,window.devicePixelRatio||1),i=Math.max(1,Math.floor(window.innerWidth*t)),n=Math.max(1,Math.floor(window.innerHeight*t));(this.canvas.width!==i||this.canvas.height!==n)&&(this.canvas.width=i,this.canvas.height=n)}resolveTargetCenter(t){const i=this.root.querySelector(`[data-fly-target="${t}"]`);if(!i)return null;const n=i.getBoundingClientRect();return n.width<=0&&n.height<=0?null:{x:n.left+n.width*.5,y:n.top+n.height*.5,el:i}}pulseHudTarget(t){if(this.cb.skipDefaultHudPulse||this.isReducedMotion())return;const i=this.root.querySelector(`[data-fly-target="${t}"]`);if(!i)return;const n=typeof performance<"u"?performance.now():Date.now(),l=this.lastPulseByKind.get(t)??0;n-l<120||(this.lastPulseByKind.set(t,n),typeof i.animate=="function"?i.animate([{transform:"scale(1)"},{transform:"scale(1.15)"},{transform:"scale(1)"}],{duration:220,easing:"ease-out"}):i.classList.add("hud-chip-pulse"))}spawnBurstToHud(t,i,n,l){const h=this.resolveTargetCenter(t);if(!h)return!1;if(this.isReducedMotion())return this.pulseHudTarget(t),this.cb.onArrival?.(t,0),!0;if(!this.ensureCanvas()||typeof window>"u")return!1;this.syncCanvasSize();const s=typeof n=="number"&&Number.isFinite(n)?Math.max(20,Math.min(window.innerWidth-20,n)):window.innerWidth*.5,g=typeof l=="number"&&Number.isFinite(l)?Math.max(20,Math.min(window.innerHeight-20,l)):window.innerHeight*.54,c=t==="stars"||t==="sand"?Math.min(6,Math.max(1,Math.round(i))):Math.min(8,Math.max(2,Math.ceil(Math.log2(Math.max(2,i))))),d=Er[t];for(let e=0;e<c;e++){const B=this.allocFlyerSlot(),$=Math.PI*2*e/c+(Math.random()-.5)*.5,P=18+Math.random()*26,N=s+Math.cos($)*6,Q=g+Math.sin($)*6,J=(e%2===0?1:-1)*(28+Math.random()*44),ee=s+Math.cos($)*P+J,ae=g-36-Math.random()*42,ne=N+(h.x-N)*.62+J*.35,H=Math.min(g,h.y)-18+(h.y-g)*.32;this.fActive[B]=1,this.fKind[B]=d,this.fAge[B]=0,this.fDur[B]=.52+Math.min(.22,e*.032)+Math.random()*.05,this.fDelay[B]=e*.036,this.fP0x[B]=N,this.fP0y[B]=Q,this.fP1x[B]=ee,this.fP1y[B]=ae,this.fP2x[B]=ne,this.fP2y[B]=H,this.fP3x[B]=h.x,this.fP3y[B]=h.y,this.fTrailAccum[B]=0}return this.spawnMoteCluster(d,s,g,6,75),this.ensureLoop(),!0}allocFlyerSlot(){for(let i=0;i<fe;i++){const n=(this.flyerCursor+i)%fe;if(this.fActive[n]===0)return this.flyerCursor=(n+1)%fe,n}const t=this.flyerCursor;return this.flyerCursor=(t+1)%fe,t}spawnMote(t,i,n,l,h,p,s){const g=this.moteCursor;this.moteCursor=(g+1)%Ve,this.mActive[g]=1,this.mKind[g]=t,this.mX[g]=i,this.mY[g]=n,this.mVx[g]=l,this.mVy[g]=h,this.mAge[g]=0,this.mDur[g]=s,this.mSize[g]=p}spawnMoteCluster(t,i,n,l,h){for(let p=0;p<l;p++){const s=Math.PI*2*p/l+(Math.random()-.5)*.4,g=h*(.45+Math.random()*.65);this.spawnMote(t,i,n,Math.cos(s)*g,Math.sin(s)*g,2.2+Math.random()*2.3,.24+Math.random()*.16)}}spawnRing(t,i,n){const l=this.ringCursor;this.ringCursor=(l+1)%dt,this.rActive[l]=1,this.rKind[l]=t,this.rX[l]=i,this.rY[l]=n,this.rAge[l]=0,this.rDur[l]=.28}ensureLoop(){if(this.rafId!==null||typeof requestAnimationFrame>"u")return;this.lastTs=performance.now();const t=i=>{const n=Math.min(.05,Math.max(.001,(i-this.lastTs)/1e3));this.lastTs=i,this.tickAndRender(n)?this.rafId=requestAnimationFrame(t):this.rafId=null};this.rafId=requestAnimationFrame(t)}getActiveCount(){let t=0;for(let i=0;i<fe;i++)this.fActive[i]===1&&t++;return t}tickAndRender(t){const i=this.ctx,n=this.canvas;if(!i||!n)return!1;const l=Math.min(2,(typeof window<"u"?window.devicePixelRatio:1)||1);i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,n.width,n.height),i.setTransform(l,0,0,l,0,0);let h=!1;for(let s=0;s<Ve;s++){if(this.mActive[s]===0)continue;const g=this.mAge[s]+t,c=this.mDur[s];if(g>=c){this.mActive[s]=0;continue}h=!0,this.mAge[s]=g,this.mX[s]=this.mX[s]+this.mVx[s]*t,this.mY[s]=this.mY[s]+this.mVy[s]*t;const d=g/c,e=(1-d)*(1-d),B=this.mSize[s]*(1-d*.45);i.globalAlpha=e*.9,i.fillStyle=Ci[this.mKind[s]]??"#fbbf24",i.beginPath(),i.arc(this.mX[s],this.mY[s],B,0,Math.PI*2),i.fill()}for(let s=0;s<dt;s++){if(this.rActive[s]===0)continue;const g=this.rAge[s]+t,c=this.rDur[s];if(g>=c){this.rActive[s]=0;continue}h=!0,this.rAge[s]=g;const d=g/c,B=8+(1-Math.pow(1-d,2.2))*26,$=this.rKind[s],P=this.rX[s],N=this.rY[s];i.globalAlpha=(1-d)*.94,i.strokeStyle=Ci[$]??"#fbbf24",i.lineWidth=2.8*(1-d*.52),i.beginPath(),i.arc(P,N,B,0,Math.PI*2),i.stroke(),i.globalAlpha=(1-d)*(1-d)*.74,i.strokeStyle=Hr[$]??"#fef08a",i.lineWidth=1.6*(1-d*.4),i.beginPath(),i.arc(P,N,B*.72,0,Math.PI*2),i.stroke()}i.textAlign="center",i.textBaseline="middle";const p=["galleons","stars","sand","xp"];for(let s=0;s<fe;s++){if(this.fActive[s]===0)continue;if(h=!0,this.fDelay[s]>0){this.fDelay[s]=Math.max(0,this.fDelay[s]-t);continue}const g=this.fAge[s]+t,c=this.fDur[s],d=this.fKind[s];if(g>=c){this.fActive[s]=0;const A=this.fP3x[s],L=this.fP3y[s];this.spawnRing(d,A,L),this.spawnMoteCluster(d,A,L,7,92);const E=p[d]??"galleons";this.pulseHudTarget(E),this.arrivalSeq=(this.arrivalSeq+1)%8,this.cb.onArrival?.(E,this.arrivalSeq);continue}this.fAge[s]=g;const e=g/c,B=e<.35?1-Math.pow(1-e/.35,1.8)*.68-.32*(1-e/.35):.32+Math.pow((e-.35)/.65,1.55)*.68,$=Math.max(0,Math.min(1,B)),P=1-$,N=P*P*P,Q=3*P*P*$,J=3*P*$*$,ee=$*$*$,ae=N*this.fP0x[s]+Q*this.fP1x[s]+J*this.fP2x[s]+ee*this.fP3x[s],ne=N*this.fP0y[s]+Q*this.fP1y[s]+J*this.fP2y[s]+ee*this.fP3y[s];this.fTrailAccum[s]=this.fTrailAccum[s]+t,this.fTrailAccum[s]>=.024&&(this.fTrailAccum[s]=0,this.spawnMote(d,ae+(Math.random()-.5)*5,ne+(Math.random()-.5)*5,(Math.random()-.5)*20,12+Math.random()*18,2.1+Math.random()*1.4,.2));let H;if(e<.1){const A=e/.1;H=.55+(1.24-.55)*(1-(1-A)*(1-A))}else if(e<.16){const A=(e-.1)/.06;H=1.24-(1.24-1)*A}else H=1-(e-.16)/.84*.14;const q=Math.sin($*Math.PI*2.5);i.globalAlpha=1,i.fillStyle=Ii[d]??Ii[0],i.beginPath(),i.arc(ae,ne,12.5*H,0,Math.PI*2),i.fill(),Lr(i,d,ae,ne,H,q)}return i.globalAlpha=1,h}dispose(){this.rafId!==null&&typeof cancelAnimationFrame<"u"&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.fActive.fill(0),this.mActive.fill(0),this.rActive.fill(0),this.canvas?.isConnected&&this.canvas.remove(),this.canvas=null,this.ctx=null}}const Re=rn,Fr=o=>Re(o),qi=120,_r=new Float32Array(qi);let Ms=0,Lt="canvas",Nr=0;function qr(o){!Number.isFinite(o)||o<=0||o>=500||(_r[Ms]=o,Ms=(Ms+1)%qi)}let xt=!1,zi=null;async function zr(){const o=performance.now(),t=document.getElementById("app");Ya(),Ja(),document.addEventListener("focusin",a=>{const r=a.target,u=r.closest?.("input:not([type=checkbox], [type=radio], [type=range]), textarea")?r.closest("dialog [id$='DialogContent']"):null;u&&matchMedia("(pointer: coarse)").matches&&(u.scrollTop+=r.getBoundingClientRect().top-u.getBoundingClientRect().top-8)}),Za();const i=document.getElementById("hangsoc-file-open-help");i&&i.remove();const n=document.createElement("canvas");if(n.id="gameCanvas",n.setAttribute("aria-label","Bản đồ 2.5D Trang Trại Hang Sóc & Thung Lũng Hogsmeade"),t.appendChild(n),!mi)throw Object.assign(new Error("Hãy mở Trang Trại Hang Sóc từ Phòng Sinh Hoạt Chung trên HPVN."),{hpvn:!0});const l=new la,h=new da,[p]=await Promise.all([en(),h.loadAll({deferBakedAtlasKeys:!0})]);fi||cn({read:()=>p,write:hn});const s=new tn(l);typeof s.state.settings.toonEnabled=="boolean"&&h.setToonEnabled(s.state.settings.toonEnabled),(s.state.settings.toonEnabled||(s.state.settings.rendererMode??"webgl2")==="canvas")&&h.loadDeferredWorldSprites();const g={gryffindor:"Gryffindor",slytherin:"Slytherin",ravenclaw:"Ravenclaw",hufflepuff:"Hufflepuff"}[String(mi.house).toLowerCase()];g&&s.lockPlayerHouse(g);const c={x:0,y:0,zoom:.82,viewRot:0};at(c,18,24.5);const d=new ha(n,h);h.onBatchLoaded(()=>{d.groundCacheKey=""});const e=new Mr(t,s,c,n,h);document.getElementById("hangsoc-boot-shell")?.remove();const B=t.querySelector(".ts-hud-topleft");B&&!fi&&sn(B),Ss.init(s);let $=!1;un(a=>{a==="replaced"?($=!1,$s("Bạn đang chơi Trang Trại Hang Sóc ở nơi khác","Trang trại này không lưu nữa. Tải lại để chơi tiếp ở đây.")):a==="too-big"?($=!1,e.showToast("Trang trại quá lớn để lưu lên HPVN, hãy dọn bớt đồ trang trí.","⚠️")):a==="error"?($=!0,e.showToast("Chưa lưu được lên HPVN, hệ thống đang tự động thử lại.","⚠️")):a==="saved"&&$&&($=!1,e.showToast("Đã đồng bộ lưu lại thành công lên HPVN!","✅"))}),window.addEventListener("error",a=>{const r=a.error,u=a.message||r?.message||"Uncaught window error";vi("error",u,r?.stack??`${a.filename}:${a.lineno}`)}),window.addEventListener("unhandledrejection",a=>{const r=a.reason,u=r instanceof Error?r.message:String(r??"Unhandled rejection"),v=r instanceof Error?r.stack:void 0;vi("unhandledrejection",u,v)}),an(a=>{const r=s.state.galleons,u=dn(s.homeStateWhileVisiting??s.state,a,Date.now(),s.state);if(!u.length)return;const v=u.reduce((y,T)=>y+(T.kind==="sickles"?T.sickle??0:0),0);v&&e.showToast(`Gringotts đã chuyển ${v.toLocaleString("vi-VN")} Sickle vào trang trại!`,"🏦");const f=u.filter(y=>y.kind==="cup"),D=f.reduce((y,T)=>y+(Number.isSafeInteger(T.sickle)&&T.sickle>0?T.sickle:0),0),C=f.reduce((y,T)=>y+(Number.isSafeInteger(T.sand)&&T.sand>0&&Number.isSafeInteger(T.sickle)&&T.sickle>0?T.sand:0),0),x=u.filter(y=>y.kind==="stand-sale"),b=Math.max(v+D,s.state.galleons-r);if(s.creditVerifiedInboxGrant(b,C),x.length){const y=x.reduce((I,F)=>I+(Number.isSafeInteger(F.sickle)&&F.sickle>0?F.sickle:0),0),T=x[0].name||"Bạn HPVN";e.showToast(x.length>1?`🧺 ${T} và ${x.length-1} bạn vừa mua hàng ở Sạp Đầu Ngõ (+${y.toLocaleString("vi-VN")} Sickle)!`:`🧺 ${T} vừa mua hàng tại Sạp Đầu Ngõ của bạn (+${y.toLocaleString("vi-VN")} Sickle)!`,"🧺")}const M=u.filter(y=>y.kind==="help");for(const y of M)e.flooHelpersToday.push({uid:y.uid??"",name:y.name??"",avatarUrl:y.avatarUrl,at:y.at});M.length&&e.showToast(`${M[0].name}${M.length>1?` +${M.length-1} bạn`:""} chăm giúp · cây chín sớm 15 phút`,"🤝");for(const y of u)y.kind==="fire-out"&&e.showToast(`${y.name} đã dập lửa giúp trang trại!`,"🧯");for(const y of f)Number.isSafeInteger(y.xp)&&y.xp>0&&s.addXp(y.xp);if(f.length){const y=j=>Number.isSafeInteger(j)&&j>0,T=j=>f.reduce((X,Ie)=>X+(y(Ie[j])&&(j!=="sand"||y(Ie.sickle))?Ie[j]:0),0),I=[...new Set(f.map(j=>j.tier).filter(j=>y(j)))].sort((j,X)=>j-X).join(", "),O=[["sickle","Sickle"],["xp","XP"],["sand","Cát"]].map(([j,X])=>[T(j),X]).filter(([j])=>j>0).map(([j,X])=>`+${j.toLocaleString("vi-VN")} ${X}`);e.showToast([I?`Cúp Đợt ${I}`:"Cúp Đợt",...O].join(" · "),"🏆")}s.saveToStorage(),(v||f.length||x.length)&&ys(),e.refreshAll()});const P=new URLSearchParams("");let N=null,Q=null,J=null,ee=!1,ae=!1;const ne={x:0,y:0,moved:!1},H={wx:0,wy:0,active:!1},q={x:0,y:0};let A=null;const L=()=>{A=null},E=()=>{if(!A||A.width<=0||A.height<=0){const a=n.getBoundingClientRect();A={left:a.left,top:a.top,width:a.width,height:a.height}}return A};window.addEventListener("resize",L,{passive:!0}),window.addEventListener("orientationchange",L,{passive:!0}),window.visualViewport?.addEventListener("resize",L,{passive:!0});const W=()=>{ae=!0};let z=null;window.addEventListener("hangsoc:toon-changed",()=>{d.groundCacheKey="",s.state.settings.toonEnabled&&h.loadDeferredWorldSprites(),N?.invalidateSpriteAtlas()});const se=()=>N||ee?Promise.resolve():z||(z=(async()=>{try{const{WebGL2WorldRenderer:a}=await Mt(async()=>{const{WebGL2WorldRenderer:u}=await import("./webgl2WorldRenderer-CJRMn3Z1.js");return{WebGL2WorldRenderer:u}},__vite__mapDeps([17,3,4,10,6,5])),r=document.createElement("canvas");r.id="gpuWorldCanvas",r.setAttribute("aria-hidden","true"),r.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:0;display:block;",n.insertAdjacentElement("beforebegin",r),N=new a(r,h),Q=r,r.addEventListener("webglcontextlost",()=>{Nr+=1,Lt="canvas",h.loadDeferredWorldSprites()},!1),J={mode:(s.state.settings.rendererMode??"webgl2")==="canvas"?"canvas":"webgl2",splitRatio:.5,qualityTier:ci()?"medium":"high",lumosWandEnabled:!1,windStrength:1.15,bloomIntensity:.72,normalStrength:1.12},Lt=J.mode==="webgl2"?"webgl2":"canvas",J.mode==="webgl2"?(n.style.position="relative",n.style.zIndex="1",n.style.background="transparent"):r.style.display="none",W(),on(()=>{N&&J&&J.mode==="webgl2"&&!N.gpuDevice.contextLost&&N.renderFrame(s,c,J,H,Date.now(),{adaptiveDprCap:d.adaptiveDprCap,skipReadyBubbleSprites:!0})})}catch(a){console.warn("[WebGL2 Engine] Thiết bị không hỗ trợ WebGL2, tự động fallback về Canvas2D:",a),Q?.remove(),Q=null,N=null,J=null,ee=!0,Lt="canvas",s.state.settings.rendererMode="canvas",h.loadDeferredWorldSprites()}finally{z=null}})(),z);(s.state.settings.rendererMode??"webgl2")!=="canvas"?await se():Lt="canvas";const re=P.get("preview"),de=re==="100"||re==="7777"||re==="777777",we=!!(de||P.get("visit")||P.get("tour")||P.get("zoom")||P.get("cx")||P.get("cy")||P.get("ridecam")==="1");let Y=null;const he=new ua;if(e.onCameraJump=()=>{Y=null,he.cancel()},e.onFocusGridSmooth=(a,r,u)=>{Y=null,e.rideCamUid=null,he.panToGrid(c,a,r,{targetZoom:u,durationMs:480,reducedMotion:d.reducedMotion})},!we&&!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches){const a=c.x,r=c.y,u=c.zoom;at(c,17.5,24),c.zoom=.76,Y={startMs:performance.now(),durationMs:1450,fromX:c.x,fromY:c.y,fromZoom:c.zoom,toX:a,toY:r,toZoom:u}}const Fe=!1;if(de&&Fe){s.toggleHeadmasterPreview(re==="777777"?777777:re==="7777"?7777:100),!P.get("tutorial")&&s.isTutorialActive()&&s.skipTutorial();const a=Number(P.get("zoom")||.62);c.zoom=Number.isFinite(a)&&a>=.32&&a<=2.15?a:.62;const r=Number(P.get("cx")),u=Number(P.get("cy")),v=Number.isFinite(r)&&P.get("cx")?r:24.5,f=Number.isFinite(u)&&P.get("cy")?u:23;at(c,v,f)}const Xe=P.get("tutorial");Xe==="1"||Xe==="reset"?(s.restartTutorial(),e.tutorialMinimized=!1):(Xe==="0"||Xe==="off")&&s.isTutorialActive()&&s.skipTutorial();const Ft=P.get("tstep");if(Ft!==null&&Fe){const a=Math.max(0,Math.min(oi.length-1,Number(Ft)||0)),r=s.ensureTutorialState();r.active=!0,delete r.completedAt,r.skipped=!1,r.stepIndex=a,r.stepId=oi[a].id,r.pastureHarvestedInStep3=!1,r.minimized=!1,e.tutorialMinimized=!1}const ht=Number(P.get("rot")||0);if(ht>=1&&ht<=3)for(let a=0;a<ht;a++)ca(c,1);P.get("cutaway")==="1"&&(s.state.settings.cutawayMode=!0);const nt=P.get("time");(nt==="night"||nt==="day"||nt==="dusk"||nt==="dawn")&&(s.state.settings.timeOverride=nt);const _e=P.get("weather");if((_e==="auto"||_e==="clear"||_e==="cloudy"||_e==="rain"||_e==="storm"||_e==="snow"||_e==="fog"||_e==="fireflies")&&(s.state.settings.weatherOverride=_e),P.get("zoom")&&!de){const a=Number(P.get("zoom"));Number.isFinite(a)&&a>=.32&&a<=2.15&&(c.zoom=a)}if((P.get("cx")||P.get("cy"))&&!de){const a=Number(P.get("cx")),r=Number(P.get("cy")),u=Number.isFinite(a)&&P.get("cx")?a:18,v=Number.isFinite(r)&&P.get("cy")?r:24.5;at(c,u,v)}const ns=P.get("heatmap");if(ns&&(s.heatmapMode=ns),P.get("fireworks")==="1"&&s.launchFireworksShow(12),P.get("ridecam")==="1"){const a=s.state.buildings.find(r=>ie(r.itemId)?.isCustomCoasterStation);a&&(e.rideCamUid=a.uid)}const _=P.get("dialog");if(_==="album"){const a=P.get("tab");(a==="profile"||a==="cup"||a==="leaderboard")&&(e.activeAlbumTab=a);const r=P.get("psub");(r==="login7"||r==="achievements"||r==="friendship")&&(e.activeProfileSubTab=r),document.getElementById("btnOpenAlbum")?.click()}else if(_==="finance")document.getElementById("btnOpenFinance")?.click();else if(_==="orders"||_==="quests"||_==="yule")_==="yule"?(e.activeQuestTab="quests",e.renderQuestDialog(),document.getElementById("questDialog")?.showModal()):document.getElementById("btnOpenQuests")?.click();else if(_==="barn")e.openWorkshopDialog("barn");else if(_==="market")e.openWorkshopDialog("market");else if(_==="seeds"){const a=P.get("sfilter");(a==="flowers"||a==="crops"||a==="all")&&(e.seedFilterMode=a),e.openSeedTray()}else if(_==="pasture")e.openPastureTray();else if(_==="seedquiz"){const a=P.get("crop")??void 0,r=P.get("lang")??void 0,u=P.get("tier")??void 0,v=P.get("qformat")??void 0,f=P.get("sqtab"),D=f==="codex"||f==="practice"?f:void 0;e.openSeedQuizDialog(a,null,r,u,v,D)}else if(_==="bakery"){const a=s.state.buildings.find(r=>r.itemId==="molly_apple_bakery");a&&(e.inspectSelection={kind:"building",uid:a.uid}),e.openWorkshopDialog("brew")}else if(_==="workshop"){const a=P.get("tab")??"barn";e.openWorkshopDialog(a)}else if(_==="suitcase"){const a=P.get("tab")??"care";e.openSuitcaseDialog(a)}else if(_==="match3"){const a=Number(P.get("m3level")||0),r=Fe?ri:Math.min(ri,(s.state.match3.maxClearedLevel??0)+1),u=Number.isFinite(a)&&a>=1?Math.min(r,Math.floor(a)):void 0,v=!!(Fe&&u&&u>(s.state.match3.maxClearedLevel??0)+1);e.openMatch3Dialog(u,v)}else if(_==="puzzle"||_==="caro"||_==="mines"||_==="minesweeper"||_==="domin"||_==="sudoku"||_==="chess"||_==="fishing"||_==="fish"||_==="banca"||_==="blocks"||_==="jigsaw"||_==="pikachu"||_==="onet"||_==="block_blast"||_==="pvz"||_==="bubble_shooter"||_==="bubble-shooter"||_==="banbong"||_==="bubble"){const a=_==="puzzle"?P.get("pmode"):_,r=a==="bubble-shooter"||a==="banbong"||a==="bubble"?"bubble_shooter":a;if(nn(r))e.openPuzzleArcadeDialog(r);else{const u=r==="pikachu"||r==="onet"?"blocks":r==="mines"||r==="minesweeper"||r==="domin"?"caro":r==="fishing"||r==="fish"||r==="banca"?"chess":r,v=u==="caro"||u==="sudoku"||u==="chess"||u==="blocks"||u==="jigsaw"?u:void 0,f=Number(P.get("pstage")||0),D=v?s.getDisciplineStageInfo(v).clearedStages:0,C=Fe?li:Math.min(li,D+1),x=v&&Number.isFinite(f)&&f>=1?Math.min(C,Math.floor(f)):void 0,b=!!(Fe&&v&&x&&x>D+1);e.openPuzzleArcadeDialog(v,x,b)}}else if(_==="neighbors"||_==="friends")e.openNeighborDialog();else if(_==="feast")e.openHarvestFeastDialog();else if(_==="cupinfo")e.openHouseCupIntroDialog();else if(_==="prophet"||_==="newspaper")e.openDailyProphetDialog();else if(_==="express"||_==="train")e.openHogwartsExpressDialog();else if(_==="dobby"||_==="helper")e.openDobbyHelperDialog();else if(_==="river"||_==="riverfishing"||_==="ottery"||_==="seafishing"){const a=P.get("biome"),r=a==="river_pond"||a==="lotus_lake"||a==="cornish_sea"?a:void 0;e.openRiverFishingDialog(r)}else if(_==="garden"||_==="growgarden")e.openWorkshopDialog("garden");else if(_==="mine"||_==="harvestmoon"||_==="forge")e.openWorkshopDialog("mine");else if(_==="leaderboard"){const a=P.get("lbgame"),r=a==="pikachu"||a==="onet"?"blocks":a==="2048"||a==="9x9"?"sudoku":a==="ghep-tranh"?"jigsaw":a==="mines"||a==="domin"||a==="minesweeper"?"caro":a==="fish"||a==="fishing"||a==="banca"?"chess":a==="nongtrai"||a==="derby"||a==="vuon"?"farm":a==="block-blast"||a==="khamngoc"?"block_blast":a==="vuonthu"?"pvz":a==="bubble-shooter"||a==="banbong"||a==="bubble"?"bubble_shooter":a,u=r==="match3"||r==="caro"||r==="sudoku"||r==="chess"||r==="blocks"||r==="jigsaw"||r==="block_blast"||r==="pvz"||r==="bubble_shooter"||r==="farm"||r==="seedquiz"?r:void 0,v=P.get("lbscope"),f=v==="valley"||v==="overall"||v==="friends"||v==="personal"?v:v==="total"||v==="all_time"?"overall":void 0;e.openLeaderboardDialog(u,f)}else if(_==="roadmap")document.getElementById("btnOpenRoadmap")?.click();else if(!P.get("tour")&&!P.get("visit")&&!s.isHeadmasterPreview)try{const a=s.state.activeMinigameResume;if(a){const r=Date.now()-Number(a.savedAt||0),u=s.state.puzzleArcade;r>=0&&r<=12*3600*1e3?a.dialog==="puzzleArcade"&&a.mode==="sudoku"&&u.sudokuSession?.stage===u.sudokuStage&&u.sudokuSession.status!=="lost"?e.openPuzzleArcadeDialog("sudoku"):a.dialog==="puzzleArcade"&&a.mode==="caro"&&u.minesSession?.stage===u.caroStage&&u.minesSession.status!=="lost"?e.openPuzzleArcadeDialog("caro"):a.dialog==="puzzleArcade"&&a.mode==="chess"&&u.fishingSession?.stage===u.chessStage&&u.fishingSession.status!=="lost"?e.openPuzzleArcadeDialog("chess"):a.dialog==="puzzleArcade"&&a.mode==="blocks"&&u.onetSession?.stage===u.blockStage&&u.onetSession.status!=="lost"?e.openPuzzleArcadeDialog("blocks"):a.dialog==="puzzleArcade"&&a.mode==="jigsaw"&&u.jigsawSession?.stage===u.jigsawStage&&u.jigsawSession.status!=="lost"?e.openPuzzleArcadeDialog("jigsaw"):a.dialog==="match3"&&s.state.match3.activeSession?.levelId===s.state.match3.currentLevel?e.openMatch3Dialog():(delete s.state.activeMinigameResume,s.saveToStorage()):(delete s.state.activeMinigameResume,s.saveToStorage())}}catch{}const vt={hagrid_valley:"tour_hagrid",luna_valley:"tour_luna",neville_valley:"tour_sprout",hermione_valley:"tour_molly",twins_valley:"tour_twins"},_t=a=>{const r=String(a||"").trim();if(!r){e.exitVisitFromHud();return}const u=vt[r]||(r.startsWith("tour_")?r:"");u?e.enterHonorTourFromHud(u):r.startsWith("player_")||s.ensureNeighborSocial().neighbors.some(v=>v.id===r)?e.enterVisitFromHud(r):e.enterFlooMemberVisitFromHud(r)},At=P.get("tour")||P.get("visit");At&&_t(At);const Nt=["dialog","m3level","pmode","pstage","lbgame","lbscope","sqtab","crop","lang","tier","qformat","sfilter","tab","fireworks","tutorial","tstep"];if(Nt.some(a=>P.has(a))){const a=new URLSearchParams(P);for(const v of Nt)a.delete(v);const r=a.toString(),u=`${window.location.pathname}${r?`?${r}`:""}${window.location.hash}`;window.history.replaceState(null,"",u)}s.isTutorialActive()&&!we&&e.panCameraToTutorialTarget(),e.refreshAll(),Math.max(0,Math.round(performance.now()-o)),window.addEventListener("hpvn:toast",a=>{const r=a.detail;r?.text&&e.showToast(String(r.text),"🔥")}),window.addEventListener("hpvn:tour-garden",a=>{const r=a.detail;_t(String(r?.tourId??""))}),window.addEventListener("hpvn:atmosphere",a=>{if(s.isVisitingNeighbor)return;const r=a.detail?.mode,u=r==="auto"?"realtime":r;(u==="realtime"||u==="dawn"||u==="day"||u==="dusk"||u==="night")&&(s.state.settings.timeOverride=u,s.saveToStorage(),e.refreshAll())}),window.addEventListener("hpvn:weather",a=>{if(s.isVisitingNeighbor)return;const r=a.detail?.mode;(r==="auto"||r==="clear"||r==="cloudy"||r==="rain"||r==="storm"||r==="snow"||r==="fog"||r==="fireflies")&&(s.state.settings.weatherOverride=r,s.saveToStorage(),e.refreshAll())});let Se=!1,Qe=!1,os=!1;s.onTutorialStepChanged=()=>{e.tutorialMinimized=!!s.state.tutorial?.minimized,e.panCameraToTutorialTarget()},s.onUiChange=()=>{if(Se){os=!0;return}e.refreshAll(),Ss.refresh()},s.onToast=(a,r)=>{e.showToast(a,r),a.includes("Đạt Cấp")||a.includes("lên cấp")||a.includes("Lên Cấp")?xe("levelup"):xe("light"),_i(a)},s.onBuildingTactile=a=>d.triggerSquash(a),s.onBuildingCompleted=a=>{d.triggerCompletionPop(a),d.triggerSquash(a)},s.onRibbonUnveiled=a=>{document.querySelector("dialog[open]")||(Y=null,e.rideCamUid=null,he.panToGrid(c,a.gx,a.gy,{targetZoom:Math.max(c.zoom,.96),durationMs:460,reducedMotion:d.reducedMotion}));const r=St(a.gx,a.gy,c,n.clientWidth,n.clientHeight,36);d.triggerSquash(a.uid),d.triggerRibbonUnveilPop(a.uid,r.sx,r.sy),e.showRibbonUnveilBanner(a),xe("levelup")},s.onZoneUnlocked=(a,r,u)=>{document.querySelector("dialog[open]")||(Y=null,e.rideCamUid=null,he.panToGrid(c,r,u,{targetZoom:Math.min(c.zoom,.86),durationMs:620,reducedMotion:d.reducedMotion}))};const Hs=new WeakMap,Ls=a=>{if(!a||d.reducedMotion||typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const r=typeof performance<"u"?performance.now():Date.now(),u=Hs.get(a)??0;r-u<90||(Hs.set(a,r),a.classList.remove("hs-hud-arrival-pop"),a.offsetWidth,a.classList.add("hs-hud-arrival-pop"))},Rs=a=>a==="barn"?e.root.querySelector("#chipHudBarn"):a==="galleons"?e.root.querySelector("#chipHudSickle")??e.root.querySelector('[data-fly-target="galleons"]'):a==="stars"?e.root.querySelector('[data-fly-target="stars"]'):a==="sand"?e.root.querySelector('[data-fly-target="sand"]'):e.root.querySelector("#chipHudLevel")??e.root.querySelector('[data-fly-target="xp"]');let Oi=0;d.onBarnHarvestFlightArrive=()=>{Ls(Rs("barn")),l.playHudArrivalClink("barn",Oi++)};const Fs=new Rr(e.root,{skipDefaultHudPulse:!0,onArrival:(a,r)=>{Ls(Rs(a)),l.playHudArrivalClink(a,r),r===0&&xe("light")}});s.onRewardFly=(a,r,u,v)=>{if(typeof u=="number"&&typeof v=="number"){const f=St(u,v,c,n.clientWidth,n.clientHeight,32);Fs.spawnBurstToHud(a,r,f.sx,f.sy)||e.spawnFlyReward(a,r,f.sx,f.sy)}else Fs.spawnBurstToHud(a,r,n.clientWidth*.5,n.clientHeight*.52)||e.spawnFlyReward(a,r)},s.onLevelUp=a=>{xe("levelup");const r=ra(a),u=r.unlockedItemIds.map(f=>ie(f)?.name).filter(Boolean).slice(0,2).join(", "),v=u?` · Mở: ${u}`:r.milestoneNote?` · ${r.milestoneNote}`:"";e.showToast(`Cấp Điền Trang ${a.toLocaleString("vi-VN")} · +${r.rewardSickle.toLocaleString("vi-VN")} Sickle${v}`,"🌟"),e.refreshAll()};const _s=s.processOfflineProgress();if(_s&&e.showOfflineModal(_s),!_&&!At&&!P.get("tutorial")&&!s.isTutorialActive()&&!s.isVisitingNeighbor&&!s.isHeadmasterPreview&&!s.state.activeMinigameResume&&!e.hasShownHouseCupIntro){const a=t.querySelector("dialog[open]");a?a.addEventListener("close",()=>{!e.hasShownHouseCupIntro&&!s.isVisitingNeighbor&&!t.querySelector("dialog[open]")&&e.openHouseCupIntroDialog()},{once:!0}):e.openHouseCupIntroDialog()}const Ns=a=>{const r=s.getActiveVisitingNeighbor();if(!r?.remoteUserId)return;const u=r.helpedMarksToday[r.helpedMarksToday.length-1];window.dispatchEvent(new CustomEvent("hpvn:visit-help",{detail:{hostUid:r.remoteUserId,buildingUid:a,kind:u?.kind||"water_crop",noteText:u?.noteText||"Chúc vườn phép thuật bội thu!",helperName:s.state.parkName||"Hàng Xóm Hang Sóc",helperEmoji:"🧙‍♂️"}}))};let G=null,Ne=!1,qe=!1,Te=!1,ze=!1,Ye=!1,qs=0,zs=0,We=!1,Ee=!1,ut=!1,He=!1,Oe=!1,yt=0,qt=0,zt=0,Ot=0,Os=0,Us=0;const Vs=430;let $e=null;const gt=()=>{$e&&(window.clearTimeout($e.timer),$e=null)},rs=a=>{if(bi(s,a)>0)return`${a.name} • Kho (0 Sickle)`;if(s.state.sandboxMode)return`${a.name} • 0 Sickle`;const u=s.getEffectiveItemStarCost(a);return u>0?`${a.name} • ${u} Sao`:`${a.name} • ${a.cost.toLocaleString("vi-VN")} Sickle`},Ui=a=>{if(s.state.sandboxMode||bi(s,a)>0)return!0;const r=s.getEffectiveItemStarCost(a);return r>0?(s.state.match3?.stars??0)>=r:s.state.galleons>=a.cost},Ws=(a,r,u,v)=>{const f=e.activeSeedCropId;if(!f)return!1;const D=Date.now(),C=y=>{if(!y)return null;const T=s.state.buildings.find(I=>I.uid===y);return!T||T.cropId||D<T.constructEndsAt?null:ie(T.itemId)?.isFarmlandPlot?T:null};let x=C(s.grid[r]?.[a]?.buildingUid);if(!x){let y=1/0;for(let T=d.hotspots.length-1;T>=0;T--){const I=d.hotspots[T];if(I.kind!=="building")continue;const F=Math.hypot(u-I.sx,v-I.sy);if(F<=Math.max(I.radius*1.35,36)&&F<y){const O=C(I.id);O&&(y=F,x=O)}}}if(!x)return!1;const b=s.plantCropOnPlot(x.uid,f);if(!b.ok){if(b.needSeedAcquire)return He=!1,Ne=!1,e.activeSeedCropId=null,e.seedTrayOpen=!1,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(f,x.uid),!1;const y=Date.now();return y-yt>1200&&(yt=y,e.showToast(b.msg,"🪙")),!1}!s.state.sandboxMode&&s.getPlantableSeedCount(f)<=0&&(e.activeSeedCropId=null);const M=Je(x);return d.triggerSquash(x.uid),s.audio.playSwipeSowNote(0,De(M.sx)),d.juiceFx.emitSeedScatter(M.sx,M.sy),e.seedTrayOpen?(e.seedTrayOpen=!1,e.renderSeedTray(),e.refreshFloatingBanner()):e.activeSeedCropId||(e.renderSeedTray(),e.refreshFloatingBanner()),!0},Gs=(a,r,u,v)=>{const f=e.activePastureAnimalId;if(!f)return!1;const D=Date.now(),C=y=>{if(!y)return null;const T=s.state.buildings.find(I=>I.uid===y);return!T||T.pastureAnimalId||D<T.constructEndsAt?null:ie(T.itemId)?.isAnimalPasturePlot?T:null};let x=C(s.grid[r]?.[a]?.buildingUid);if(!x){let y=1/0;for(let T=d.hotspots.length-1;T>=0;T--){const I=d.hotspots[T];if(I.kind!=="building")continue;const F=Math.hypot(u-I.sx,v-I.sy);if(F<=Math.max(I.radius*1.35,36)&&F<y){const O=C(I.id);O&&(y=F,x=O)}}}if(!x)return!1;const b=s.stockAnimalOnPasture(x.uid,f);if(!b.ok){const y=Date.now();return y-qt>1200&&(qt=y,e.showToast(b.msg,"🪙")),!1}const M=Je(x);return d.triggerSquash(x.uid),s.audio.playSwipeSowNote(0,De(M.sx)),e.pastureTrayOpen&&(e.pastureTrayOpen=!1,e.renderPastureTray(),e.refreshFloatingBanner()),!0},De=a=>{const r=Math.max(1,n.clientWidth||window.innerWidth||1024);return Math.max(-.85,Math.min(.85,a/r*2-1))},Je=a=>{const r=ie(a.itemId),{bw:u,bh:v}=r?s.getBuildingFootprint(r,a.rotation):{bw:1,bh:1},f=s.grid[a.gy]?.[a.gx]?.elevation??0;return St(a.gx+u*.5,a.gy+v*.5,c,n.clientWidth,n.clientHeight,f*Qt+18)},Ks=(a,r,u,v)=>{const f=Math.max(0,a.length-r);if(f<=0)return;const D=a.slice(0,f),C=d.getBarnHudAnchor(),x=De(u);d.juiceFx.spawnHarvestBurstRing(u,v,"#fde047");for(let b=0;b<D.length;b++){const M=D[b],y=Ds[M],T=y?h.get(y.iconKey)??null:null,I=(b-(D.length-1)*.5)*12;s.audio.playWorkshopCollectNote(b,x),d.juiceFx.spawnHarvestFlight(u+I,v,C.x,C.y,T,"#fde047",1)}},Vi=()=>{requestAnimationFrame(()=>{const a=e.root.querySelector("#workshopDialog");if(!a)return;const r=a.querySelectorAll("h3.hs-section-title");for(const u of r)if(u.textContent?.includes("Nhật Báo Tiên Tri")){u.scrollIntoView({behavior:d.reducedMotion?"auto":"smooth",block:"start"});break}})};let pe=null;const js=(a,r,u,v,f)=>{if(s.isVisitingNeighbor)return null;const D=Date.now(),C=[],x=s.grid[r]?.[a]?.buildingUid;x&&C.push(x);for(let b=d.hotspots.length-1;b>=0;b--){const M=d.hotspots[b];(M.kind==="water_crop"||M.kind==="feed_pasture"||M.kind==="building")&&Math.hypot(u-M.sx,v-M.sy)<=M.radius&&(C.includes(M.id)||C.push(M.id))}for(const b of C){const M=s.state.buildings.find(T=>T.uid===b);if(!M||D<M.constructEndsAt||M.awaitingUnveil)continue;const y=ie(M.itemId);if(y){if(y.isFarmlandPlot&&M.cropId&&M.cropReadyAt){const T=D>=M.cropReadyAt?"harvest_crop":M.cropWateredBoost?null:"water_crop";if(T&&(!f||T===f))return{uid:b,mode:T}}if(y.isAnimalPasturePlot&&M.pastureAnimalId&&M.pastureReadyAt){const T=D>=M.pastureReadyAt?"harvest_pasture":M.pastureFedBoost?null:"feed_pasture";if(T&&(!f||T===f))return{uid:b,mode:T}}}}return null},Xs=(a,r,u,v,f=0)=>{const D=s.state.buildings.find(b=>b.uid===a),C=D?.cropId??null;let x=!1;if(r==="harvest_crop"?x=s.harvestCropPlot(a).ok:r==="water_crop"?x=s.waterCropPlot(a).ok:r==="harvest_pasture"?x=s.harvestAnimalPasture(a).ok:r==="feed_pasture"&&(x=s.feedAnimalPasture(a).ok),x){const b=D?Je(D):{sx:u,sy:v},M=De(b.sx);if(r==="harvest_crop"){const y=d.getBarnHudAnchor(),T=C?d.getCropIconImage(C)??null:null;s.audio.playSwipeHarvestNote(f,M),d.juiceFx.spawnHarvestFlight(b.sx,b.sy,y.x,y.y,T,"#fde047",2),d.juiceFx.spawnHarvestBurstRing(b.sx,b.sy,"#fde047"),d.juiceFx.emitSwipeHarvestChaff(b.sx,b.sy,90,-35)}else r==="water_crop"?(s.audio.playSwipeSowNote(f,M),d.juiceFx.spawnHarvestBurstRing(b.sx,b.sy,"#38bdf8"),d.juiceFx.emitWaterSplash(b.sx,b.sy)):r==="harvest_pasture"?(s.audio.playSwipeHarvestNote(f,M),d.juiceFx.spawnHarvestBurstRing(b.sx,b.sy,"#fde047"),d.juiceFx.emitSwipeHarvestChaff(b.sx,b.sy,85,-35,"#fef08a")):r==="feed_pasture"&&(s.audio.playSwipeSowNote(f,M),d.juiceFx.spawnHarvestBurstRing(b.sx,b.sy,"#facc15"),d.juiceFx.emitSeedScatter(b.sx,b.sy,6));d.triggerSquash(a),d.notifyJuice("harvest",b.sx,b.sy),xe("light")}return x},Pt=()=>{const a=pe;return pe=null,!a||!a.active?(s.batchOperationActive=!1,!1):(s.batchOperationActive=!1,a.sweptUids.size>0&&(s.checkAndToastAchievements(),s.saveToStorage(),s.onUiChange?.(),e.inspectSelection=null,e.refreshAll()),a.sweptUids.size>0)},ls=()=>{s.commitBuildStroke()},ot=a=>{s.beginBuildStroke();try{return a()}finally{s.commitBuildStroke()}},Me=new Map;let Ct=0,Ze=!1,et=null;const Ge=()=>{et&&(window.clearTimeout(et.timer),et=null)};let tt=null,oe=null;const rt=()=>{oe={x:c.x,y:c.y,zoom:c.zoom,rot:c.viewRot??0}},bt=(a,r,u,v)=>{const{bw:f,bh:D}=u?s.getBuildingFootprint(u,v):{bw:1,bh:1},C=s.grid[r]?.[a]?.elevation??0,x=St(a+f*.5,r+D*.5,c,n.clientWidth,n.clientHeight,C*Qt+6);d.juiceFx.emitBuildDustPuff(x.sx,x.sy,Math.max(28,(f+D)*14))},Wi=a=>{if(!a||a.length<2)return{vx:90,vy:-35};const r=a[a.length-1],u=a[Math.max(0,a.length-3)],v=Math.max(.016,(r.at-u.at)/1e3),f=Math.max(-420,Math.min(420,(r.sx-u.sx)/v)),D=Math.max(-420,Math.min(420,(r.sy-u.sy)/v));return Math.hypot(f,D)<18?{vx:90,vy:-35}:{vx:f,vy:D}},Ut=(a,r,u,v)=>{if(!a||u<a.constructEndsAt||a.awaitingUnveil||v?.has(a.uid))return!1;const f=ie(a.itemId);return r==="feed"?!!(f?.isAnimalPasturePlot&&a.pastureAnimalId&&a.pastureReadyAt&&u<a.pastureReadyAt&&!a.pastureFedBoost):r==="pasture_harvest"?!!(f?.isAnimalPasturePlot&&a.pastureAnimalId&&a.pastureReadyAt&&u>=a.pastureReadyAt):f?.isFarmlandPlot?r==="sickle"?!!(a.cropId&&a.cropReadyAt&&u>=a.cropReadyAt):r==="water"?!!(a.cropId&&a.cropReadyAt&&u<a.cropReadyAt&&!a.cropWateredBoost):!a.cropId:!1},Qs=(a,r,u,v,f,D)=>{const C=Date.now(),x=s.grid[r]?.[a]?.buildingUid;if(x){const T=s.state.buildings.find(I=>I.uid===x);if(Ut(T,f,C,D))return T}let b=null,M=1/0;for(let T=d.hotspots.length-1;T>=0;T--){const I=d.hotspots[T];if(I.kind!=="building"&&I.kind!=="bubble"&&I.kind!=="water_crop"&&I.kind!=="feed_pasture")continue;const F=Math.hypot(u-I.sx,v-I.sy);if(F<=Math.max(I.radius*1.35,36)&&F<M){const O=s.state.buildings.find(j=>j.uid===I.id);Ut(O,f,C,D)&&(M=F,b=O)}}if(b)return b;const y=Math.max(36,44*c.zoom);for(const T of s.state.buildings){if(!Ut(T,f,C,D))continue;const I=Je(T),F=Math.hypot(u-I.sx,v-I.sy);F<=y&&F<M&&(M=F,b=T)}return b},lt=(a,r,u,v,f=90,D=-35)=>{const C=Je(a),x=De(C.sx);if(r==="sickle"){const y=a.cropId,T=s.harvestCropPlot(a.uid);if(!T.ok){const O=Date.now();return O-yt>1200&&(yt=O,e.showToast(T.msg,"🌾")),{ok:!1,stopSwipe:!0}}const I=d.getBarnHudAnchor(),F=y?d.getCropIconImage(y)??null:null;return s.audio.playSwipeHarvestNote(v,x),d.juiceFx.spawnHarvestFlight(C.sx,C.sy,I.x,I.y,F,"#fde047",2),d.juiceFx.spawnHarvestBurstRing(C.sx,C.sy,"#fde047"),d.juiceFx.emitSwipeHarvestChaff(C.sx,C.sy,f,D),d.triggerSquash(a.uid),xe("light"),{ok:!0,stopSwipe:!1}}if(r==="water")return s.waterCropPlot(a.uid).ok?(s.audio.playSwipeSowNote(v,x),d.juiceFx.spawnHarvestBurstRing(C.sx,C.sy,"#38bdf8"),d.juiceFx.emitWaterSplash(C.sx,C.sy),d.triggerSquash(a.uid),xe("light"),{ok:!0,stopSwipe:!1}):{ok:!1,stopSwipe:!1};if(r==="feed")return s.feedAnimalPasture(a.uid).ok?(s.audio.playSwipeSowNote(v,x),d.juiceFx.spawnHarvestBurstRing(C.sx,C.sy,"#facc15"),d.juiceFx.emitSeedScatter(C.sx,C.sy,6),d.triggerSquash(a.uid),xe("light"),{ok:!0,stopSwipe:!1}):{ok:!1,stopSwipe:!1};if(r==="pasture_harvest"){const y=s.harvestAnimalPasture(a.uid);if(!y.ok){const T=Date.now();return T-qt>1200&&(qt=T,e.showToast(y.msg,"🐾")),{ok:!1,stopSwipe:!0}}return s.audio.playSwipeHarvestNote(v,x),d.juiceFx.spawnHarvestBurstRing(C.sx,C.sy,"#fde047"),d.juiceFx.emitSwipeHarvestChaff(C.sx,C.sy,f,D,"#fef08a"),d.triggerSquash(a.uid),xe("light"),{ok:!0,stopSwipe:!1}}if(!u)return{ok:!1,stopSwipe:!0};const b=s.plantCropOnPlot(a.uid,u);if(!b.ok){if(b.needSeedAcquire)return{ok:!1,stopSwipe:!0,needSeedAcquire:!0,plotUid:a.uid};const y=Date.now();return y-yt>1200&&(yt=y,e.showToast(b.msg,"🪙")),{ok:!1,stopSwipe:!0}}return s.audio.playSwipeSowNote(v,x),d.juiceFx.spawnHarvestBurstRing(C.sx,C.sy,"#4ade80"),d.juiceFx.emitSeedScatter(C.sx,C.sy),d.triggerSquash(a.uid),xe("light"),{ok:!0,stopSwipe:!s.state.sandboxMode&&s.getPlantableSeedCount(u)<=0}},It=()=>{const a=tt;return tt=null,d.hayDaySwipeVisual=null,a?(s.batchOperationActive=!1,a.comboCount>0&&(s.checkAndToastAchievements(),s.saveToStorage(),s.onUiChange?.(),e.inspectSelection=null,e.refreshAll()),!0):!1},Gi=(a,r,u,v,f,D)=>{if(s.isVisitingNeighbor)return;Ge(),gt(),Pt(),qe=!1,Ne=!1;const C=E(),x=u-C.left,b=v-C.top,M=Date.now(),y={tool:a,cropId:r,pointerId:f,comboCount:0,sweptUids:new Set,points:[{sx:x,sy:b,at:M}]};tt=y,s.batchOperationActive=!0,d.hayDaySwipeVisual={active:!0,tool:a,cropId:r,x,y:b,points:y.points,comboCount:0};const T=s.state.buildings.find(O=>O.uid===D);if(Ut(T,a,M,y.sweptUids)){y.sweptUids.add(T.uid);const O=lt(T,a,r,y.comboCount);if(O.ok&&(y.comboCount++,d.hayDaySwipeVisual&&(d.hayDaySwipeVisual.comboCount=y.comboCount)),O.stopSwipe){if(It(),O.needSeedAcquire&&r){const j=O.plotUid??D;window.setTimeout(()=>{e.openSeedQuizDialog(r,j)},0)}return}}const I=Ke(x,b,c,C.width,C.height,s.grid),F=Qs(I.gx,I.gy,x,b,a,y.sweptUids);if(F){y.sweptUids.add(F.uid);const O=lt(F,a,r,y.comboCount);if(O.ok&&(y.comboCount++,d.hayDaySwipeVisual&&(d.hayDaySwipeVisual.comboCount=y.comboCount)),O.stopSwipe&&(It(),O.needSeedAcquire&&r)){const j=O.plotUid??F.uid;window.setTimeout(()=>{e.openSeedQuizDialog(r,j)},0)}}};window.addEventListener("pointermove",a=>{ae&&(ne.x=a.clientX,ne.y=a.clientY,ne.moved=!0);const r=tt;if(!r||typeof a.pointerId=="number"&&a.pointerId!==r.pointerId)return;const u=E(),v=a.clientX-u.left,f=a.clientY-u.top,D=Date.now();r.points.push({sx:v,sy:f,at:D});const C=D-240;for(;r.points.length>1&&r.points[0].at<C;)r.points.shift();r.points.length>48&&r.points.splice(0,r.points.length-48),d.hayDaySwipeVisual={active:!0,tool:r.tool,cropId:r.cropId,x:v,y:f,points:r.points,comboCount:r.comboCount};const x=Ke(v,f,c,u.width,u.height,s.grid),b=Qs(x.gx,x.gy,v,f,r.tool,r.sweptUids);if(!b)return;r.sweptUids.add(b.uid);const M=Wi(r.points),y=lt(b,r.tool,r.cropId,r.comboCount,M.vx,M.vy);if(y.ok&&(r.comboCount++,d.hayDaySwipeVisual&&(d.hayDaySwipeVisual.comboCount=r.comboCount)),y.stopSwipe){const T=r.cropId;if(It(),y.needSeedAcquire&&T){const I=y.plotUid??b.uid;window.setTimeout(()=>{e.openSeedQuizDialog(T,I)},0)}}});const le=new Dr(t,s,{onStartSwipeTool:(a,r,u,v,f,D)=>{oe=null,Gi(a,r,u,v,f,D)},onTapQuickAction:(a,r,u)=>{oe=null;const v=s.state.buildings.find(D=>D.uid===u);if(!v)return;if(lt(v,a,r,0).needSeedAcquire&&r){e.inspectSelection=null,e.refreshAll();const D=v.uid;window.setTimeout(()=>{e.openSeedQuizDialog(r,D)},0);return}e.inspectSelection=null,e.refreshAll()},onOpenFullSeedTray:a=>{oe=null,e.inspectSelection=null,e.openSeedTray(void 0,a)},onOpenPlotInspector:a=>{oe=null,e.clearBuildToolModes(),e.closeSeedTray(),e.closePastureTray(),e.inspectSelection={kind:"building",uid:a},e.refreshAll()},onUseMorningDew:a=>{oe=null;const r=s.useMorningDewPhial(a);if(r.ok){const u=s.state.buildings.find(v=>v.uid===a);if(d.triggerSquash(a),u){const v=Je(u);s.audio.playSwipeSowNote(2,De(v.sx)),d.juiceFx.spawnHarvestBurstRing(v.sx,v.sy,"#38bdf8")}xe("light")}else e.showToast(r.msg,"💧");e.inspectSelection=null,e.refreshAll()},onVisitorAccepted:a=>{oe=null;const r=s.acceptFarmVisitorOffer(a);r.ok?(s.audio.playWorkshopCollectNote(1,0),e.showToast(r.msg,"🪙"),xe("light")):e.showToast(r.msg,"🪙"),e.refreshAll()},onVisitorDismissed:a=>{oe=null;const r=s.dismissFarmVisitorOffer(a);s.audio.playClick(),e.showToast(r.msg,"🦉"),e.refreshAll()},onFeedPastureGourmet:a=>{oe=null;const r=s.feedAnimalPastureGourmet(a);if(r.ok){const u=s.state.buildings.find(v=>v.uid===a);if(d.triggerSquash(a),u){const v=Je(u);s.audio.playSwipeSowNote(3,De(v.sx)),d.juiceFx.spawnHarvestBurstRing(v.sx,v.sy,"#facc15"),d.juiceFx.emitSeedScatter(v.sx,v.sy,8)}xe("light")}e.showToast(r.msg,r.ok?"🌽":"🧺"),e.inspectSelection=null,e.refreshAll()},onReviveOrchard:a=>{oe=null;const r=s.reviveFruitTree(a);if(r.ok){const u=s.state.buildings.find(v=>v.uid===a);if(d.triggerSquash(a),u){const v=Je(u);s.audio.playWorkshopCollectNote(2,De(v.sx)),d.juiceFx.spawnHarvestBurstRing(v.sx,v.sy,"#4ade80"),d.juiceFx.emitSeedScatter(v.sx,v.sy,9)}xe("light")}e.showToast(r.msg,r.ok?"🍎":"🌿"),e.inspectSelection=null,e.refreshAll()}}),Ki=[[0,-1],[-1,0],[1,0],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]],Ue=(a,r,u,v,f)=>{if(Re(a))return{gx:r,gy:u};const{bw:D,bh:C}=s.getBuildingFootprint(a,v),x=Math.max(0,Math.min(Le-D,r-Math.floor((D-1)/2))),b=Math.max(0,Math.min(Le-C,u-Math.floor((C-1)/2)));if(s.canPlaceItem(a,x,b,v,f).ok)return{gx:x,gy:b};for(const[M,y]of Ki){const T=x+M,I=b+y;if(!(T<0||I<0||T+D>Le||I+C>Le)&&s.canPlaceItem(a,T,I,v,f).ok)return{gx:T,gy:I}}return{gx:x,gy:b}},$t=(a,r)=>{const u=E(),v=u.width||window.innerWidth||1280,f=u.height||window.innerHeight||720,D=Ke(v*.5,f*.5,c,v,f,s.grid),{bw:C,bh:x}=s.getBuildingFootprint(a,r),b=Math.max(0,Math.min(Le-C,D.gx-Math.floor((C-1)/2))),M=Math.max(0,Math.min(Le-x,D.gy-Math.floor((x-1)/2)));let y=null;for(let I=-9;I<=9;I++)for(let F=-9;F<=9;F++){const O=b+F,j=M+I;if(O<0||j<0||O+C>Le||j+x>Le||!s.canPlaceItem(a,O,j,r).ok)continue;let X=0;for(let ue=-1;ue<=x&&X===0;ue++)for(let K=-1;K<=C;K++){const S=(K===-1||K===C)&&(ue===-1||ue===x),V=K>=0&&K<C&&ue>=0&&ue<x;if(!(S||V)&&s.connectedPathTiles.has(`${O+K},${j+ue}`)){X=8;break}}const Ie=X-Math.hypot(F,I);(!y||Ie>y.score)&&(y={gx:O,gy:j,score:Ie})}if(y)return{gx:y.gx,gy:y.gy};const T=s.findSmartSpotForStoryBuilding(a,r);if(T&&s.canPlaceItem(a,T.gx,T.gy,r).ok)return T;for(let I=0;I<=Le-x;I++)for(let F=0;F<=Le-C;F++)if(s.canPlaceItem(a,F,I,r).ok)return{gx:F,gy:I};return null};e.onBuildStateReset=()=>{Ge(),G=null},e.onStartMoveBuilding=a=>{const r=s.state.buildings.find(u=>u.uid===a);r&&(G={gx:r.gx,gy:r.gy})},e.onRotateActivePlacement=()=>{if(e.moveModeActive&&e.movingBuildingUid){const a=s.state.buildings.find(u=>u.uid===e.movingBuildingUid),r=a?ie(a.itemId):void 0;if(a&&r){const u=e.pendingTouchTile??G??{gx:a.gx,gy:a.gy},v=Ue(r,u.gx,u.gy,e.rotation,e.movingBuildingUid);G=v,e.pendingTouchTile&&(e.pendingTouchTile={gx:v.gx,gy:v.gy,label:e.pendingTouchTile.label})}return}if(e.selectedCatalogItem&&!Re(e.selectedCatalogItem)){const a=e.pendingTouchTile??G;a?G=Ue(e.selectedCatalogItem,a.gx,a.gy,e.rotation):G=$t(e.selectedCatalogItem,e.rotation),e.pendingTouchTile&&G&&(e.pendingTouchTile={gx:G.gx,gy:G.gy,label:e.pendingTouchTile.label},e.refreshTouchConfirmBar())}},e.onSelectCatalogItem=a=>{e.pendingTouchTile=null,e.refreshTouchConfirmBar();const r=E(),u=r.width||window.innerWidth||1280,v=r.height||window.innerHeight||720;if(Re(a)){const D=Ke(u*.5,v*.5,c,u,v,s.grid);G={gx:D.gx,gy:D.gy};return}const f=$t(a,e.rotation);if(f){G={gx:f.gx,gy:f.gy};const{bw:D,bh:C}=s.getBuildingFootprint(a,e.rotation),x=s.grid[f.gy]?.[f.gx]?.elevation??0,b=St(f.gx+D*.5,f.gy+C*.5,c,u,v,x*Qt);(b.sx<u*.18||b.sx>u*.82||b.sy<v*.2||b.sy>v*.76)&&(Y=null,he.cancel(),at(c,f.gx+D*.5,f.gy+C*.5))}else{const D=Ke(u*.5,v*.5,c,u,v,s.grid);G=Ue(a,D.gx,D.gy,e.rotation)}G&&window.matchMedia?.("(pointer: coarse)")?.matches&&(e.pendingTouchTile={gx:G.gx,gy:G.gy,label:rs(a)},e.refreshTouchConfirmBar())},e.onAutoPlaceSelected=()=>{const a=e.selectedCatalogItem;if(!a)return;const r=e.rotation;let u=null;if(G&&s.canPlaceItem(a,G.gx,G.gy,r).ok?u={gx:G.gx,gy:G.gy}:u=$t(a,r),!u){const x=s.canPlaceItem(a,18,24,r),{bw:b,bh:M}=s.getBuildingFootprint(a,r);e.showToast(x.reason&&!x.reason.includes("Ô đất")?x.reason:`Chưa tìm thấy khoảng đất trống ${b}×${M} ô trong vùng đã mở khóa!`,"⚠️");return}const v=s.canPlaceItem(a,u.gx,u.gy,r);if(!v.ok){e.showToast(v.reason??"Không thể đặt tại ô này!","⚠️");return}if(!ot(()=>s.placeItem(a,u.gx,u.gy,r)))return;e.recordRecentDecorItem(a.id);const{bw:D,bh:C}=s.getBuildingFootprint(a,r);Y=null,he.cancel(),at(c,u.gx+D*.5,u.gy+C*.5),bt(u.gx,u.gy,a,r),e.pendingTouchTile=null,vs(a)?G=$t(a,r):(e.selectedCatalogItem=null,G=null),e.refreshAll(),e.showToast(`🔨 Đã khởi công "${a.name}" thành công!`,"✨")},e.onTouchConfirmPlace=()=>{if(!e.pendingTouchTile)return;const{gx:a,gy:r}=e.pendingTouchTile;if(e.moveModeActive&&e.movingBuildingUid){const u=e.movingBuildingUid,v=s.state.buildings.find(C=>C.uid===u),f=v?ie(v.itemId):void 0,D=ot(()=>s.moveBuilding(u,a,r,e.rotation));if(!D.ok){e.showToast(D.reason??"Không thể đặt tại ô này!","⚠️");return}bt(a,r,f,e.rotation),e.moveKeepActiveAfterDrop?(e.movingBuildingUid=null,e.pendingTouchTile=null,G=null):(e.clearBuildToolModes(),G=null),e.refreshAll(),e.showToast(`✋ Đã dời "${f?.name??"công trình"}" sang vị trí mới!`,"✨");return}if(e.selectedCatalogItem&&!Re(e.selectedCatalogItem)){const u=e.selectedCatalogItem,v=s.canPlaceItem(u,a,r,e.rotation);if(!v.ok){e.showToast(v.reason??"Không thể đặt tại ô này!","⚠️");return}if(!ot(()=>s.placeItem(u,a,r,e.rotation)))return;if(bt(a,r,u,e.rotation),e.recordRecentDecorItem(u.id),vs(u)&&Ui(u)){const D=$t(u,e.rotation);D?(G=D,e.pendingTouchTile={gx:D.gx,gy:D.gy,label:rs(u)}):(e.selectedCatalogItem=null,e.pendingTouchTile=null,G=null)}else e.selectedCatalogItem=null,e.pendingTouchTile=null,G=null,e.showToast(`🔨 Đã khởi công "${u.name}" thành công!`,"✨");e.refreshAll();return}e.pendingTouchTile=null,e.refreshTouchConfirmBar()},e.onTouchStashActiveBuilding=()=>{if(!(e.moveModeActive&&e.movingBuildingUid))return;const a=s.stashBuilding(e.movingBuildingUid);a.ok&&(e.moveKeepActiveAfterDrop?(e.movingBuildingUid=null,e.pendingTouchTile=null,G=null):(e.clearBuildToolModes(),G=null),e.refreshAll()),e.showToast(a.msg,a.ok?"📦":"⚠️")},e.onTouchCancelPlace=()=>{G=null};const te=new Set;window.addEventListener("keydown",a=>{if(document.querySelector("dialog[open]")){te.clear();return}a.target instanceof HTMLInputElement||a.target instanceof HTMLTextAreaElement||a.target instanceof HTMLSelectElement||a.target instanceof HTMLElement&&a.target.classList.contains("drag-handle")||te.add(a.key.toLowerCase())}),window.addEventListener("keyup",a=>{te.delete(a.key.toLowerCase())}),window.addEventListener("blur",()=>{te.clear()}),n.addEventListener("pointermove",a=>{if(Me.has(a.pointerId)&&Me.set(a.pointerId,{x:a.clientX,y:a.clientY}),tt)return;const r=E();if(Me.size>=2){le.close(),oe=null,he.cancel(),Ge(),gt(),Te=!1,ze=!1,Ye=!1,We=!1,Ee=!1,Ze=!0;const M=Array.from(Me.values()),y=Math.hypot(M[1].x-M[0].x,M[1].y-M[0].y),T=(M[0].x+M[1].x)*.5-r.left,I=(M[0].y+M[1].y)*.5-r.top;if(Ct>8&&y>8){const F=(T-r.width*.5)/c.zoom+c.x,O=(I-r.height*.5)/c.zoom+c.y,j=y/Ct;c.zoom=Math.max(.32,Math.min(2.15,c.zoom*j)),c.x=F-(T-r.width*.5)/c.zoom,c.y=O-(I-r.height*.5)/c.zoom}Ct=y;return}const u=a.clientX-r.left,v=a.clientY-r.top;if(!s.isVisitingNeighbor&&!qe&&!tt&&!e.movingBuildingUid&&!e.pincerActive){for(const M of d.hotspots)if(M.kind==="bubble"&&Math.hypot(u-M.sx,v-M.sy)<=M.radius){const y=s.state.buildings.find(I=>I.uid===M.id),T=y?ie(y.itemId):void 0;if(T?.isFarmlandPlot||T?.isAnimalPasturePlot||y?.readyFarmGoods&&y.readyFarmGoods.length>0)continue;s.harvestBuildingBubble(M.id)}}const f=Ke(u,v,c,r.width,r.height,s.grid);if(!e.pendingTouchTile)if(e.selectedCatalogItem&&!Re(e.selectedCatalogItem))G=Ue(e.selectedCatalogItem,f.gx,f.gy,e.rotation);else if(e.moveModeActive&&e.movingBuildingUid){const M=s.state.buildings.find(T=>T.uid===e.movingBuildingUid),y=M?ie(M.itemId):void 0;G=y?Ue(y,f.gx,f.gy,e.rotation,e.movingBuildingUid):{gx:f.gx,gy:f.gy}}else G={gx:f.gx,gy:f.gy};if(!Ne)return;const D=Math.hypot(a.clientX-zt,a.clientY-Ot);if($e&&D>8&&gt(),We&&!Ee&&D>6&&(Ee=!0),Ee&&Me.size===1){if(e.moveModeActive&&e.movingBuildingUid){const M=s.state.buildings.find(I=>I.uid===e.movingBuildingUid),y=M?ie(M.itemId):void 0,T=y?Ue(y,f.gx,f.gy,e.rotation,e.movingBuildingUid):{gx:f.gx,gy:f.gy};G=T,e.pendingTouchTile&&(e.pendingTouchTile={gx:T.gx,gy:T.gy,label:e.pendingTouchTile.label},e.refreshTouchConfirmBar());return}if(e.selectedCatalogItem&&!Re(e.selectedCatalogItem)){const M=Ue(e.selectedCatalogItem,f.gx,f.gy,e.rotation);G=M,e.pendingTouchTile&&(e.pendingTouchTile={gx:M.gx,gy:M.gy,label:e.pendingTouchTile.label},e.refreshTouchConfirmBar());return}}if(Ye&&e.bulldozerActive&&Me.size===1&&!Ze&&(!ze&&D>7&&(ze=!0,s.eraseBrushAtTile(qs,zs)),ze)){s.eraseBrushAtTile(f.gx,f.gy);return}if(et&&Me.size===1&&D>8){const M=et;Ge(),Te=!0,s.placeItem(M.item,M.gx,M.gy,M.rot)&&e.recordRecentDecorItem(M.item.id)}if(Te&&e.selectedCatalogItem){s.placeItem(e.selectedCatalogItem,f.gx,f.gy,e.rotation)&&e.recordRecentDecorItem(e.selectedCatalogItem.id);return}if(He&&e.activeSeedCropId){Ws(f.gx,f.gy,u,v);return}if(Oe&&e.activePastureAnimalId){Gs(f.gx,f.gy,u,v);return}if(pe&&Me.size===1&&!Ze){const M=Math.hypot(a.clientX-zt,a.clientY-Ot);if(!pe.active&&M>7&&(pe.active=!0,s.batchOperationActive=!0,Xs(pe.initialUid,pe.mode,pe.initialSx,pe.initialSy,pe.sweptUids.size)&&pe.sweptUids.add(pe.initialUid)),pe.active){const y=js(f.gx,f.gy,u,v,pe.mode);y&&!pe.sweptUids.has(y.uid)&&Xs(y.uid,y.mode,u,v,pe.sweptUids.size)&&pe.sweptUids.add(y.uid);return}}const C=a.clientX-zt,x=a.clientY-Ot,b=e.selectedCatalogItem&&!Re(e.selectedCatalogItem)||e.moveModeActive&&e.movingBuildingUid?14:5;Math.hypot(C,x)>b&&(qe=!0,e.rideCamUid=null,le.isOpen()&&(le.close(),oe=null)),qe&&(Y=null,he.cancel(),c.x=Os-C/c.zoom,c.y=Us-x/c.zoom)}),n.addEventListener("pointerdown",a=>{if(tt)return;if(Me.set(a.pointerId,{x:a.clientX,y:a.clientY}),Me.size>=2){le.close(),oe=null,Ge(),gt(),Pt();const C=Array.from(Me.values());Ct=Math.hypot(C[1].x-C[0].x,C[1].y-C[0].y),Ze=!0,Te=!1,ze=!1,Ye=!1,We=!1,Ee=!1;return}if(s.beginBuildStroke(),a.button!==0&&a.button!==2)return;const r=E(),u=a.clientX-r.left,v=a.clientY-r.top,f=Ke(u,v,c,r.width,r.height,s.grid);if(!e.pendingTouchTile)if(e.selectedCatalogItem&&!Re(e.selectedCatalogItem))G=Ue(e.selectedCatalogItem,f.gx,f.gy,e.rotation);else if(e.moveModeActive&&e.movingBuildingUid){const C=s.state.buildings.find(b=>b.uid===e.movingBuildingUid),x=C?ie(C.itemId):void 0;G=x?Ue(x,f.gx,f.gy,e.rotation,e.movingBuildingUid):{gx:f.gx,gy:f.gy}}else G={gx:f.gx,gy:f.gy};if(Ne=!0,qe=!1,ze=!1,Ye=!1,We=!1,Ee=!1,ut=!1,gt(),zt=a.clientX,Ot=a.clientY,Os=c.x,Us=c.y,a.button===0&&e.pendingTouchTile&&!e.hasOpenFloatingTray()){const C=e.selectedCatalogItem??(e.moveModeActive&&e.movingBuildingUid?ie(s.state.buildings.find(x=>x.uid===e.movingBuildingUid)?.itemId??"")??null:null);if(C&&!Re(C)){const{bw:x,bh:b}=s.getBuildingFootprint(C,e.rotation),M=e.pendingTouchTile;f.gx>=M.gx-1&&f.gx<=M.gx+x&&f.gy>=M.gy-1&&f.gy<=M.gy+b&&(We=!0)}}const D=e.selectedCatalogItem;if(a.button===0&&e.bulldozerActive&&!e.hasOpenFloatingTray())Te=!1,He=!1,Oe=!1,Ye=!0,qs=f.gx,zs=f.gy;else if(a.button===0&&D&&Re(D)&&!e.hasOpenFloatingTray()){if(a.pointerType==="touch"){Ge(),Te=!1;const C=e.rotation;et={item:D,gx:f.gx,gy:f.gy,rot:C,timer:window.setTimeout(()=>{et=null,Me.size===1&&!Ze&&Ne&&(Te=!0,s.placeItem(D,f.gx,f.gy,C)&&e.recordRecentDecorItem(D.id))},75)}}else Te=!0,s.placeItem(D,f.gx,f.gy,e.rotation)&&e.recordRecentDecorItem(D.id);He=!1,Oe=!1}else if(a.button===0&&e.activeSeedCropId&&!e.selectedCatalogItem&&!e.moveModeActive&&!e.bulldozerActive&&!e.pincerActive&&Ws(f.gx,f.gy,u,v))Te=!1,He=!0,Oe=!1;else if(a.button===0&&e.activePastureAnimalId&&!e.selectedCatalogItem&&!e.moveModeActive&&!e.bulldozerActive&&!e.pincerActive&&Gs(f.gx,f.gy,u,v))Te=!1,He=!1,Oe=!0;else if(Te=!1,He=!1,Oe=!1,a.button===0&&!s.isVisitingNeighbor&&!e.selectedCatalogItem&&!e.activeSeedCropId&&!e.activePastureAnimalId&&!e.moveModeActive&&!e.bulldozerActive&&!e.pincerActive&&!e.hasOpenFloatingTray()){const C=js(f.gx,f.gy,u,v);if(pe=C?{mode:C.mode,initialUid:C.uid,initialSx:u,initialSy:v,active:!1,sweptUids:new Set}:null,!e.photoModeActive&&!d.hotspots.some(b=>(b.kind==="owl_post"||b.kind==="visitor_gift"||b.kind==="neighbor_help"||b.kind==="home_lantern"||b.kind==="unveil_building"||b.kind==="hayday_visitor"||b.kind==="hayday_stand"||b.kind==="hayday_newspaper"||b.kind==="hayday_cargo_boat"||b.kind==="hayday_orchard_revive"||b.kind==="bubble")&&Math.hypot(u-b.sx,v-b.sy)<=b.radius)){let b=s.grid[f.gy]?.[f.gx]?.buildingUid??null;if(!b){let y=1/0;for(let T=d.hotspots.length-1;T>=0;T--){const I=d.hotspots[T];if(I.kind!=="building")continue;const F=Math.hypot(u-I.sx,v-I.sy);F<=I.radius&&F<y&&(y=F,b=I.id)}}const M=b?s.state.buildings.find(y=>y.uid===b):null;if(M&&!M.isIndestructible){const y=a.pointerType;$e={uid:M.uid,startMs:performance.now(),sx:u,sy:v,pointerType:y,timer:window.setTimeout(()=>{const T=$e;if($e=null,!T||!Ne||Ze||Me.size>1)return;const I=s.state.buildings.find(O=>O.uid===T.uid);if(!I||I.isIndestructible||s.isVisitingNeighbor)return;pe=null,s.batchOperationActive=!1;const F=ie(I.itemId);e.clearBuildToolModes(),e.inspectSelection=null,e.moveModeActive=!0,e.moveKeepActiveAfterDrop=!1,e.movingBuildingUid=I.uid,e.rotation=I.rotation,G={gx:I.gx,gy:I.gy},T.pointerType==="touch"&&(e.pendingTouchTile={gx:I.gx,gy:I.gy,label:F?.name??"Dời công trình"},We=!0,Ee=!0),ut=!0,d.triggerSquash(I.uid),s.audio.playClick(),xe("light"),e.refreshAll(),e.showToast(`✋ Đã nhấc "${F?.name??"công trình"}" — kéo tới ô mới để đặt!`,"✋")},Vs)}}}}else pe=null});const Ys=a=>{Me.delete(a),Me.size<2&&(Ct=0)};window.addEventListener("pointercancel",a=>{It(),le.close(),oe=null,Ge(),gt(),Pt(),s.cancelBuildStroke(),Ys(a.pointerId),Ne=!1,qe=!1,Te=!1,ze=!1,Ye=!1,We=!1,Ee=!1,ut=!1,He=!1,Oe=!1,Ze=!1}),window.addEventListener("pointerup",a=>{if(Ys(a.pointerId),gt(),tt&&tt.pointerId===a.pointerId){It();return}if(Ze){Ge(),Pt(),ls(),Me.size===0&&(Ze=!1,Ne=!1,qe=!1,ze=!1,Ye=!1,We=!1,Ee=!1,ut=!1,He=!1,Oe=!1);return}if(!Ne)return;const r=Pt(),u=ze,v=Ee,f=ut;let D=!1;if(et&&!qe&&a.target===n){const K=et;Ge();const S=s.canPlaceItem(K.item,K.gx,K.gy,K.rot);if(!S.ok){ls(),Ne=!1,qe=!1,Te=!1,ze=!1,Ye=!1,We=!1,Ee=!1,ut=!1,He=!1,Oe=!1,e.showToast(S.reason??"Không thể đặt tại ô này!","⚠️");return}s.placeItem(K.item,K.gx,K.gy,K.rot)&&e.recordRecentDecorItem(K.item.id),D=!0}else Ge();ls();const C=qe,x=Te||D||u||He||Oe||r,b=Te||D;if(Ne=!1,qe=!1,Te=!1,ze=!1,Ye=!1,We=!1,Ee=!1,ut=!1,He=!1,Oe=!1,u){e.refreshDock();return}if(f||v){e.refreshTouchConfirmBar(),e.refreshFloatingBanner();return}if(b&&e.selectedCatalogItem&&!Fr(e.selectedCatalogItem)&&(e.selectedCatalogItem=null,e.refreshAll()),C||x)return;if(a.button===2){le.close(),oe=null,e.clearBuildToolModes(),e.closeSeedTray(),e.closePastureTray(),e.collapseBuildDock(),e.closeHudPopovers(),e.inspectSelection=null,e.refreshAll();return}if(a.target!==n)return;const M=e.pendingSowPlotUid,y=e.pendingStockPastureUid,T=e.activeSeedCropId,I=e.activePastureAnimalId;if(e.closeHudPopovers(),e.hasOpenFloatingTray()){if(e.hideOpenFloatingTrays(),e.selectedCatalogItem||e.moveModeActive||e.bulldozerActive||e.pincerActive){e.refreshAll();return}T&&(s.state.sandboxMode||s.getSeedCount(T)>0)&&(e.activeSeedCropId=T),I&&(e.activePastureAnimalId=I),e.renderSeedTray(),e.renderPastureTray(),e.refreshFloatingBanner()}const F=E(),O=a.clientX-F.left,j=a.clientY-F.top,X=Ke(O,j,c,F.width,F.height,s.grid),Ie=a.pointerType==="touch";if(e.pincerActive){const K=e.pincerPicked??(s.staff[0]?{kind:"staff",id:s.staff[0].id,label:s.staff[0].name}:null);K&&s.dropPickedEntity(K.kind,K.id,X.gx,X.gy),e.clearBuildToolModes(),e.refreshAll();return}if(e.bulldozerActive){let K=X.gx,S=X.gy;const V=s.grid[S]?.[K];if(!V?.buildingUid&&(!V||V.path==="none")){for(const R of d.hotspots)if(R.kind==="building"&&Math.hypot(O-R.sx,j-R.sy)<=R.radius){const U=s.state.buildings.find(Z=>Z.uid===R.id);U&&(K=U.gx,S=U.gy);break}}const w=s.getRemovalLossText(K,S);if(w){e.askConfirm(w).then(R=>{R&&(ot(()=>s.removeAtTile(K,S)),e.refreshDock())});return}ot(()=>s.removeAtTile(K,S)),e.refreshDock();return}if(e.quickStashBrushActive&&s.isLayoutEditModeActive()){let S=s.grid[X.gy]?.[X.gx]?.buildingUid??null;if(!S){for(const V of d.hotspots)if(V.kind==="building"&&Math.hypot(O-V.sx,j-V.sy)<=V.radius){S=V.id;break}}if(S){const V=s.state.buildings.find(U=>U.uid===S),w=V?ie(V.itemId):void 0,R=ot(()=>s.stashBuilding(S));R.ok&&V&&bt(V.gx,V.gy,w,V.rotation),e.showToast(R.ok?`📦 Đã cất "${w?.name??"công trình"}" vào Kho Trang Trí!`:R.msg||"Không thể cất công trình cố định này!",R.ok?"📦":"⚠️"),e.refreshAll();return}return}if(e.moveModeActive){if(e.movingBuildingUid){const V=e.movingBuildingUid,w=s.state.buildings.find(ve=>ve.uid===V),R=w?ie(w.itemId):void 0,U=R?Ue(R,X.gx,X.gy,e.rotation,V):{gx:X.gx,gy:X.gy},{bw:Z,bh:ke}=R?s.getBuildingFootprint(R,e.rotation):{bw:1,bh:1},ye=!!e.pendingTouchTile&&X.gx>=e.pendingTouchTile.gx&&X.gx<e.pendingTouchTile.gx+Z&&X.gy>=e.pendingTouchTile.gy&&X.gy<e.pendingTouchTile.gy+ke;if(Ie&&!ye&&(!e.pendingTouchTile||e.pendingTouchTile.gx!==U.gx||e.pendingTouchTile.gy!==U.gy)){G=U,e.pendingTouchTile={gx:U.gx,gy:U.gy,label:R?.name??"Dời công trình"},e.refreshTouchConfirmBar();return}const Ae=ye?e.pendingTouchTile.gx:U.gx,ce=ye?e.pendingTouchTile.gy:U.gy,Pe=ot(()=>s.moveBuilding(V,Ae,ce,e.rotation));if(!Pe.ok){e.showToast(Pe.reason??"Không thể đặt tại ô này!","⚠️");return}bt(Ae,ce,R,e.rotation),e.moveKeepActiveAfterDrop?(e.movingBuildingUid=null,e.pendingTouchTile=null,G=null):(e.clearBuildToolModes(),G=null),e.refreshAll(),e.showToast(`✋ Đã dời "${R?.name??"công trình"}" sang vị trí mới!`,"✨");return}let S=s.grid[X.gy]?.[X.gx]?.buildingUid??null;if(!S){for(const V of d.hotspots)if(V.kind==="building"&&Math.hypot(O-V.sx,j-V.sy)<=V.radius){S=V.id;break}}if(S){const V=s.state.buildings.find(w=>w.uid===S);if(V?.isIndestructible){e.showToast("Nhà Hang Sóc 6 Tầng là tổ ấm cố định của gia đình Weasley!","🏠");return}if(V){e.movingBuildingUid=V.uid,e.rotation=V.rotation,G={gx:V.gx,gy:V.gy};const w=ie(V.itemId);Ie&&(e.pendingTouchTile={gx:V.gx,gy:V.gy,label:w?.name??"Dời công trình"}),e.refreshTouchConfirmBar(),e.refreshFloatingBanner(),e.showToast(`✋ Đang nhấc "${w?.name??"công trình"}" — chạm ô mới để đặt xuống!`,"✋");return}}}if(e.selectedCatalogItem){const K=e.selectedCatalogItem,S=Ue(K,X.gx,X.gy,e.rotation);if(Ie&&!Re(K)){const{bw:R,bh:U}=s.getBuildingFootprint(K,e.rotation);if(!(!!e.pendingTouchTile&&X.gx>=e.pendingTouchTile.gx&&X.gx<e.pendingTouchTile.gx+R&&X.gy>=e.pendingTouchTile.gy&&X.gy<e.pendingTouchTile.gy+U)&&(!e.pendingTouchTile||e.pendingTouchTile.gx!==S.gx||e.pendingTouchTile.gy!==S.gy)){G=S,e.pendingTouchTile={gx:S.gx,gy:S.gy,label:rs(K)},e.refreshTouchConfirmBar();return}e.onTouchConfirmPlace?.();return}G=S;const V=s.canPlaceItem(K,S.gx,S.gy,e.rotation);if(!V.ok){e.showToast(V.reason??"Không thể đặt tại ô này!","⚠️");return}if(!ot(()=>s.placeItem(K,S.gx,S.gy,e.rotation)))return;bt(S.gx,S.gy,K,e.rotation),e.recordRecentDecorItem(K.id),e.pendingTouchTile=null,vs(K)||(e.selectedCatalogItem=null,G=null,e.showToast(`🔨 Đã khởi công "${K.name}" thành công!`,"✨")),e.refreshAll();return}for(const K of["owl_post","field_micro_event","roaming_pet","home_visitor_gift","visitor_gift","neighbor_help","home_lantern","unveil_building","hayday_orchard_revive","hayday_cargo_boat","hayday_visitor","hayday_stand","hayday_newspaper","bubble","water_crop","feed_pasture","escaped","zone_plaque","villager","building","building_cutaway"]){let S=null,V=1/0;for(let w=d.hotspots.length-1;w>=0;w--){const R=d.hotspots[w];if(R.kind!==K)continue;const U=Math.hypot(O-R.sx,j-R.sy);if(R.spriteKey&&typeof R.boxLeft=="number"&&typeof R.boxTop=="number"&&typeof R.boxW=="number"&&typeof R.boxH=="number"&&R.boxW>2&&R.boxH>2){const Z=O>=R.boxLeft&&O<=R.boxLeft+R.boxW&&j>=R.boxTop&&j<=R.boxTop+R.boxH,ke=(O-R.boxLeft)/R.boxW,ye=(j-R.boxTop)/R.boxH,Ae=Z&&h.hitTestAlpha(R.spriteKey,ke,ye,!!R.flipX),ce=(R.kind==="building"||R.kind==="building_cutaway")&&U<=R.radius*.5;if(!Ae&&!ce)continue;if((S===null||U<V*.82)&&(S=R,V=U,Ae))break}else U<=R.radius&&U<V&&(V=U,S=R)}if(S){if(S.kind==="owl_post"){const w=d.collectOwlPostParcel();w&&s.claimOwlPostDelivery(w.gx,w.gy),e.inspectSelection=null,e.refreshAll();return}if(S.kind==="field_micro_event"){s.claimFieldMicroEvent().ok&&d.notifyJuice("harvest",S.sx,S.sy),e.inspectSelection=null,e.refreshAll();return}if(S.kind==="roaming_pet"){const w=s.petRoamingCompanion();w.ok?d.notifyJuice("harvest",S.sx,S.sy):e.showToast(w.msg,"🐾"),e.inspectSelection=null,e.refreshAll();return}if(S.kind==="home_visitor_gift"){const w=s.claimHomeVisitorMysteryGift(S.id);w.ok?d.notifyJuice("harvest",S.sx,S.sy):e.showToast(w.msg,"🎁"),e.inspectSelection=null,e.refreshAll();return}if(S.kind==="visitor_gift"){const w=s.claimVisitedNeighborMysteryGift();w.ok?d.notifyJuice("harvest",S.sx,S.sy):e.showToast(w.msg,"🎁"),e.inspectSelection=null,e.refreshAll();return}if(S.kind==="neighbor_help"){d.triggerSquash(S.id);const w=s.helpVisitedNeighborBuilding(S.id);w.ok?(d.notifyJuice("harvest",S.sx,S.sy),Ns(S.id)):e.showToast(w.msg,"💧"),e.inspectSelection=null,e.refreshAll();return}if(S.kind==="home_lantern"){const w=s.ensureNeighborSocial().homeLanternMarks.find(U=>U.id===S.id);w&&d.triggerSquash(w.buildingUid);const R=s.claimHomeLanternMark(S.id);R.ok?d.notifyJuice("harvest",S.sx,S.sy):e.showToast(R.msg,"🏮"),e.inspectSelection=null,e.refreshAll();return}if(S.kind==="unveil_building"){le.close(),oe=null,s.unveilBuilding(S.id),e.inspectSelection=null,e.refreshAll();return}if(S.kind==="hayday_orchard_revive"){e.clearBuildToolModes(),e.closeSeedTray(),e.closePastureTray(),e.inspectSelection=null,s.audio.playClick(),le.openOrchardRevivePopover(S.id,F.left+S.sx,F.top+S.sy),rt(),e.refreshAll();return}if(S.kind==="hayday_cargo_boat"){le.close(),oe=null,e.clearBuildToolModes(),e.closeSeedTray(),e.closePastureTray(),e.inspectSelection=null,s.audio.playClick(),window.setTimeout(()=>{e.openWorkshopDialog("cargo")},0);return}if(S.kind==="hayday_visitor"){e.clearBuildToolModes(),e.closeSeedTray(),e.closePastureTray(),e.inspectSelection=null,s.audio.playClick(),le.openVisitorPopover(S.id,F.left+S.sx,F.top+S.sy),rt(),e.refreshAll();return}if(S.kind==="hayday_stand"){le.close(),oe=null,e.clearBuildToolModes(),e.closeSeedTray(),e.closePastureTray(),e.inspectSelection=null,s.audio.playClick(),window.setTimeout(()=>{e.openWorkshopDialog("stand")},0);return}if(S.kind==="hayday_newspaper"){le.close(),oe=null,e.clearBuildToolModes(),e.closeSeedTray(),e.closePastureTray(),e.inspectSelection=null,s.audio.playMailboxRustle(De(S.sx)),window.setTimeout(()=>{e.openWorkshopDialog("stand"),Vi()},0);return}if(S.kind==="bubble"){const w=s.state.buildings.find(Z=>Z.uid===S.id),R=w?ie(w.itemId):void 0;if(!s.isVisitingNeighbor&&!s.strollModeActive&&!e.activeSeedCropId&&!e.activePastureAnimalId&&w&&R?.isFarmlandPlot&&w.cropId&&w.cropReadyAt&&Date.now()>=w.cropReadyAt){e.clearBuildToolModes(),e.closeSeedTray(),e.closePastureTray(),e.inspectSelection=null,d.triggerSquash(w.uid),s.audio.playTactileWoodTap(),le.openPlotWheel(w.uid,a.clientX,a.clientY),rt(),e.refreshAll();return}if(!s.isVisitingNeighbor&&!s.strollModeActive&&!e.activeSeedCropId&&!e.activePastureAnimalId&&w&&R?.isAnimalPasturePlot&&w.pastureAnimalId&&w.pastureReadyAt&&Date.now()>=w.pastureReadyAt){e.clearBuildToolModes(),e.closeSeedTray(),e.closePastureTray(),e.inspectSelection=null,d.triggerSquash(w.uid),s.audio.playTactileWoodTap(),le.openPastureWheel(w.uid,a.clientX,a.clientY),rt(),e.refreshAll();return}const U=w?.readyFarmGoods?[...w.readyFarmGoods]:[];d.triggerSquash(S.id),s.harvestBuildingBubble(S.id),w&&U.length>0&&Ks(U,w.readyFarmGoods?.length??0,S.sx,S.sy),e.inspectSelection=null,e.refreshAll();return}if(S.kind==="water_crop"){const w=s.state.buildings.find(ke=>ke.uid===S.id),R=w?ie(w.itemId):void 0,U=Date.now();if(!s.isVisitingNeighbor&&!s.strollModeActive&&!e.activeSeedCropId&&!e.activePastureAnimalId&&!e.selectedCatalogItem&&!e.bulldozerActive&&!e.pincerActive&&!e.moveModeActive&&w&&R?.isFarmlandPlot&&U>=w.constructEndsAt&&w.cropId&&w.cropReadyAt&&U<w.cropReadyAt&&!w.cropWateredBoost){d.triggerSquash(S.id),s.audio.playTactileWoodTap(),e.clearBuildToolModes(),e.closeSeedTray(),e.closePastureTray(),e.inspectSelection=null,le.openPlotWheel(w.uid,a.clientX,a.clientY),rt(),e.refreshAll();return}d.triggerSquash(S.id);const Z=s.waterCropPlot(S.id);Z.ok?(s.audio.playSwipeSowNote(0,De(S.sx)),d.juiceFx.spawnHarvestBurstRing(S.sx,S.sy,"#38bdf8"),d.juiceFx.emitWaterSplash(S.sx,S.sy),d.notifyJuice("harvest",S.sx,S.sy)):e.showToast(Z.msg,"💧"),e.inspectSelection=null,e.refreshAll();return}if(S.kind==="feed_pasture"){const w=s.state.buildings.find(Z=>Z.uid===S.id),R=w?ie(w.itemId):void 0;if(!s.isVisitingNeighbor&&!s.strollModeActive&&!e.activeSeedCropId&&!e.activePastureAnimalId&&!e.selectedCatalogItem&&!e.bulldozerActive&&!e.pincerActive&&!e.moveModeActive&&w&&R?.isAnimalPasturePlot&&Date.now()>=w.constructEndsAt&&w.pastureAnimalId){d.triggerSquash(S.id),s.audio.playTactileWoodTap(),e.clearBuildToolModes(),e.closeSeedTray(),e.closePastureTray(),e.inspectSelection=null,le.openPastureWheel(w.uid,a.clientX,a.clientY),rt(),e.refreshAll();return}d.triggerSquash(S.id);const U=s.feedAnimalPasture(S.id);U.ok?(s.audio.playSwipeSowNote(0,De(S.sx)),d.juiceFx.emitSeedScatter(S.sx,S.sy,6),d.notifyJuice("harvest",S.sx,S.sy)):e.showToast(U.msg,"🌾"),e.inspectSelection=null,e.refreshAll();return}if(S.kind==="escaped"){s.catchEscapedCreature(S.id),e.inspectSelection=null,e.refreshAll();return}if(S.kind==="zone_plaque"){e.clearBuildToolModes(),e.closeSeedTray(),e.inspectSelection={kind:"zone",zoneId:S.id},e.refreshAll();return}if(S.kind==="villager"){s.greetVillager(S.id),e.refreshAll();return}if(S.kind==="building"||S.kind==="building_cutaway"){const w=s.state.buildings.find(ye=>ye.uid===S.id);if(w){if(!s.isVisitingNeighbor&&w.awaitingUnveil){d.triggerSquash(w.uid),s.unveilBuilding(w.uid),e.inspectSelection=null,e.refreshAll();return}if(d.triggerSquash(S.id),s.isVisitingNeighbor){const ce=s.getVisitedBuildingHelpStatus(w);if(ce.canHelp){const Pe=s.helpVisitedNeighborBuilding(w.uid);Pe.ok?(d.notifyJuice("harvest",S.sx,S.sy),Ns(w.uid)):e.showToast(Pe.msg,"💧")}else if(ce.existingMark)e.showToast(`🏮 Đã treo đèn lồng chúc phúc: “${ce.existingMark.noteText}”`,"🏮");else{const Pe=ie(w.itemId),ve=s.getActiveVisitingNeighbor();e.showToast(`🏡 Đang ngắm "${Pe?.name??"Công trình"}" (${w.stars}★) tại vườn ${ve?.name??"bạn bè"}!`,ve?.avatarEmoji??"🏡")}e.inspectSelection=null,e.refreshAll();return}const ye=s.ensureNeighborSocial().homeLanternMarks.find(ce=>ce.buildingUid===w.uid);if(ye&&s.claimHomeLanternMark(ye.id).ok){d.notifyJuice("harvest",S.sx,S.sy),e.inspectSelection=null,e.refreshAll();return}const Ae=ie(w.itemId);if(Ae?.isFarmlandPlot&&Date.now()>=w.constructEndsAt){if(!w.cropId&&e.activeSeedCropId){const ce=e.activeSeedCropId,Pe=s.plantCropOnPlot(w.uid,ce);if(Pe.needSeedAcquire){e.activeSeedCropId=null,e.inspectSelection=null,e.refreshAll(),e.openSeedQuizDialog(ce,w.uid);return}if(!s.state.sandboxMode&&s.getPlantableSeedCount(ce)<=0&&(e.activeSeedCropId=null),Pe.ok){const ve=Je(w);d.triggerSquash(w.uid),s.audio.playSwipeSowNote(0,De(ve.sx)),d.juiceFx.spawnHarvestBurstRing(ve.sx,ve.sy,"#4ade80"),d.juiceFx.emitSeedScatter(ve.sx,ve.sy)}e.showToast(Pe.msg,Pe.ok?"🌱":"🪙"),e.inspectSelection=null,e.refreshAll();return}if(!s.strollModeActive&&!e.activeSeedCropId&&!e.activePastureAnimalId){if(!w.cropId&&M===w.uid){le.close(),oe=null,s.audio.playTactileWoodTap(),e.inspectSelection={kind:"building",uid:w.uid},e.refreshAll();return}e.clearBuildToolModes(),e.closeSeedTray(),e.closePastureTray(),e.inspectSelection=null,s.audio.playTactileWoodTap(),le.openPlotWheel(w.uid,a.clientX,a.clientY),rt(),e.refreshAll();return}if(w.cropId&&w.cropReadyAt&&Date.now()>=w.cropReadyAt){lt(w,"sickle",null,0),e.inspectSelection=null,e.refreshAll();return}if(w.cropId&&w.cropReadyAt&&Date.now()<w.cropReadyAt&&!w.cropWateredBoost){lt(w,"water",null,0),e.inspectSelection=null,e.refreshAll();return}if(!w.cropId){s.audio.playTactileWoodTap(),e.openSeedTray(void 0,w.uid);return}}else if(Ae?.isAnimalPasturePlot&&w.pastureAnimalId&&Date.now()>=w.constructEndsAt){if(!s.strollModeActive&&!e.activeSeedCropId&&!e.activePastureAnimalId){e.clearBuildToolModes(),e.closeSeedTray(),e.closePastureTray(),e.inspectSelection=null,s.audio.playTactileWoodTap(),le.openPastureWheel(w.uid,a.clientX,a.clientY),rt(),e.refreshAll();return}if(w.pastureReadyAt&&Date.now()>=w.pastureReadyAt){lt(w,"pasture_harvest",null,0),e.inspectSelection=null,e.refreshAll();return}if(w.pastureReadyAt&&Date.now()<w.pastureReadyAt&&!w.pastureFedBoost){lt(w,"feed",null,0),e.inspectSelection=null,e.refreshAll();return}}else if(Ae?.isAnimalPasturePlot&&!w.pastureAnimalId&&Date.now()>=w.constructEndsAt){if(e.activePastureAnimalId){const ce=s.stockAnimalOnPasture(w.uid,e.activePastureAnimalId);ce.ok&&(d.triggerSquash(w.uid),s.audio.playSwipeSowNote(0,De(S.sx))),e.showToast(ce.msg,ce.ok?"🐾":"🪙"),e.inspectSelection=null,e.refreshAll()}else y===w.uid?(s.audio.playTactileWoodTap(),e.inspectSelection={kind:"building",uid:w.uid},e.refreshAll()):(s.audio.playTactileWoodTap(),e.openPastureTray(void 0,w.uid));return}else if(w.storedSickle>0||w.readyFarmGoods&&w.readyFarmGoods.length>0){const ce=w.readyFarmGoods?[...w.readyFarmGoods]:[];s.harvestBuildingBubble(w.uid),ce.length>0&&Ks(ce,w.readyFarmGoods?.length??0,S.sx,S.sy)}else s.audio.playTactileWoodTap()}const R=s.state.buildings.find(ye=>ye.uid===S.id),U=R?ie(R.itemId):void 0,Z=R&&Date.now()>=R.constructEndsAt?yi.triggerLandmarkEasterEgg(R.itemId,R.gx+(U?U.width*.5:1),R.gy+(U?U.height*.5:1),Date.now()):null;Z?.triggered&&(Z.sfx==="owl"?s.audio.playOwlHoot(.08):Z.sfx==="spell"?s.audio.playSpell():s.audio.playClick(),Z.toastVi&&e.showToast(Z.toastVi,"✨")),e.clearBuildToolModes(),e.closeSeedTray(),e.closePastureTray(),e.inspectSelection={kind:"building",uid:S.id};const ke=E();S.sy>ke.height-190&&(c.y+=(S.sy-(ke.height-210))/c.zoom),e.refreshAll();return}}}const ue=s.grid[X.gy]?.[X.gx];if(!s.isVisitingNeighbor&&ue&&!s.state.unlockedZones.includes(ue.zoneId)){e.clearBuildToolModes(),e.closeSeedTray(),e.closePastureTray(),e.inspectSelection={kind:"zone",zoneId:ue.zoneId},e.refreshAll();return}if(s.strollModeActive&&!s.isVisitingNeighbor){s.setStrollDestination(X.fgx??X.gx,X.fgy??X.gy),e.inspectSelection=null,e.refreshAll();return}if(!s.isVisitingNeighbor&&!e.inspectSelection&&ue&&!ue.buildingUid&&(ue.terrain==="sea"||ue.terrain==="water"&&ue.zoneId==="ho_sen_ngoc")){le.close(),oe=null,e.openRiverFishingDialog(ue.terrain==="sea"?"cornish_sea":"lotus_lake");return}le.close(),oe=null,e.inspectSelection=null,e.refreshAll()}),n.addEventListener("contextmenu",a=>a.preventDefault()),n.addEventListener("wheel",a=>{a.preventDefault(),le.isOpen()&&(le.close(),oe=null),Y=null,he.cancel();const r=E(),u=a.clientX-r.left,v=a.clientY-r.top,f=(u-r.width*.5)/c.zoom+c.x,D=(v-r.height*.5)/c.zoom+c.y,C=a.deltaY<0?1.1:.91;c.zoom=Math.max(.32,Math.min(2.15,c.zoom*C)),c.x=f-(u-r.width*.5)/c.zoom,c.y=D-(v-r.height*.5)/c.zoom},{passive:!1});let pt=performance.now(),wt=0;const Js=window.matchMedia?.("(pointer: coarse)").matches?1e3/30-2:0,ji=new zo,Zs=new Br,st=document.createElement("div");st.id="gamepadRadialMenu",st.className="aaa-gamepad-radial",st.hidden=!0,st.innerHTML=`
    <div class="aaa-gamepad-wheel">
      ${Ri.map(a=>{const r=a.index*Math.PI*2/8,u=50+Math.cos(r)*37,v=50+Math.sin(r)*37;return`<div class="aaa-gamepad-slice" data-radial-idx="${a.index}" style="left:${u.toFixed(1)}%;top:${v.toFixed(1)}%;">${a.icon}<br/>${a.labelVi}</div>`}).join("")}
    </div>
  `,t.appendChild(st);let mt=null,Vt=!1;const ei=a=>{switch(a){case"seeds":e.openSeedTray();break;case"barn":e.openWorkshopDialog("barn");break;case"orders":{e.activeQuestTab="orders",e.renderQuestDialog(),e.root.querySelector("#questDialog")?.showModal();break}case"match3":e.openMatch3Dialog();break;case"arcade":e.openPuzzleArcadeDialog();break;case"seedquiz":e.openSeedQuizDialog();break;case"neighbors":e.openNeighborDialog("friends");break;case"feast":e.openHarvestFeastDialog();break}},cs=ga(),Xi=cs.isTouch||ci();d.adaptiveDprCap=Math.min(d.adaptiveDprCap,cs.initialDprCap);const Qi=e.root.querySelector("#match3Dialog"),Yi=e.root.querySelector("#puzzleArcadeDialog"),Ji=e.root.querySelector("#seedQuizDialog"),ds=Array.from(e.root.querySelectorAll("dialog"));let me=0,Dt=0,ti=0,ft=0,Wt=.25,hs=0;const Zi=5e3,si=e.root.querySelector("#minimapWrap"),Bt=()=>{Dt&&(window.clearInterval(Dt),Dt=0)},Gt=()=>{xt||Dt||document.hidden||(Dt=window.setInterval(()=>{if(xt||document.hidden||!Se){Bt();return}s.update(1)},1e3))},us=()=>{const a=Se;Se=!!(Qi?.open||Yi?.open||Ji?.open),Qe=Se||ds.some(r=>r.open),Qe&&le.isOpen()&&(le.close(),oe=null),Se?(me&&(cancelAnimationFrame(me),me=0),Gt()):(Bt(),a&&!document.hidden&&!me&&!xt&&(pt=performance.now(),me=requestAnimationFrame(Et))),a&&!Se&&os&&(os=!1,e.refreshAll(),Ss.refresh())};us();let Kt=null;if(typeof MutationObserver<"u"){Kt=new MutationObserver(()=>{us()});for(const a of ds)Kt.observe(a,{attributes:!0,attributeFilter:["open"]})}e.root.addEventListener("close",us,!0);function Et(a){if(me=0,xt)return;if(document.hidden){pt=a;return}if(Se){pt=a,Gt();return}if(a-pt<Js){me=requestAnimationFrame(Et);return}const r=(a-pt)/1e3;if(pt=a,!Qe&&r>.002&&r<.5&&(qr(r*1e3),Zs.recordFrameFps(1/r),wt%90===0&&wt>0)){const x=Zs.getHealthReport(),b=Js>0?30:60,M=Math.min(cs.maxDprCap,pa(x.p5LowFps,Xi,b));(M<d.adaptiveDprCap||M>d.adaptiveDprCap&&a-hs>=Zi)&&(d.adaptiveDprCap=M,hs=a)}const u=ji.poll();if(u.connected){if(u.panDx!==0||u.panDy!==0){Y=null,he.cancel(),e.rideCamUid=null;const x=380/c.zoom*Math.min(.05,r);c.x+=u.panDx*x,c.y+=u.panDy*x}if(u.radialOpen?(st.hidden=!1,Vt=!0,u.radialActionId&&(mt=u.radialActionId),st.querySelectorAll("[data-radial-idx]").forEach(x=>{x.dataset.selected=String(Number(x.dataset.radialIdx)===u.radialSliceIndex)}),u.confirmJustPressed&&mt&&(st.hidden=!0,Vt=!1,ei(mt),mt=null)):Vt&&(st.hidden=!0,Vt=!1,mt&&(ei(mt),mt=null)),u.cancelJustPressed){const x=ds.filter(b=>b.open);x.length>0?x[x.length-1]?.close():e.hasOpenFloatingTray()&&e.hideOpenFloatingTrays()}}if((te.has("w")||te.has("arrowup")||te.has("s")||te.has("arrowdown")||te.has("a")||te.has("arrowleft")||te.has("d")||te.has("arrowright"))&&(Y=null,he.cancel()),Y){const x=Math.min(1,Math.max(0,(a-Y.startMs)/Y.durationMs)),b=1-Math.pow(1-x,3);c.x=Y.fromX+(Y.toX-Y.fromX)*b,c.y=Y.fromY+(Y.toY-Y.fromY)*b,c.zoom=Y.fromZoom+(Y.toZoom-Y.fromZoom)*b,x>=1&&(Y=null)}else e.rideCamUid||he.update(c,r);const v=340/c.zoom*Math.min(.05,r);if(te.size>0&&Qe&&te.clear(),s.strollModeActive&&s.playerStrollAvatar&&!s.isVisitingNeighbor){let x=0,b=0;if((te.has("w")||te.has("arrowup"))&&(b-=1),(te.has("s")||te.has("arrowdown"))&&(b+=1),(te.has("a")||te.has("arrowleft"))&&(x-=1),(te.has("d")||te.has("arrowright"))&&(x+=1),x!==0||b!==0){const y=St(s.playerStrollAvatar.gx,s.playerStrollAvatar.gy,c,window.innerWidth,window.innerHeight),T=Ke(y.sx+x*54*c.zoom,y.sy+b*54*c.zoom,c,window.innerWidth,window.innerHeight);s.setStrollDestination(T.fgx,T.fgy)}const M=Tt(s.playerStrollAvatar.gx,s.playerStrollAvatar.gy,c.viewRot??0);c.x+=(M.wx-c.x)*Math.min(1,r*6.5),c.y+=(M.wy-14-c.y)*Math.min(1,r*6.5)}else(te.has("w")||te.has("arrowup"))&&(e.rideCamUid=null,c.y-=v),(te.has("s")||te.has("arrowdown"))&&(e.rideCamUid=null,c.y+=v),(te.has("a")||te.has("arrowleft"))&&(e.rideCamUid=null,c.x-=v),(te.has("d")||te.has("arrowright"))&&(e.rideCamUid=null,c.x+=v);let f=!0,D=Math.min(.1,r);if(Se)if(ft+=r,ft>=1){const x=Math.min(2.5,ft);ft=0,s.update(x),D=Math.min(.1,x)}else f=!1;else if(ft>0){const x=Math.min(2.5,r+ft);ft=0,s.update(x)}else s.update(r);if(yi.update(r),e.rideCamUid&&!Se){const x=s.state.buildings.find(M=>M.uid===e.rideCamUid),b=s.coasterCircuits.get(e.rideCamUid);if(b&&b.waypoints.length>=3){const M=ln(b.waypoints,b.isClosed,Date.now()/1e3,3);if(M.length>0){const y=M[0],T=Tt(y.gx+.5,y.gy+.5,c.viewRot??0),I=T.wx,F=T.wy-(y.elev*Qt+10);c.x+=(I-c.x)*Math.min(1,r*10),c.y+=(F-c.y)*Math.min(1,r*10),c.zoom+=(1.38-c.zoom)*Math.min(1,r*5),e.rideCamSpeedText=`${y.speedKmh} km/h (${y.onChainLift?"⛓️ Xích kéo lên đồi":"🔥 Đang đổ đèo!"})`,wt%8===0&&e.refreshFloatingBanner()}}else if(x){const M=Date.now()/1e3,y=x.gx+2+Math.cos(M*2.1)*1.4,T=x.gy+2+Math.sin(M*2.1)*1.4,I=Tt(y,T,c.viewRot??0);c.x+=(I.wx-c.x)*Math.min(1,r*8),c.y+=(I.wy-22-c.y)*Math.min(1,r*8),c.zoom+=(1.35-c.zoom)*Math.min(1,r*5),e.rideCamSpeedText="58 km/h (🎢 Hầm vàng Gringotts)",wt%12===0&&e.refreshFloatingBanner()}else e.rideCamUid=null,e.refreshFloatingBanner()}if(f&&(l.tickBgmCrossfade(D),Wt+=D),f&&Wt>=.25){const x=Math.min(.35,Wt);Wt=0;const b=s.getRealTimePeriod(),M=s.getCurrentWeather(),y=c.viewRot??0,T=Tt(3,17,y),I=Math.hypot(c.x-T.wx,c.y-T.wy)<420,F=Ke(window.innerWidth*.5,window.innerHeight*.5,c,window.innerWidth,window.innerHeight),O=Math.max(0,Math.min(Le-1,Math.round(F.fgx))),j=Math.max(0,Math.min(Le-1,Math.round(F.fgy)));let X=Number.POSITIVE_INFINITY;for(let R=-5;R<=5;R++){const U=s.grid[j+R];if(U)for(let Z=-5;Z<=5;Z++){const ke=U[O+Z];if(!ke||ke.terrain!=="water"&&ke.terrain!=="sea")continue;const ye=Tt(O+Z+.5,j+R+.5,y),Ae=Math.hypot(c.x-ye.wx,c.y-ye.wy);Ae<X&&(X=Ae)}}let Ie=Number.POSITIVE_INFINITY,ue=Number.POSITIVE_INFINITY,K=Number.POSITIVE_INFINITY,S=Number.POSITIVE_INFINITY;const V=Date.now(),w=!!(s.state.supply.activeBrew&&s.state.supply.activeBrew.endsAt>V);for(let R=0;R<s.state.buildings.length;R++){const U=s.state.buildings[R];if(V<U.constructEndsAt)continue;const Z=ie(U.itemId);if(!Z)continue;const ke=!!(U.workshopQueue&&U.workshopQueue.length>0&&U.workshopQueue[0].endsAt>V)||!!(Z.isWorkshopBrewery&&w),ye=!!(Z.isAnimalPasturePlot&&U.pastureAnimalId),Ae=Z.id==="burrow_apple_orchard"||Z.id==="burrow_flower_garden"||!!(Z.isFarmlandPlot&&U.cropId),ce=Z.id.startsWith("yule_")||Z.id==="halloween_arch"||Z.id==="burrow_feast_marquee";if(!ke&&!ye&&!Ae&&!ce)continue;const Pe=Tt(U.gx+.5,U.gy+.5,y),ve=Math.hypot(c.x-Pe.wx,c.y-Pe.wy);ke&&ve<Ie&&(Ie=ve),ye&&ve<ue&&(ue=ve),Ae&&ve<K&&(K=ve),ce&&ve<S&&(S=ve)}l.updateSoundscape(x,b==="night"||b==="dusk",c.zoom,I,M.kind,s.getActiveFestival()!=="none",b,{waterDistPx:X,activeWorkshopDistPx:Ie,pastureDistPx:ue,orchardDistPx:K,festiveDistPx:S})}if(!Se&&(!Qe||a-ti>=80)){ti=a;const x=e.pendingTouchTile?{gx:e.pendingTouchTile.gx,gy:e.pendingTouchTile.gy}:G;if(d.activeSeedBrushCropId=e.activeSeedCropId,d.activePastureBrushAnimalId=e.activePastureAnimalId,le.isOpen()&&oe&&(s.isVisitingNeighbor||Math.abs(c.x-oe.x)>2||Math.abs(c.y-oe.y)>2||Math.abs(c.zoom-oe.zoom)>.005||(c.viewRot??0)!==oe.rot)&&(le.close(),oe=null),!N&&!ee&&!z&&(s.state.settings.rendererMode??"webgl2")!=="canvas"&&se(),J){const T=!ee&&!!(N&&!N.gpuDevice.contextLost)&&(s.state.settings.rendererMode??"webgl2")!=="canvas",I=T?"webgl2":"canvas";J.mode!==I&&(J.mode=I,Q&&(Q.style.display=T?"block":"none"),T?(d.releaseGroundCache(),n.style.position="relative",n.style.zIndex="1",n.style.background="transparent"):(h.loadDeferredWorldSprites(),n.style.position="",n.style.zIndex="",n.style.background=""))}const b=J,M=N&&!N.gpuDevice.contextLost?b?.mode??"canvas":"canvas";Lt=M==="webgl2"?"webgl2":"canvas";const y=e.inspectSelection?.kind==="building"?e.inspectSelection.uid:null;if(M!=="webgl2"&&d.render(s,c,x,e.selectedCatalogItem,e.rotation,e.bulldozerActive,y,e.movingBuildingUid,e.pincerPicked?.label??null,r),N&&b&&!N.gpuDevice.contextLost&&M!=="canvas"){if(ne.moved&&!Qe){const I=Math.max(1,window.innerWidth),F=Math.max(1,window.innerHeight),O=1/Math.max(.15,c.zoom);H.wx=(ne.x-I*.5)*O+c.x,H.wy=(ne.y-F*.5)*O+c.y,H.active=!0}else H.active=!1;const T=M==="webgl2"?d.tickJuice(r):q;N.renderFrame(s,c,b,H,Date.now(),{hoverTile:x,selectedCatalogItem:e.selectedCatalogItem,rotation:e.rotation,bulldozerActive:e.bulldozerActive,selectedBuildingUid:y,movingBuildingUid:e.movingBuildingUid,hotspotsOut:M==="webgl2"?d.hotspots:void 0,skipReadyBubbleSprites:M==="webgl2",adaptiveDprCap:d.adaptiveDprCap,squashMap:d.squashMap,completionPopMap:d.completionPopMap,shakeX:T.x,shakeY:T.y}),M==="webgl2"&&d.renderWorldUiOverlays(s,c,y,e.movingBuildingUid,!!(e.movingBuildingUid||e.selectedCatalogItem||e.bulldozerActive),!0,x,e.selectedCatalogItem,e.rotation,e.bulldozerActive,e.pincerPicked?.label??null,r,!0)}if($e){const T=a-$e.startMs;if(T>=95){const I=Math.max(0,Math.min(1,(T-95)/(Vs-95))),F=d.ctx,O=d.dpr;F.save(),F.setTransform(O,0,0,O,0,0),F.beginPath(),F.arc($e.sx,$e.sy-18,17,0,Math.PI*2),F.strokeStyle="rgba(36, 23, 19, 0.52)",F.lineWidth=5,F.stroke(),F.beginPath(),F.arc($e.sx,$e.sy-18,17,-Math.PI*.5,-Math.PI*.5+Math.PI*2*I),F.strokeStyle="#fde047",F.lineCap="round",F.lineWidth=3.5,F.stroke(),F.restore()}}wt++,!Qe&&wt%6===0&&!e.photoModeActive&&!e.minimapCollapsed&&si&&!si.classList.contains("hidden")&&!e.minimapCanvas.classList.contains("hidden")&&d.renderMinimap(e.minimapCanvas,s,c)}me=requestAnimationFrame(Et)}zi=()=>{me&&(cancelAnimationFrame(me),me=0),Bt(),te.clear(),l.pause()},!Se&&!document.hidden?me=requestAnimationFrame(Et):Se&&!document.hidden&&Gt(),document.addEventListener("visibilitychange",()=>{if(document.hidden)te.clear(),me&&(cancelAnimationFrame(me),me=0),Bt(),s.saveToStorage(),ys(!0),l.pause();else{if(xt)return;pt=performance.now(),l.resume(),Se?Gt():me||(me=requestAnimationFrame(Et))}});const ii=()=>{s.saveToStorage(),ys(!0)};window.addEventListener("pagehide",ii),window.addEventListener("pagehide",a=>{a.persisted||(me&&(cancelAnimationFrame(me),me=0),Bt(),Kt?.disconnect(),Kt=null,N?.destroy(),N=null,d.destroy())}),window.addEventListener("beforeunload",ii)}function $s(o,t){xt=!0,zi?.(),document.getElementById("hangsoc-boot-shell")?.remove();const i=document.querySelector(".hpvn-stop"),n=i??document.createElement("div");n.className="hpvn-stop",n.setAttribute("role","alertdialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label",o),n.innerHTML='<div><h2></h2><p></p><button type="button">Tải lại</button></div>',n.querySelector("h2").textContent=o,n.querySelector("p").textContent=t;const l=n.querySelector("button");l.addEventListener("click",()=>window.location.reload()),i||document.body.appendChild(n),l.focus()}zr().catch(o=>{console.error("Lỗi khởi động Trang Trại Hang Sóc:",o),o?.hpvn?$s("Cần mở game từ HPVN",o.message):$s("Chưa tải được trang trại","Máy chủ HPVN chưa trả lời. Kiểm tra mạng rồi tải lại.")});
