var N=Object.defineProperty;var q=(s,a,e)=>a in s?N(s,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[a]=e;var m=(s,a,e)=>q(s,typeof a!="symbol"?a+"":a,e);import{v as D,U as O,d as E,u as R}from"./hpvn-platform-DuFGijCi.js";import{ap as j,aq as F}from"./ui-hud-Cd99yHg1.js";import{u as B,cI as $,J as X,cJ as b,v as V,cK as C,cL as x,cM as H,cN as L,cO as K,bg as J,cP as U,cQ as W}from"./sim-foundation-B1w4gPmX.js";import"./game-data-Bnc17ToB.js";import"./sim-core-BASFwZR_.js";import"./sim-data-d9EqnRoF.js";import"./sim-world-Di6tw7qb.js";import"./engine-OEBJLGp1.js";function l(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const z=new Set(["","🧙","🧙‍♂️","🧙‍♀️","🌐"]);function k(s){if(s.portraitSprite)return`<img class="hs-lb-av" src="/game/trang-trai-hang-soc/sprites/${l(s.portraitSprite)}.webp" alt="">`;const a=R(z.has(s.avatarEmoji)?"":s.avatarEmoji,s.name);return F(s.avatarUrl,a,"hs-lb-av")}const P=s=>`<span class="hs-lb-house">${l(s.house)}</span>`,M=s=>`<span class="hs-lb-line"><span class="hs-lb-name hs-raw">${l(s.isPlayer?s.name.replace(/\s*\(Bạn\)$/,""):s.name)}</span>${s.isPlayer?'<span class="hs-lb-tag">Bạn</span>':s.isFriend?'<span class="hs-lb-tag">Bạn bè</span>':""}</span>`,T=s=>!s.isPlayer&&s.neighborId?`<button type="button" class="hs-lb-hit" data-lb-visit="${l(s.neighborId)}" aria-label="Thăm vườn ${l(s.name)}"></button>`:"";function _(s,a=!1,e=!1){const t=E(),n=Math.max(0,Math.floor(s.cupContributionPoints||0));if(n>0)return a?`<span class="hs-lb-house-pts">+${n} đ Nhà</span>`:`<span class="hs-lb-house-pts">· +${n} đ Nhà</span>`;const i=Math.max(0,Math.floor(s.primaryValue));return s.isPlayer?a?`<span class="hs-lb-house-need is-pod">${i}/${t} ${e?"mốc":"màn"}</span>`:`<span class="hs-lb-house-need">· ${i}/${t} Cúp Nhà</span>`:""}function G(s,a,e=!1,t=!1){const n=a===1?`<img class="hs-lb-crest" src="/game/trang-trai-hang-soc/sprites/crest-${l(s.house.toLowerCase())}.webp" alt="${l(s.house)}">`:"",i=e?`<span class="hs-lb-pts">${l(s.primaryDisplayVi)}</span><span class="hs-lb-pod-lv">${l(s.house)}</span>`:`<span class="hs-lb-pts">${l(s.ratingDisplayVi)}</span><span class="hs-lb-pod-lv">${l(s.primaryDisplayVi)}</span>${_(s,!0,t)}`;return`
    <li class="hs-lb-pod place-${a}${s.isPlayer?" is-me":""}" data-house="${l(s.house)}">
      <span class="hs-lb-pod-av">${k(s)}${n}</span>
      ${M(s)}
      <span class="hs-lb-block"><span class="hs-lb-place" role="img" aria-label="Hạng ${a}">${a}</span>${i}</span>
      ${T(s)}
    </li>`}function y(s,a=!1,e=!1){if(a)return`
    <li class="hs-lb-row${s.isPlayer?" is-me":""}" data-house="${l(s.house)}">
      <span class="hs-lb-rank">${s.rank.toLocaleString("vi-VN")}</span>
      ${k(s)}
      <span class="hs-lb-who">${M(s)}<span class="hs-lb-sub">${P(s)}<span class="hs-lb-lv">· Tổng tích luỹ</span></span></span>
      <span class="hs-lb-pts">${l(s.primaryDisplayVi)}</span>
      ${T(s)}
    </li>`;const t=s.isPlayer&&s.primaryValue>=E()?`<span class="hs-lb-lv">· ${l(s.league.labelVi)}</span>`:"";return`
    <li class="hs-lb-row${s.isPlayer?" is-me":""}" data-house="${l(s.house)}">
      <span class="hs-lb-rank">${s.rank.toLocaleString("vi-VN")}</span>
      ${k(s)}
      <span class="hs-lb-who">${M(s)}<span class="hs-lb-sub">${P(s)}<span class="hs-lb-lv">· ${l(s.primaryDisplayVi)}</span>${_(s,!1,e)}${t}</span></span>
      <span class="hs-lb-pts">${l(s.ratingDisplayVi)}</span>
      ${T(s)}
    </li>`}class ns{constructor(a,e){m(this,"activeGameId","match3");m(this,"activeScope","valley");m(this,"onJumpToGame");m(this,"onVisitNeighbor");m(this,"onOpenNeighborBook");m(this,"onEnsureMounted");m(this,"root");m(this,"sim");this.root=a,this.sim=e}configure(a,e){a?this.activeGameId=B(a)?a:$.includes(this.activeGameId)?this.activeGameId:X(a):$.includes(this.activeGameId)||(this.activeGameId="match3"),e==="valley"||e==="personal"?this.activeScope=e:(e==="overall"||e==="friends")&&(this.activeScope="overall"),b(this.activeGameId)&&this.activeScope!=="personal"&&(this.activeScope="overall")}syncCloud(){const a=this.root.querySelector("#albumDialog");V(this.sim.state,this.activeGameId).catch(()=>{}).then(()=>Promise.all([D().catch(()=>null),C(this.activeGameId).catch(()=>[]),...x.map(e=>H(e))])).then(()=>{a?.open&&this.root.querySelector("#leaderboardTabMount")&&this.render()})}open(a,e){this.configure(a,e);const t=this.root.querySelector("#albumDialog");if(!this.root.querySelector("#leaderboardTabMount")&&(this.onEnsureMounted?.(),!this.root.querySelector("#leaderboardTabMount"))){const n=this.root.querySelector("#albumDialogContent");if(n){const i=document.createElement("div");i.id="leaderboardTabMount",n.appendChild(i)}}this.render(),t&&!t.open&&t.showModal(),this.syncCloud()}close(){const a=this.root.querySelector("#albumDialog");a?.open&&a.close()}render(a){const e=a??this.root.querySelector("#leaderboardTabMount");if(!e)return;const t=$.map(d=>{const g=L[d],w=d===this.activeGameId;return`<button type="button" role="tab" aria-selected="${w}" data-lb-game="${d}" class="lb-game-tab ${w?"active":""}" title="${l(g.titleVi)}"><span class="lb-tab-copy"><strong>${l(g.tabVi)}</strong></span></button>`}).join(""),n=b(this.activeGameId),i=n?this.activeScope==="personal"?"personal":"overall":this.activeScope==="friends"?"overall":this.activeScope,o=(d,g)=>`<button type="button" role="tab" aria-selected="${i===d}" data-lb-scope="${d}" class="lb-scope-pill ${i===d?"active":""}">${g}</button>`,r=L[this.activeGameId],h=this.activeGameId==="farm",u=K(void 0,this.activeGameId),c=O(),f=n?`<div class="hs-lb-week-bar is-overall">
          <span class="hs-lb-week-key">BXH Cá Nhân Tổng</span>
          <span class="hs-lb-week-sched">Tổng màn đã chơi · Không tính Cúp Nhà</span>
        </div>`:i==="overall"?`<div class="hs-lb-week-bar is-overall">
            <span class="hs-lb-week-key">Xếp Hạng Tổng · Top 3</span>
            <span class="hs-lb-week-sched">${h?"Tổng mốc vụ mùa · Mọi thời đại":"Tổng màn đã chơi · Mọi thời đại"}</span>
          </div>`:`<div class="hs-lb-week-bar">
            <span class="hs-lb-week-key">BXH Tuần ${l(u)}</span>
            <span class="hs-lb-week-sched">${l(c)}</span>
          </div>`,v=n?`${o("overall","Xếp Hạng Tổng")}${o("personal","Kỷ Lục")}`:`${o("valley","Thung Lũng")}${o("overall","Xếp Hạng Tổng")}${o("personal","Kỷ Lục")}`,p=h?"Về vườn":"Chơi",A=`
      <div class="hs-lb-bar">
        <div class="lb-scope-pills" role="tablist" aria-label="Phạm vi bảng xếp hạng">${v}</div>
        <button id="btnLbPlayActiveGame" type="button" class="brass-btn gold-cta hs-lb-play" aria-label="${l(p)} ${l(r.shortVi)}">${p}</button>
      </div>
      ${f}`,I=h&&i!=="personal"?this.renderFarmScoreCardHtml():"";e.innerHTML=`
      <div class="lb-shell">
        <div class="lb-game-tabs" role="tablist" aria-label="Chọn bảng xếp hạng từng môn">${t}</div>
        ${A}
        ${I}
        ${i==="personal"?this.renderRecordsHtml():this.renderStandingHtml(i)}
      </div>
    `,j(e);const S=e.querySelector(".lb-game-tab.active");S&&typeof S.scrollIntoView=="function"&&S.scrollIntoView({block:"nearest",inline:"nearest"}),this.bindEvents(e)}renderFarmScoreCardHtml(){const a=J(this.sim.state),e=a.qualifiedForHouseCup?"is-ok":"",t=a.qualifiedForHouseCup?`✓ Đủ mốc Cúp Nhà (${a.weeklyMilestonesCleared} mốc tuần · ${a.weeklyWeightedScore.toLocaleString("vi-VN")} đ)`:`Mốc tuần: ${a.weeklyMilestonesCleared}/${a.minMilestonesForHouseCup} để ghi điểm Cúp Nhà`,n=U.map(r=>`<span class="hs-lb-farm-band">${l(r.labelVi)}: ${r.xpRequired} XP → +${r.cupPointsPerMilestone} đ</span>`).join(""),i=["harvest_crop","grow_garden_trophy","workshop_batch","owl_order","cargo_crate","county_fair_basket","derby_task","pasture_harvest","fishing_catch","sea_harvest","mine_ore","tool_forge","shipping_bin","goddess_and_seed_maker","harvest_contest","visitor_sale"].map(r=>{const h=W[r];return`<li class="hs-lb-farm-rule"><span>${h.emoji} ${l(h.labelVi)}</span><strong>${l(h.rangeNoteVi)}</strong></li>`}).join(""),o=a.recentLog.length>0?`<div class="hs-lb-farm-recent">Gần đây: ${a.recentLog.slice(0,3).map(r=>`${l(r.labelVi)} (+${r.points} XP)`).join(" · ")}</div>`:"";return`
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
        ${o}
        <details class="hs-lb-farm-details">
          <summary>📖 Cách tính điểm Nông Trại (Mốc Vụ Mùa)</summary>
          <div class="hs-lb-farm-bands">${n}</div>
          <ul class="hs-lb-farm-rules">${i}</ul>
        </details>
      </section>
    `}renderStandingHtml(a){const e=b(this.activeGameId),t=e?"overall":a,n=this.sim.getMinigameLeaderboard(this.activeGameId,t,"all"),i=this.activeGameId==="farm";if(t==="overall"){const c=e?n.entries:n.entries.slice(0,3);if(!c.length)return`<p class="hs-lb-note">${i?"Chưa có chủ vườn nào vượt mốc vụ mùa.":"Chưa có học viên hoàn thành màn nào."}</p>`;if(c.length<3)return`<ol class="hs-lb-list">${c.map(p=>y(p,!0,i)).join("")}</ol>`;const f=[1,2,3].map(p=>G(c[p-1],p,!0,i)).join(""),v=e?c.slice(3).map(p=>y(p,!0,i)).join(""):"";return`<ol class="hs-lb-podium" aria-label="Top 3 xếp hạng tổng">${f}</ol>${v?`<ol class="hs-lb-list" start="4">${v}</ol>`:""}`}const{entries:o}=n,r=n.isLegacyCloudFallback?`<p class="hs-lb-note">Đang chờ máy chủ HPVN đồng bộ BXH Tuần ${l(n.weekKey)} cho các thành viên khác.</p>`:"";if(!o.length)return r||'<p class="hs-lb-note">Chưa có học viên ghi điểm tuần này.</p>';if(o.length<3)return`<ol class="hs-lb-list">${o.map(c=>y(c,!1,i)).join("")}</ol>${r}`;const h=[1,2,3].map(c=>G(o[c-1],c,!1,i)).join(""),u=o.slice(3).map(c=>y(c,!1,i)).join("");return`<ol class="hs-lb-podium" aria-label="Top 3 tuần ${l(n.weekKey)}">${h}</ol>${u?`<ol class="hs-lb-list" start="4">${u}</ol>`:""}${r}`}renderRecordsHtml(){return`<ol class="hs-lb-list is-records">${this.sim.getAllPersonalLeaderboardSummaries().map(e=>{const t=b(e.gameId),n=!t&&e.cupContributionPoints>0?`<span class="hs-lb-house-pts">· +${e.cupContributionPoints} đ Nhà</span>`:"",i=e.allTimeStageDisplayVi.replace(/\/[\d.,]+$/,""),o=t?`<span class="hs-lb-lv">BXH Tổng #${e.valleyRank}/${e.valleyTotal}</span><span>· Không tính Cúp Nhà</span>`:`<span class="hs-lb-lv">${l(e.primaryDisplayVi)}</span><span>· Hạng ${e.valleyRank}/${e.valleyTotal}</span>${n}<span class="hs-lb-lv">· Đỉnh ${l(i)}</span>`,r=t?e.primaryDisplayVi:e.ratingDisplayVi;return`
      <li class="hs-lb-row is-game">
        <img class="hs-lb-av" src="${e.meta.spriteIcon}" alt="">
        <span class="hs-lb-who"><span class="hs-lb-line"><span class="hs-lb-name">${l(e.meta.tabVi)}</span></span><span class="hs-lb-sub">${o}</span></span>
        <span class="hs-lb-pts">${l(r)}</span>
        <button type="button" class="hs-lb-hit" data-lb-jump-play="${e.gameId}" aria-label="Chơi ${l(e.meta.shortVi)}"></button>
      </li>`}).join("")}</ol>`}bindEvents(a){a.querySelectorAll("[data-lb-game]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.lbGame;if(!t||!$.includes(t))return;this.sim.audio.playClick();const n=b(this.activeGameId),i=b(t);this.activeGameId=t,i?this.activeScope="overall":(this.activeScope==="personal"||n&&this.activeScope==="overall")&&(this.activeScope="valley"),this.render(),V(this.sim.state).catch(()=>{}).then(()=>Promise.all([i?Promise.resolve([]):H(t),C(t)])).then(([o,r])=>{this.root.querySelector("#albumDialog")?.open&&(o.length>0||r.length>0)&&this.activeGameId===t&&this.render()})})}),a.querySelectorAll("[data-lb-scope]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.lbScope;if(t&&(this.sim.audio.playClick(),this.activeScope=t==="friends"?"overall":t,this.render(),this.activeScope==="overall")){const n=this.activeGameId;C(n).then(i=>{this.root.querySelector("#albumDialog")?.open&&i.length>0&&this.activeGameId===n&&this.activeScope==="overall"&&this.render()})}})}),a.querySelector("#btnLbPlayActiveGame")?.addEventListener("click",()=>{this.sim.audio.playClick();const e=this.activeGameId;this.close(),this.onJumpToGame?.(e)}),a.querySelectorAll("[data-lb-jump-play]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.lbJumpPlay;t&&(this.sim.audio.playClick(),this.close(),this.onJumpToGame?.(t))})}),a.querySelectorAll("[data-lb-visit]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.lbVisit;t&&(this.sim.audio.playClick(),this.close(),this.onVisitNeighbor?.(t))})})}}export{ns as LeaderboardModalController};
