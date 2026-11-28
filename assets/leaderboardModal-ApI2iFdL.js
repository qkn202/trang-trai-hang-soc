var G=Object.defineProperty;var A=(s,a,e)=>a in s?G(s,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[a]=e;var c=(s,a,e)=>A(s,typeof a!="symbol"?a+"":a,e);import{v as q,U as N,d as L,u as I}from"./hpvn-platform-DBkICZrK.js";import{ao as D,ap as _}from"./ui-hud-DmhCexV2.js";import{a6 as F,cz as d,ag as R,a7 as k,cA as b,cB as M,cC as T,cD as j,bz as B,cE as x,cF as X}from"./sim-foundation-B_f4ddca.js";import"./game-data-CiBq2Is-.js";import"./sim-data-Czhy71CA.js";import"./sim-world-DG4XU4jG.js";import"./sim-core-Bbf75Fce.js";import"./engine-3l2WXi_6.js";function l(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const O=new Set(["","🧙","🧙‍♂️","🧙‍♀️","🌐"]);function g(s){if(s.portraitSprite)return`<img class="hs-lb-av" src="/trang-trai-hang-soc/sprites/${l(s.portraitSprite)}.webp" alt="">`;const a=I(O.has(s.avatarEmoji)?"":s.avatarEmoji,s.name);return _(s.avatarUrl,a,"hs-lb-av")}const V=s=>`<span class="hs-lb-house">${l(s.house)}</span>`,$=s=>`<span class="hs-lb-line"><span class="hs-lb-name hs-raw">${l(s.isPlayer?s.name.replace(/\s*\(Bạn\)$/,""):s.name)}</span>${s.isPlayer?'<span class="hs-lb-tag">Bạn</span>':s.isFriend?'<span class="hs-lb-tag">Bạn bè</span>':""}</span>`,y=s=>!s.isPlayer&&s.neighborId?`<button type="button" class="hs-lb-hit" data-lb-visit="${l(s.neighborId)}" aria-label="Thăm vườn ${l(s.name)}"></button>`:"";function H(s,a=!1,e=!1){const t=L(),i=Math.max(0,Math.floor(s.cupContributionPoints||0));if(i>0)return a?`<span class="hs-lb-house-pts">+${i} đ Nhà</span>`:`<span class="hs-lb-house-pts">· +${i} đ Nhà</span>`;const n=Math.max(0,Math.floor(s.primaryValue));return s.isPlayer?a?`<span class="hs-lb-house-need is-pod">${n}/${t} ${e?"mốc":"màn"}</span>`:`<span class="hs-lb-house-need">· ${n}/${t} Cúp Nhà</span>`:""}function w(s,a,e=!1,t=!1){const i=a===1?`<img class="hs-lb-crest" src="/trang-trai-hang-soc/sprites/crest-${l(s.house.toLowerCase())}.webp" alt="${l(s.house)}">`:"",n=e?`<span class="hs-lb-pts">${l(s.primaryDisplayVi)}</span><span class="hs-lb-pod-lv">${l(s.house)}</span>`:`<span class="hs-lb-pts">${l(s.ratingDisplayVi)}</span><span class="hs-lb-pod-lv">${l(s.primaryDisplayVi)}</span>${H(s,!0,t)}`;return`
    <li class="hs-lb-pod place-${a}${s.isPlayer?" is-me":""}" data-house="${l(s.house)}">
      <span class="hs-lb-pod-av">${g(s)}${i}</span>
      ${$(s)}
      <span class="hs-lb-block"><span class="hs-lb-place" role="img" aria-label="Hạng ${a}">${a}</span>${n}</span>
      ${y(s)}
    </li>`}function v(s,a=!1,e=!1){if(a)return`
    <li class="hs-lb-row${s.isPlayer?" is-me":""}" data-house="${l(s.house)}">
      <span class="hs-lb-rank">${s.rank.toLocaleString("vi-VN")}</span>
      ${g(s)}
      <span class="hs-lb-who">${$(s)}<span class="hs-lb-sub">${V(s)}<span class="hs-lb-lv">· Tổng tích luỹ</span></span></span>
      <span class="hs-lb-pts">${l(s.primaryDisplayVi)}</span>
      ${y(s)}
    </li>`;const t=s.isPlayer&&s.primaryValue>=L()?`<span class="hs-lb-lv">· ${l(s.league.labelVi)}</span>`:"";return`
    <li class="hs-lb-row${s.isPlayer?" is-me":""}" data-house="${l(s.house)}">
      <span class="hs-lb-rank">${s.rank.toLocaleString("vi-VN")}</span>
      ${g(s)}
      <span class="hs-lb-who">${$(s)}<span class="hs-lb-sub">${V(s)}<span class="hs-lb-lv">· ${l(s.primaryDisplayVi)}</span>${H(s,!1,e)}${t}</span></span>
      <span class="hs-lb-pts">${l(s.ratingDisplayVi)}</span>
      ${y(s)}
    </li>`}class as{constructor(a,e){c(this,"activeGameId","match3");c(this,"activeScope","valley");c(this,"onJumpToGame");c(this,"onVisitNeighbor");c(this,"onOpenNeighborBook");c(this,"onEnsureMounted");c(this,"root");c(this,"sim");this.root=a,this.sim=e}configure(a,e){a?this.activeGameId=F(a)?a:d.includes(this.activeGameId)?this.activeGameId:R(a):d.includes(this.activeGameId)||(this.activeGameId="match3"),e==="valley"||e==="personal"?this.activeScope=e:(e==="overall"||e==="friends")&&(this.activeScope="overall")}syncCloud(){const a=this.root.querySelector("#albumDialog");k(this.sim.state,this.activeGameId).catch(()=>{}).then(()=>Promise.all([q().catch(()=>null),b(this.activeGameId).catch(()=>[]),...d.map(e=>M(e))])).then(()=>{a?.open&&this.root.querySelector("#leaderboardTabMount")&&this.render()})}open(a,e){this.configure(a,e);const t=this.root.querySelector("#albumDialog");if(!this.root.querySelector("#leaderboardTabMount")&&(this.onEnsureMounted?.(),!this.root.querySelector("#leaderboardTabMount"))){const i=this.root.querySelector("#albumDialogContent");if(i){const n=document.createElement("div");n.id="leaderboardTabMount",i.appendChild(n)}}this.render(),t&&!t.open&&t.showModal(),this.syncCloud()}close(){const a=this.root.querySelector("#albumDialog");a?.open&&a.close()}render(a){const e=a??this.root.querySelector("#leaderboardTabMount");if(!e)return;const t=d.map(p=>{const u=T[p],C=p===this.activeGameId;return`<button type="button" role="tab" aria-selected="${C}" data-lb-game="${p}" class="lb-game-tab ${C?"active":""}" title="${l(u.titleVi)}"><span class="lb-tab-copy"><strong>${l(u.tabVi)}</strong></span></button>`}).join(""),i=this.activeScope==="friends"?"overall":this.activeScope,n=(p,u)=>`<button type="button" role="tab" aria-selected="${i===p}" data-lb-scope="${p}" class="lb-scope-pill ${i===p?"active":""}">${u}</button>`,h=T[this.activeGameId],r=this.activeGameId==="farm",o=j(void 0,this.activeGameId),f=N(),m=i==="overall"?`<div class="hs-lb-week-bar is-overall">
            <span class="hs-lb-week-key">Xếp Hạng Tổng · Top 3</span>
            <span class="hs-lb-week-sched">${r?"Tổng mốc vụ mùa · Mọi thời đại":"Tổng màn đã chơi · Mọi thời đại"}</span>
          </div>`:`<div class="hs-lb-week-bar">
            <span class="hs-lb-week-key">BXH Tuần ${l(o)}</span>
            <span class="hs-lb-week-sched">${l(f)}</span>
          </div>`,S=r?"Về vườn":"Chơi",P=`
      <div class="hs-lb-bar">
        <div class="lb-scope-pills" role="tablist" aria-label="Phạm vi bảng xếp hạng">${n("valley","Thung Lũng")}${n("overall","Xếp Hạng Tổng")}${n("personal","Kỷ Lục")}</div>
        <button id="btnLbPlayActiveGame" type="button" class="brass-btn gold-cta hs-lb-play" aria-label="${l(S)} ${l(h.shortVi)}">${S}</button>
      </div>
      ${m}`,E=r&&i!=="personal"?this.renderFarmScoreCardHtml():"";e.innerHTML=`
      <div class="lb-shell">
        <div class="lb-game-tabs" role="tablist" aria-label="Chọn bảng xếp hạng từng môn">${t}</div>
        ${P}
        ${E}
        ${i==="personal"?this.renderRecordsHtml():this.renderStandingHtml(i)}
      </div>
    `,D(e),this.bindEvents(e)}renderFarmScoreCardHtml(){const a=B(this.sim.state),e=a.qualifiedForHouseCup?"is-ok":"",t=a.qualifiedForHouseCup?`✓ Đủ mốc Cúp Nhà (${a.weeklyMilestonesCleared} mốc tuần · ${a.weeklyWeightedScore.toLocaleString("vi-VN")} đ)`:`Mốc tuần: ${a.weeklyMilestonesCleared}/${a.minMilestonesForHouseCup} để ghi điểm Cúp Nhà`,i=x.map(r=>`<span class="hs-lb-farm-band">${l(r.labelVi)}: ${r.xpRequired} XP → +${r.cupPointsPerMilestone} đ</span>`).join(""),n=["harvest_crop","workshop_batch","owl_order","cargo_crate","county_fair_basket","derby_task","pasture_harvest","visitor_sale"].map(r=>{const o=X[r];return`<li class="hs-lb-farm-rule"><span>${o.emoji} ${l(o.labelVi)}</span><strong>${l(o.rangeNoteVi)}</strong></li>`}).join(""),h=a.recentLog.length>0?`<div class="hs-lb-farm-recent">Gần đây: ${a.recentLog.slice(0,3).map(r=>`${l(r.labelVi)} (+${r.points} XP)`).join(" · ")}</div>`:"";return`
      <section class="hs-lb-farm-card" aria-label="Tiến độ Mốc Vụ Mùa Nông Trại">
        <div class="hs-lb-farm-top">
          <div class="hs-lb-farm-title-wrap">
            <strong class="hs-lb-farm-title">🌾 Mốc Vụ Mùa #${a.currentMilestone}</strong>
            <span class="hs-lb-farm-reward hs-glance-chip is-gold" title="Thưởng vượt Mốc Vụ Mùa hiện tại (+1 Sao Phép Thuật mỗi mốc)">🏆 +${a.nextMilestoneCupPoints} đ · 🪙 +25 · 🌟 +1</span>
          </div>
          <span class="hs-lb-farm-xp">⭐ ${a.milestoneXp.toLocaleString("vi-VN")}/${a.milestoneXpRequired.toLocaleString("vi-VN")} XP</span>
        </div>
        <div class="hs-lb-farm-bar" role="progressbar" aria-label="Tiến độ Mốc Vụ Mùa hiện tại" aria-valuemin="0" aria-valuemax="${a.milestoneXpRequired}" aria-valuenow="${a.milestoneXp}">
          <div class="hs-lb-farm-fill" style="width:${a.milestoneProgressPct}%"></div>
        </div>
        <div class="hs-lb-farm-meta hs-glance-strip">
          <span class="hs-lb-farm-qual hs-glance-chip ${e}" title="${l(t)}">${a.qualifiedForHouseCup?`✓ Cúp Nhà · ${a.weeklyMilestonesCleared} mốc`:`🎯 Tuần ${a.weeklyMilestonesCleared}/${a.minMilestonesForHouseCup} mốc`}</span>
          <span class="hs-glance-chip is-gold" title="Điểm quy đổi Cúp Nhà tuần này">🏆 ${a.weeklyWeightedScore.toLocaleString("vi-VN")} đ</span>
          <span class="hs-lb-farm-total hs-glance-chip" title="Tổng Mốc Vụ Mùa đã vượt mọi thời đại">🌾 Tổng ${a.clearedMilestones.toLocaleString("vi-VN")}</span>
        </div>
        ${h}
        <details class="hs-lb-farm-details">
          <summary>📖 Cách tính điểm Nông Trại (Môn #7)</summary>
          <div class="hs-lb-farm-bands">${i}</div>
          <ul class="hs-lb-farm-rules">${n}</ul>
        </details>
      </section>
    `}renderStandingHtml(a){const e=this.sim.getMinigameLeaderboard(this.activeGameId,a,"all"),t=this.activeGameId==="farm";if(a==="overall"){const o=e.entries.slice(0,3);return o.length?o.length<3?`<ol class="hs-lb-list">${o.map(m=>v(m,!0,t)).join("")}</ol>`:`<ol class="hs-lb-podium" aria-label="Top 3 xếp hạng tổng">${[1,2,3].map(m=>w(o[m-1],m,!0,t)).join("")}</ol>`:`<p class="hs-lb-note">${t?"Chưa có chủ vườn nào vượt mốc vụ mùa.":"Chưa có học viên hoàn thành màn nào."}</p>`}const{entries:i}=e,n=e.isLegacyCloudFallback?`<p class="hs-lb-note">Đang chờ máy chủ HPVN đồng bộ BXH Tuần ${l(e.weekKey)} cho các thành viên khác.</p>`:"";if(!i.length)return n||'<p class="hs-lb-note">Chưa có học viên ghi điểm tuần này.</p>';if(i.length<3)return`<ol class="hs-lb-list">${i.map(o=>v(o,!1,t)).join("")}</ol>${n}`;const h=[1,2,3].map(o=>w(i[o-1],o,!1,t)).join(""),r=i.slice(3).map(o=>v(o,!1,t)).join("");return`<ol class="hs-lb-podium" aria-label="Top 3 tuần ${l(e.weekKey)}">${h}</ol>${r?`<ol class="hs-lb-list" start="4">${r}</ol>`:""}${n}`}renderRecordsHtml(){return`<ol class="hs-lb-list is-records">${this.sim.getAllPersonalLeaderboardSummaries().map(e=>{const t=e.cupContributionPoints>0?`<span class="hs-lb-house-pts">· +${e.cupContributionPoints} đ Nhà</span>`:"",i=e.allTimeStageDisplayVi.replace(/\/[\d.,]+$/,"");return`
      <li class="hs-lb-row is-game">
        <img class="hs-lb-av" src="${e.meta.spriteIcon}" alt="">
        <span class="hs-lb-who"><span class="hs-lb-line"><span class="hs-lb-name">${l(e.meta.tabVi)}</span></span><span class="hs-lb-sub"><span class="hs-lb-lv">${l(e.primaryDisplayVi)}</span><span>· Hạng ${e.valleyRank}/${e.valleyTotal}</span>${t}<span class="hs-lb-lv">· Đỉnh ${l(i)}</span></span></span>
        <span class="hs-lb-pts">${l(e.ratingDisplayVi)}</span>
        <button type="button" class="hs-lb-hit" data-lb-jump-play="${e.gameId}" aria-label="Chơi ${l(e.meta.shortVi)}"></button>
      </li>`}).join("")}</ol>`}bindEvents(a){a.querySelectorAll("[data-lb-game]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.lbGame;!t||!d.includes(t)||(this.sim.audio.playClick(),this.activeGameId=t,this.activeScope==="personal"&&(this.activeScope="valley"),this.render(),k(this.sim.state).catch(()=>{}).then(()=>Promise.all([M(t),b(t)])).then(([i,n])=>{this.root.querySelector("#albumDialog")?.open&&(i.length>0||n.length>0)&&this.activeGameId===t&&this.render()}))})}),a.querySelectorAll("[data-lb-scope]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.lbScope;if(t&&(this.sim.audio.playClick(),this.activeScope=t==="friends"?"overall":t,this.render(),this.activeScope==="overall")){const i=this.activeGameId;b(i).then(n=>{this.root.querySelector("#albumDialog")?.open&&n.length>0&&this.activeGameId===i&&this.activeScope==="overall"&&this.render()})}})}),a.querySelector("#btnLbPlayActiveGame")?.addEventListener("click",()=>{this.sim.audio.playClick();const e=this.activeGameId;this.close(),this.onJumpToGame?.(e)}),a.querySelectorAll("[data-lb-jump-play]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.lbJumpPlay;t&&(this.sim.audio.playClick(),this.close(),this.onJumpToGame?.(t))})}),a.querySelectorAll("[data-lb-visit]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.lbVisit;t&&(this.sim.audio.playClick(),this.close(),this.onVisitNeighbor?.(t))})})}}export{as as LeaderboardModalController};
