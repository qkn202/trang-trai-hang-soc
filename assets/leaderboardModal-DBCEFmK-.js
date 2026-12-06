var A=Object.defineProperty;var I=(a,s,e)=>s in a?A(a,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[s]=e;var p=(a,s,e)=>I(a,typeof s!="symbol"?s+"":s,e);import{cV as X,cW as f,cX as q,cY as v,cZ as w,bc as O,c_ as T,c$ as R,d0 as H,d1 as P,d2 as x,d3 as B,d4 as F,d5 as j,d6 as K,d7 as W,bm as G,ba as J}from"./sim-core-DW7cTtCQ.js";import{aq as U,ar as z}from"./ui-hud-x7OQSlVk.js";import"./game-data-CfS7iwrN.js";import"./vendor-CRKmi7r_.js";import"./engine-core-ZkwdPRLt.js";import"./engine-uj4PCGIr.js";function t(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Y=new Set(["","🧙","🧙‍♂️","🧙‍♀️","🌐"]);function k(a){if(a.portraitSprite)return`<img class="hs-lb-av" src="/game/trang-trai-hang-soc/sprites/${t(a.portraitSprite)}.webp" alt="">`;const s=J(Y.has(a.avatarEmoji)?"":a.avatarEmoji,a.name);return z(a.avatarUrl,s,"hs-lb-av")}const N=a=>`<span class="hs-lb-house">${t(a.house)}</span>`,V=a=>`<span class="hs-lb-line"><span class="hs-lb-name hs-raw">${t(a.isPlayer?a.name.replace(/\s*\(Bạn\)$/,""):a.name)}</span>${a.isPlayer?'<span class="hs-lb-tag">Bạn</span>':a.isFriend?'<span class="hs-lb-tag">Bạn bè</span>':""}</span>`,M=a=>!a.isPlayer&&a.neighborId?`<button type="button" class="hs-lb-hit" data-lb-visit="${t(a.neighborId)}" aria-label="Thăm vườn ${t(a.name)}"></button>`:"";function D(a,s=!1,e=!1){const l=G(),n=Math.max(0,Math.floor(a.cupContributionPoints||0));if(n>0)return s?`<span class="hs-lb-house-pts">+${n} đ Nhà</span>`:`<span class="hs-lb-house-pts">· +${n} đ Nhà</span>`;const i=Math.max(0,Math.floor(a.primaryValue));return a.isPlayer?s?`<span class="hs-lb-house-need is-pod">${i}/${l} ${e?"mốc":"màn"}</span>`:`<span class="hs-lb-house-need">· ${i}/${l} Cúp Nhà</span>`:""}function _(a,s,e=!1,l=!1){const n=s===1?`<img class="hs-lb-crest" src="/game/trang-trai-hang-soc/sprites/crest-${t(a.house.toLowerCase())}.webp" alt="${t(a.house)}">`:"",i=e?`<span class="hs-lb-pts">${t(a.primaryDisplayVi)}</span><span class="hs-lb-pod-lv">${t(a.house)}</span>`:`<span class="hs-lb-pts">${t(a.ratingDisplayVi)}</span><span class="hs-lb-pod-lv">${t(a.primaryDisplayVi)}</span>${D(a,!0,l)}`;return`
    <li class="hs-lb-pod place-${s}${a.isPlayer?" is-me":""}" data-house="${t(a.house)}">
      <span class="hs-lb-pod-av">${k(a)}${n}</span>
      ${V(a)}
      <span class="hs-lb-block"><span class="hs-lb-place" role="img" aria-label="Hạng ${s}">${s}</span>${i}</span>
      ${M(a)}
    </li>`}function S(a,s=!1,e=!1){if(s)return`
    <li class="hs-lb-row${a.isPlayer?" is-me":""}" data-house="${t(a.house)}">
      <span class="hs-lb-rank">${a.rank.toLocaleString("vi-VN")}</span>
      ${k(a)}
      <span class="hs-lb-who">${V(a)}<span class="hs-lb-sub">${N(a)}<span class="hs-lb-lv">· Tổng tích luỹ</span></span></span>
      <span class="hs-lb-pts">${t(a.primaryDisplayVi)}</span>
      ${M(a)}
    </li>`;const l=a.isPlayer&&a.primaryValue>=G()?`<span class="hs-lb-lv">· ${t(a.league.labelVi)}</span>`:"";return`
    <li class="hs-lb-row${a.isPlayer?" is-me":""}" data-house="${t(a.house)}">
      <span class="hs-lb-rank">${a.rank.toLocaleString("vi-VN")}</span>
      ${k(a)}
      <span class="hs-lb-who">${V(a)}<span class="hs-lb-sub">${N(a)}<span class="hs-lb-lv">· ${t(a.primaryDisplayVi)}</span>${D(a,!1,e)}${l}</span></span>
      <span class="hs-lb-pts">${t(a.ratingDisplayVi)}</span>
      ${M(a)}
    </li>`}class is{constructor(s,e){p(this,"activeGameId","match3");p(this,"activeScope","valley");p(this,"onJumpToGame");p(this,"onVisitNeighbor");p(this,"onOpenNeighborBook");p(this,"onEnsureMounted");p(this,"root");p(this,"sim");this.root=s,this.sim=e}configure(s,e){s?this.activeGameId=X(s)?s:f.includes(this.activeGameId)?this.activeGameId:q(s):f.includes(this.activeGameId)||(this.activeGameId="match3"),e==="valley"||e==="personal"?this.activeScope=e:(e==="overall"||e==="friends")&&(this.activeScope="overall"),v(this.activeGameId)&&this.activeScope!=="personal"&&(this.activeScope="overall")}syncCloud(){const s=this.root.querySelector("#albumDialog");w(this.sim.state,this.activeGameId).catch(()=>{}).then(()=>Promise.all([O().catch(()=>null),T(this.activeGameId).catch(()=>[]),...R.map(e=>H(e))])).then(()=>{s?.open&&this.root.querySelector("#leaderboardTabMount")&&this.render()})}open(s,e){this.configure(s,e);const l=this.root.querySelector("#albumDialog");if(!this.root.querySelector("#leaderboardTabMount")&&(this.onEnsureMounted?.(),!this.root.querySelector("#leaderboardTabMount"))){const n=this.root.querySelector("#albumDialogContent");if(n){const i=document.createElement("div");i.id="leaderboardTabMount",n.appendChild(i)}}this.render(),l&&!l.open&&l.showModal(),this.syncCloud()}close(){const s=this.root.querySelector("#albumDialog");s?.open&&s.close()}render(s){const e=s??this.root.querySelector("#leaderboardTabMount");if(!e)return;const l=f.map(d=>{const y=P[d],L=d===this.activeGameId;return`<button type="button" role="tab" aria-selected="${L}" data-lb-game="${d}" class="lb-game-tab ${L?"active":""}" title="${t(y.titleVi)}"><span class="lb-tab-copy"><strong>${t(y.tabVi)}</strong></span></button>`}).join(""),n=v(this.activeGameId),i=n?this.activeScope==="personal"?"personal":"overall":this.activeScope==="friends"?"overall":this.activeScope,r=(d,y)=>`<button type="button" role="tab" aria-selected="${i===d}" data-lb-scope="${d}" class="lb-scope-pill ${i===d?"active":""}">${y}</button>`,h=P[this.activeGameId],m=this.activeGameId==="farm",b=x(void 0,this.activeGameId),c=B(),g=n?`<div class="hs-lb-week-bar is-overall">
          <span class="hs-lb-week-key">BXH Cá Nhân Tổng</span>
          <span class="hs-lb-week-sched">Tổng màn đã chơi · Không tính Cúp Nhà</span>
        </div>`:i==="overall"?`<div class="hs-lb-week-bar is-overall">
            <span class="hs-lb-week-key">Xếp Hạng Tổng · Top 3</span>
            <span class="hs-lb-week-sched">${m?"Tổng mốc vụ mùa · Mọi thời đại":"Tổng màn đã chơi · Mọi thời đại"}</span>
          </div>`:`<div class="hs-lb-week-bar">
            <span class="hs-lb-week-key">BXH Tuần ${t(b)}</span>
            <span class="hs-lb-week-sched">${t(c)}</span>
          </div>`,u=n?`${r("overall","Xếp Hạng Tổng")}${r("personal","Kỷ Lục")}`:`${r("valley","Thung Lũng")}${r("overall","Xếp Hạng Tổng")}${r("personal","Kỷ Lục")}`,o=m?"Về vườn":"Chơi",$=`
      <div class="hs-lb-bar">
        <div class="lb-scope-pills" role="tablist" aria-label="Phạm vi bảng xếp hạng">${u}</div>
        <button id="btnLbPlayActiveGame" type="button" class="brass-btn gold-cta hs-lb-play" aria-label="${t(o)} ${t(h.shortVi)}">${o}</button>
      </div>
      ${g}`,E=m&&i!=="personal"?this.renderFarmScoreCardHtml():"";e.innerHTML=`
      <div class="lb-shell">
        <div class="lb-game-tabs" role="tablist" aria-label="Chọn bảng xếp hạng từng môn">${l}</div>
        ${$}
        ${E}
        ${i==="personal"?this.renderRecordsHtml():this.renderStandingHtml(i)}
      </div>
    `,U(e);const C=e.querySelector(".lb-game-tab.active");C&&typeof C.scrollIntoView=="function"&&C.scrollIntoView({block:"nearest",inline:"nearest"}),this.bindEvents(e)}renderFarmScoreCardHtml(){const s=F(this.sim.state),e=this.sim.getWeeklyDerbySummary(),l=s.qualifiedForHouseCup?"is-ok":"",n=s.qualifiedForHouseCup?`✓ Đủ mốc Cúp Nhà (${s.weeklyMilestonesCleared} mốc tuần · ${s.weeklyWeightedScore.toLocaleString("vi-VN")} đ)`:`Mốc tuần: ${s.weeklyMilestonesCleared}/${s.minMilestonesForHouseCup} để ghi điểm Cúp Nhà`,i=j.map(o=>`<span class="hs-lb-farm-band">${t(o.labelVi)}: ${o.xpRequired} XP → +${o.cupPointsPerMilestone} đ</span>`).join(""),r=["derby_task","cargo_depart","owl_order","county_fair_basket","cargo_crate","workshop_batch","multitask_claim","neighbor_help","grow_garden_trophy","pasture_harvest","fishing_catch","sea_harvest","mine_ore","tool_forge","shipping_bin","goddess_and_seed_maker","harvest_contest","visitor_sale"].map(o=>{const $=K[o];return`<li class="hs-lb-farm-rule"><span>${$.emoji} ${t($.labelVi)}</span><strong>${t($.rangeNoteVi)}</strong></li>`}).join(""),h=s.recentLog.length>0?`<div class="hs-lb-farm-recent">Gần đây: ${s.recentLog.slice(0,3).map(o=>`${t(o.labelVi)} (+${o.points} XP)`).join(" · ")}</div>`:"",m=Math.max(1,Math.floor(this.sim.state.level??1)),b=Math.max(0,Math.floor(this.sim.state.farmBarn?.ordersDelivered??0)),c=Math.max(0,Math.floor(this.sim.state.stats?.cargoTrainsSent??0)),g=s.earlyBoatDepartures>0?` (${s.earlyBoatDepartures} sớm)`:"",u=s.dailyCommerceXp>=s.dailyCommerceCap?"is-capped":"";return`
      <section class="hs-lb-farm-card" aria-label="Tiến độ Mốc Vụ Mùa Nông Trại">
        <div class="hs-lb-farm-top">
          <div class="hs-lb-farm-title-wrap">
            <strong class="hs-lb-farm-title">🌾 Mốc Vụ Mùa #${s.currentMilestone}</strong>
            <span class="hs-lb-farm-reward hs-glance-chip is-gold" title="Thưởng vượt Mốc Vụ Mùa hiện tại (+1 Sao Phép Thuật mỗi mốc)">🏆 +${s.nextMilestoneCupPoints} đ · 🪙 +25 · 🌟 +1</span>
          </div>
          <span class="hs-lb-farm-xp">⭐ ${s.milestoneXp.toLocaleString("vi-VN")}/${s.milestoneXpRequired.toLocaleString("vi-VN")} XP</span>
        </div>
        <div class="hs-lb-farm-bar" role="progressbar" aria-label="Tiến độ Mốc Vụ Mùa hiện tại" aria-valuemin="0" aria-valuemax="${s.milestoneXpRequired}" aria-valuenow="${s.milestoneXp}">
          <div class="hs-lb-farm-fill" style="width:${s.milestoneProgressPct}%"></div>
        </div>
        <div class="hs-lb-farm-pillars" aria-label="Hai trụ cột tính điểm tuần Nông Trại">
          <div class="hs-lb-farm-pillar is-derby">
            <div class="hs-lb-farm-pillar-head">
              <strong>🏆 Trụ cột 1 · Derby Tuần</strong>
              <span class="hs-lb-farm-pillar-val">${e.tasksCompleted}/${e.maxTasks} suất</span>
            </div>
            <div class="hs-lb-farm-pillar-sub">Tuần này: <strong>+${s.weeklyDerbyXp.toLocaleString("vi-VN")} XP</strong> · Không bị trần ngày</div>
          </div>
          <div class="hs-lb-farm-pillar is-commerce ${u}">
            <div class="hs-lb-farm-pillar-head">
              <strong>📦 Trụ cột 2 · Thương Vụ Ngày</strong>
              <span class="hs-lb-farm-pillar-val">${s.dailyCommerceXp.toLocaleString("vi-VN")}/${s.dailyCommerceCap.toLocaleString("vi-VN")} XP</span>
            </div>
            <div class="hs-lb-farm-mini-bar" role="progressbar" aria-label="Quỹ Thương Vụ hôm nay" aria-valuemin="0" aria-valuemax="${s.dailyCommerceCap}" aria-valuenow="${s.dailyCommerceXp}">
              <div class="hs-lb-farm-mini-fill" style="width:${s.dailyCommercePct}%"></div>
            </div>
            <div class="hs-lb-farm-pillar-sub">Tuần này: <strong>+${s.weeklyCommerceXp.toLocaleString("vi-VN")} XP</strong> · Đơn Cú · Tàu sớm · Xưởng</div>
          </div>
        </div>
        <div class="hs-lb-farm-meta hs-glance-strip">
          <span class="hs-lb-farm-qual hs-glance-chip ${l}" title="${t(n)}">${s.qualifiedForHouseCup?`✓ Cúp Nhà · ${s.weeklyMilestonesCleared} mốc`:`🎯 Tuần ${s.weeklyMilestonesCleared}/${s.minMilestonesForHouseCup} mốc`}</span>
          <span class="hs-glance-chip is-gold" title="Điểm quy đổi Cúp Nhà tuần này">🏆 ${s.weeklyWeightedScore.toLocaleString("vi-VN")} đ</span>
          <span class="hs-lb-farm-total hs-glance-chip" title="Tổng Mốc Vụ Mùa đã vượt mọi thời đại">🌾 Tổng ${s.clearedMilestones.toLocaleString("vi-VN")}</span>
        </div>
        <div class="hs-lb-farm-reputation" aria-label="Danh vọng Nông Trại tích luỹ">
          <span class="hs-lb-rep-lbl">🏅 Danh vọng:</span>
          <span class="hs-lb-rep-chip">⭐ Cấp ${m.toLocaleString("vi-VN")}</span>
          <span class="hs-lb-rep-chip">🦉 ${b.toLocaleString("vi-VN")} Đơn Cú</span>
          <span class="hs-lb-rep-chip">🚂 ${c.toLocaleString("vi-VN")} Tàu${t(g)}</span>
          <span class="hs-lb-rep-chip">🤝 ${s.totalNeighborHelps.toLocaleString("vi-VN")} Giúp bạn</span>
        </div>
        ${h}
        <details class="hs-lb-farm-details">
          <summary>📖 Luật xếp hạng Nông Trại (Derby + Thương Vụ · Chống spam lúa)</summary>
          <p class="hs-lb-farm-policy-note">
            <strong>Công bằng tân thủ &amp; vườn lớn:</strong> <strong>Trụ cột 1 (Derby)</strong> giới hạn cứng 7+1 suất/tuần, thưởng 75% điểm Derby (90–260 XP/nhiệm vụ) không bị trần ngày. <strong>Trụ cột 2 (Thương Vụ)</strong> tính Đơn Cú chuỗi, Xuất bến Tàu sớm, Hội Chợ, Xưởng &amp; Giúp bạn với trần <strong>${W} XP/ngày</strong>. Trồng/tưới lúa và cho ăn thô không cộng điểm BXH để chống spam lúa 45 giây.
          </p>
          <div class="hs-lb-farm-bands">${i}</div>
          <ul class="hs-lb-farm-rules">${r}</ul>
        </details>
      </section>
    `}renderStandingHtml(s){const e=v(this.activeGameId),l=e?"overall":s,n=this.sim.getMinigameLeaderboard(this.activeGameId,l,"all"),i=this.activeGameId==="farm";if(l==="overall"){const c=e?n.entries:n.entries.slice(0,3);if(!c.length)return`<p class="hs-lb-note">${i?"Chưa có chủ vườn nào vượt mốc vụ mùa.":"Chưa có học viên hoàn thành màn nào."}</p>`;if(c.length<3)return`<ol class="hs-lb-list">${c.map(o=>S(o,!0,i)).join("")}</ol>`;const g=[1,2,3].map(o=>_(c[o-1],o,!0,i)).join(""),u=e?c.slice(3).map(o=>S(o,!0,i)).join(""):"";return`<ol class="hs-lb-podium" aria-label="Top 3 xếp hạng tổng">${g}</ol>${u?`<ol class="hs-lb-list" start="4">${u}</ol>`:""}`}const{entries:r}=n,h=n.isLegacyCloudFallback?`<p class="hs-lb-note">Đang chờ máy chủ HPVN đồng bộ BXH Tuần ${t(n.weekKey)} cho các thành viên khác.</p>`:"";if(!r.length)return h||'<p class="hs-lb-note">Chưa có học viên ghi điểm tuần này.</p>';if(r.length<3)return`<ol class="hs-lb-list">${r.map(c=>S(c,!1,i)).join("")}</ol>${h}`;const m=[1,2,3].map(c=>_(r[c-1],c,!1,i)).join(""),b=r.slice(3).map(c=>S(c,!1,i)).join("");return`<ol class="hs-lb-podium" aria-label="Top 3 tuần ${t(n.weekKey)}">${m}</ol>${b?`<ol class="hs-lb-list" start="4">${b}</ol>`:""}${h}`}renderRecordsHtml(){return`<ol class="hs-lb-list is-records">${this.sim.getAllPersonalLeaderboardSummaries().map(e=>{const l=v(e.gameId),n=!l&&e.cupContributionPoints>0?`<span class="hs-lb-house-pts">· +${e.cupContributionPoints} đ Nhà</span>`:"",i=e.allTimeStageDisplayVi.replace(/\/[\d.,]+$/,""),r=l?`<span class="hs-lb-lv">BXH Tổng #${e.valleyRank}/${e.valleyTotal}</span><span>· Không tính Cúp Nhà</span>`:`<span class="hs-lb-lv">${t(e.primaryDisplayVi)}</span><span>· Hạng ${e.valleyRank}/${e.valleyTotal}</span>${n}<span class="hs-lb-lv">· Đỉnh ${t(i)}</span>`,h=l?e.primaryDisplayVi:e.ratingDisplayVi;return`
      <li class="hs-lb-row is-game">
        <img class="hs-lb-av" src="${e.meta.spriteIcon}" alt="">
        <span class="hs-lb-who"><span class="hs-lb-line"><span class="hs-lb-name">${t(e.meta.tabVi)}</span></span><span class="hs-lb-sub">${r}</span></span>
        <span class="hs-lb-pts">${t(h)}</span>
        <button type="button" class="hs-lb-hit" data-lb-jump-play="${e.gameId}" aria-label="Chơi ${t(e.meta.shortVi)}"></button>
      </li>`}).join("")}</ol>`}bindEvents(s){s.querySelectorAll("[data-lb-game]").forEach(e=>{e.addEventListener("click",()=>{const l=e.dataset.lbGame;if(!l||!f.includes(l))return;this.sim.audio.playClick();const n=v(this.activeGameId),i=v(l);this.activeGameId=l,i?this.activeScope="overall":(this.activeScope==="personal"||n&&this.activeScope==="overall")&&(this.activeScope="valley"),this.render(),w(this.sim.state).catch(()=>{}).then(()=>Promise.all([i?Promise.resolve([]):H(l),T(l)])).then(([r,h])=>{this.root.querySelector("#albumDialog")?.open&&(r.length>0||h.length>0)&&this.activeGameId===l&&this.render()})})}),s.querySelectorAll("[data-lb-scope]").forEach(e=>{e.addEventListener("click",()=>{const l=e.dataset.lbScope;if(l&&(this.sim.audio.playClick(),this.activeScope=l==="friends"?"overall":l,this.render(),this.activeScope==="overall")){const n=this.activeGameId;T(n).then(i=>{this.root.querySelector("#albumDialog")?.open&&i.length>0&&this.activeGameId===n&&this.activeScope==="overall"&&this.render()})}})}),s.querySelector("#btnLbPlayActiveGame")?.addEventListener("click",()=>{this.sim.audio.playClick();const e=this.activeGameId;this.close(),this.onJumpToGame?.(e)}),s.querySelectorAll("[data-lb-jump-play]").forEach(e=>{e.addEventListener("click",()=>{const l=e.dataset.lbJumpPlay;l&&(this.sim.audio.playClick(),this.close(),this.onJumpToGame?.(l))})}),s.querySelectorAll("[data-lb-visit]").forEach(e=>{e.addEventListener("click",()=>{const l=e.dataset.lbVisit;l&&(this.sim.audio.playClick(),this.close(),this.onVisitNeighbor?.(l))})})}}export{is as LeaderboardModalController};
