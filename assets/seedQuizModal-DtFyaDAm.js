var ge=Object.defineProperty;var me=(L,e,t)=>e in L?ge(L,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):L[e]=t;var m=(L,e,t)=>me(L,typeof e!="symbol"?e+"":e,t);import{F as C,aT as W,aU as Se,n as V,h as M,aQ as fe,Q as H,aS as be}from"./game-data-DqF11jq7.js";import{cA as j,cB as I,cC as Z,cD as w,cE as qe,cF as G,b2 as ve,cG as X,cH as B}from"./sim-foundation-B9qdCC9e.js";import{s as $,M as Y}from"./minigameViewControls-BejD1Luw.js";import{p as ke}from"./hpvn-platform-fFPtn9QD.js";import"./sim-core-WdohNC2K.js";import"./sim-data-nqZZb3yU.js";import"./sim-world-DsWIxpot.js";function d(L){return String(L??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const F=["en","ko","zh","es","ja"],D=["all","listening_comprehension","grammar_cloze","dialogue_reply","sentence_builder","match_pairs","vocab_context"],J=["all","daily","travel","study_tech","health_hobby","magic","farm"];class Pe{constructor(e,t,a,l,r){m(this,"root");m(this,"sim");m(this,"onRefreshHud");m(this,"onToast");m(this,"onEquipAndSow");m(this,"targetCropId","ottery_wheat");m(this,"pendingPlotUid",null);m(this,"openedFromSowIntent",!1);m(this,"seedsAcquiredInSession",!1);m(this,"challenge",null);m(this,"capNoticeShown",!1);m(this,"answeredOutcome",null);m(this,"selectedChoiceIdx",null);m(this,"placedTokenIndices",[]);m(this,"selectedLeftPairId",null);m(this,"matchedPairIds",new Set);m(this,"flashWrongPairKey",null);m(this,"pairMistakes",0);m(this,"listeningHintRevealed",!1);m(this,"activeSubView","practice");m(this,"codexQuery","");m(this,"codexBoxFilter","all");m(this,"sessionShownQids",new Set);m(this,"skipFormatOffset",0);m(this,"starterChallengePendingPack",!1);m(this,"dialogCloseBound",!1);m(this,"onOpenLeaderboard");if(this.root=e,this.sim=t,this.onRefreshHud=a,this.onToast=l,this.onEquipAndSow=r,typeof window<"u"){const h=()=>{if(!this.isOpen())return;const n=this.getDialog(),o=typeof n?.querySelector=="function"?n.querySelector(".sq-modal-inner"):null;$.applyDialogOrientation(n,o,!0),this.syncSeedQuizViewportTransform()};window.addEventListener("resize",h),window.visualViewport?.addEventListener("resize",h),window.addEventListener("keydown",n=>{if(!this.isOpen())return;const o=n.target?.tagName;o==="INPUT"||o==="TEXTAREA"||o==="SELECT"||n.ctrlKey||n.metaKey||n.altKey||(n.key==="+"||n.key==="="?(n.preventDefault(),$.stepZoom("seedquiz",Y),this.syncSeedQuizViewportTransform()):n.key==="-"||n.key==="_"?(n.preventDefault(),$.stepZoom("seedquiz",-Y),this.syncSeedQuizViewportTransform()):(n.key==="0"||n.key===")"||n.code==="Digit0")&&n.shiftKey&&(n.preventDefault(),$.resetView("seedquiz"),this.syncSeedQuizViewportTransform()))})}}getDialog(){return this.root.querySelector("#seedQuizDialog")}isOpen(){return!!this.getDialog()?.open}syncSeedQuizViewportTransform(){const e=this.root.querySelector("#seedQuizDialogContent");if(!e)return;const t=e.querySelector("#sqScrollViewport"),a=e.querySelector("#sqZoomSizer"),l=e.querySelector("#sqZoomStage");$.applyDomScrollStageTransform(t,a,l),$.syncToolbarDOM(e,"seedquiz")}open(e,t,a,l,r,h){(h==="practice"||h==="codex")&&(this.activeSubView=h),this.openedFromSowIntent=!!e,this.seedsAcquiredInSession=!1;const n=Object.values(C).filter(q=>this.sim.state.sandboxMode||this.sim.state.level>=q.unlockLevel);if(e&&C[e]){const q=C[e];this.sim.state.sandboxMode||this.sim.state.level>=q.unlockLevel?this.targetCropId=e:n.length>0&&(this.targetCropId=n[0].id)}else!C[this.targetCropId]&&n.length>0&&(this.targetCropId=n[0].id);this.pendingPlotUid=t??null,this.pendingPlotUid||this.sim.setLastPlayedMinigame("seedquiz");const o=this.sim.ensureLanguageQuiz();let g=!this.challenge||this.answeredOutcome!==null;a&&F.includes(a)&&o.activeLang!==a&&(o.activeLang=a,g=!0),l&&(l==="beginner"||l==="intermediate"||l==="advanced")&&(j(o,o.activeLang,l),g=!0),r&&D.includes(r)&&(o.preferredFormat=r,g=!0),g||this.challenge?.lang!==o.activeLang?(this.challenge&&!this.answeredOutcome&&I(o,this.challenge),this.loadNextQuestion(!0)):(this.ensureActiveLangPackLoaded(o.activeLang,!1),this.render());const v=this.root.querySelector("#seedQuizDialog");v&&!v.open&&v.showModal(),this.onRefreshHud()}recordSessionShownQid(e){for(this.sessionShownQids.delete(e),this.sessionShownQids.add(e);this.sessionShownQids.size>350;){const t=this.sessionShownQids.values().next().value;if(t===void 0)break;this.sessionShownQids.delete(t)}}hasUserInteractedWithCurrentQuestion(){return this.answeredOutcome!==null||this.selectedChoiceIdx!==null||this.placedTokenIndices.length>0||this.matchedPairIds.size>0||this.selectedLeftPairId!==null}ensureActiveLangPackLoaded(e,t=!1){W(e)||Se(e).then(a=>{if(!this.isOpen())return;const l=this.sim.ensureLanguageQuiz();if(l.activeLang===e){if(a){if(this.starterChallengePendingPack&&!this.hasUserInteractedWithCurrentQuestion()){if(this.starterChallengePendingPack=!1,this.challenge=Z(l,this.sim.state.level,{excludeIds:this.sessionShownQids,formatOffset:this.skipFormatOffset}),this.recordSessionShownQid(this.challenge.qId),this.render(),t&&l.autoSpeak&&this.challenge&&this.activeSubView==="practice"){const r=this.challenge.ttsPromptText||this.challenge.fullSentence;r&&!w(r,this.challenge.lang,.94)&&this.challenge.format==="listening_comprehension"&&!this.listeningHintRevealed&&(this.listeningHintRevealed=!0,this.render())}return}this.starterChallengePendingPack=!1,this.challenge&&this.recordSessionShownQid(this.challenge.qId),this.answeredOutcome||this.render();return}if(this.starterChallengePendingPack=!1,this.challenge&&this.recordSessionShownQid(this.challenge.qId),t&&l.autoSpeak&&this.challenge&&!this.answeredOutcome&&this.activeSubView==="practice"){const r=this.challenge.ttsPromptText||this.challenge.fullSentence;r&&!w(r,this.challenge.lang,.94)&&this.challenge.format==="listening_comprehension"&&!this.listeningHintRevealed&&(this.listeningHintRevealed=!0,this.render())}}})}close(){const e=this.root.querySelector("#seedQuizDialog");e?.open&&e.close(),this.flushPendingSowOnDismiss()}resetInteractiveQuestionState(){this.answeredOutcome=null,this.selectedChoiceIdx=null,this.placedTokenIndices=[],this.selectedLeftPairId=null,this.matchedPairIds.clear(),this.flashWrongPairKey=null,this.pairMistakes=0,this.listeningHintRevealed=!1}loadNextQuestion(e=!0){this.resetInteractiveQuestionState();const t=this.sim.ensureLanguageQuiz(),a=W(t.activeLang);this.challenge=Z(t,this.sim.state.level,{excludeIds:this.sessionShownQids,formatOffset:this.skipFormatOffset}),a?(this.starterChallengePendingPack=!1,this.recordSessionShownQid(this.challenge.qId)):(this.starterChallengePendingPack=!0,this.ensureActiveLangPackLoaded(t.activeLang,e)),this.sim.saveToStorage(),this.render();const l=this.root.querySelector("#seedQuizDialog .sq-modal-inner");if(l&&(l.scrollTop=0),a&&e&&t.autoSpeak&&this.challenge){const r=this.challenge.ttsPromptText||this.challenge.fullSentence;r&&!w(r,this.challenge.lang,.94)&&this.challenge.format==="listening_comprehension"&&!this.listeningHintRevealed&&(this.listeningHintRevealed=!0,this.render())}}submitAttempt(e){if(!this.challenge||this.answeredOutcome)return;const t=this.sim.completeSeedLanguageQuizAttempt(this.targetCropId,this.challenge,e);this.answeredOutcome=t,this.sim.ensureLanguageQuiz().autoSpeak&&w(this.challenge.fullSentence,this.challenge.lang,.95);const l=C[this.targetCropId];if(t.correct&&t.practice)this.capNoticeShown||(this.capNoticeShown=!0,this.onToast("Hôm nay đã nhận đủ 30 câu có thưởng, giờ là luyện tập","📖"));else if(t.correct){(t.seedsAwarded??0)>0&&(this.seedsAcquiredInSession=!0);const r=t.tierAutoPromoted?` • Thăng hạng ${V[this.challenge.lang].tierLabels[t.tierAutoPromoted]}!`:"",h=t.phoenixTalismanAwarded?` • 🔥 +${t.phoenixTalismanAwarded} Bùa Trợ Chiến Phượng Hoàng!`:"",n=t.buildReduction&&t.buildReduction.reducedSec>0?t.buildReduction.ecoReduced?` • ⏱️ -${M(t.buildReduction.reducedSec)} cho cây đang lớn, thú nuôi & xưởng${t.buildReduction.targetName?`, xây ${t.buildReduction.targetName}`:""}!`:` • 🔨 -${M(t.buildReduction.reducedSec)} xây ${t.buildReduction.targetName??"công trình"}!`:"",o=t.specialtyReward?` • ${t.specialtyReward.badgeLabelVi}!`:"",g=t.leaderboardRankUp&&t.leaderboardRankUp.rankUpBy>0?` • 🏆 Lên Hạng #${t.leaderboardRankUp.newRank} (+${t.leaderboardRankUp.rankUpBy} bậc)!`:"";this.onToast(`🪄 Chuẩn xác thần chú! Nhận +${t.seedsAwarded} hạt ${l.emoji} ${l.name} (Túi: ${t.newSeedCount} hạt)${n}${o}${r}${h}${g}`,t.phoenixTalismanAwarded?"🔥":t.specialtyReward?"💧":"🌱")}else t.streakShieldConsumed&&this.onToast(`🛡️ Khiên Thu Hoạch đã giữ nguyên chuỗi ${t.newStreak} câu đúng cho bạn!`,"🛡️");this.onRefreshHud(),this.render(),requestAnimationFrame(()=>{this.root.querySelector("#seedQuizDialog .sq-explain-card")?.scrollIntoView({behavior:"smooth",block:"nearest"})})}flushPendingSowOnDismiss(){if(this.seedsAcquiredInSession&&(this.seedsAcquiredInSession=!1,this.openedFromSowIntent=!1,this.sim.state.sandboxMode||this.sim.getSeedCount(this.targetCropId)>0)){const e=this.pendingPlotUid;this.pendingPlotUid=null,this.onEquipAndSow(this.targetCropId,e)}}handleSowEquippedSeed(){const e=this.sim.getSeedCount(this.targetCropId);if(!this.sim.state.sandboxMode&&e<=0){this.onToast("Túi hạt đang trống — hãy mua bằng Sickle hoặc niệm 1 câu Thần Chú Đa Ngữ bên cạnh nhé!","🌱");return}const t=this.pendingPlotUid;this.pendingPlotUid=null,this.seedsAcquiredInSession=!1,this.openedFromSowIntent=!1,this.close(),this.onEquipAndSow(this.targetCropId,t)}handleBuySeedsWithSickle(e){const t=this.sim.buyCropSeedWithGold(this.targetCropId,e);if(this.onToast(t.msg,t.ok?"🌱":"🪙"),t.ok){if(this.seedsAcquiredInSession=!0,this.openedFromSowIntent){this.handleSowEquippedSeed();return}this.onRefreshHud(),this.render()}}render(){const e=this.root.querySelector("#seedQuizDialogContent");if(!e)return;const t=this.getDialog(),a=typeof t?.querySelector=="function"?t.querySelector(".sq-modal-inner"):null;t&&typeof t.addEventListener=="function"&&!this.dialogCloseBound&&(this.dialogCloseBound=!0,t.addEventListener("close",()=>{if(t.open)return;if(typeof window<"u"&&"speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}const p=typeof t.querySelector=="function"?t.querySelector(".sq-modal-inner"):null;$.clearDialogOrientation(t,p),this.flushPendingSowOnDismiss()})),$.applyDialogOrientation(t,a,!0);const l=e.querySelector("#sqScrollViewport"),r=l?l.scrollTop:0,h=l?l.scrollLeft:0,n=this.sim.ensureLanguageQuiz(),o=n.activeLang,g=V[o],v=n.profiles[o],q=C[this.targetCropId],b=this.sim.getSeedCount(this.targetCropId),k=t?.querySelector("#btnSqHeaderSubView");k&&(k.textContent=this.activeSubView==="codex"?"Luyện tập":"Từ điển",k.setAttribute("aria-pressed",String(this.activeSubView==="codex")),k.onclick=()=>{if(this.sim.audio.playClick(),this.activeSubView=this.activeSubView==="codex"?"practice":"codex",this.activeSubView==="codex"){const p=this.sim.ensureLanguageQuiz();this.ensureActiveLangPackLoaded(p.activeLang)}this.render()});const s=Object.values(C).sort((p,y)=>p.unlockLevel-y.unlockLevel||p.growSec-y.growSec),i=p=>s.filter(y=>!!y.isFlowerCrop===p).map(y=>{const P=!this.sim.state.sandboxMode&&this.sim.state.level<y.unlockLevel,Q=y.id===this.targetCropId,O=this.sim.getSeedCount(y.id),pe=P?`Cấp ${y.unlockLevel} · ${y.name}`:`${y.name} (×${O})`;return`<option value="${y.id}" ${Q?"selected":""} ${P?"disabled":""}>${d(pe)}</option>`}).join(""),c=F.map(p=>{const y=V[p],P=n.profiles[p],Q=p===o,O=p==="es"?"TBN":y.tabVi;return`
        <button
          type="button"
          role="tab"
          class="sq-lang-tab ${Q?"active":""}"
          data-sq-lang="${p}"
          aria-selected="${Q}"
          title="${d(y.nameVi)} · Cấp ${P.masteryScore}"
        >${d(O)}</button>
      `}).join(""),S=[{id:"beginner",label:"Tập Sự"},{id:"intermediate",label:"O.W.L."},{id:"advanced",label:"N.E.W.T."}],u=S.map(p=>`<option value="${p.id}" ${v.tier===p.id?"selected":""}>${d(p.label)}</option>`).join(""),f={all:"Đủ dạng",listening_comprehension:"Nghe hiểu",vocab_context:"Nhìn tranh",dialogue_reply:"Đập bóng",grammar_cloze:"Điền từ",sentence_builder:"Ghép chữ",match_pairs:"Nối cặp"},x=D.map(p=>`<option value="${p}" ${n.preferredFormat===p?"selected":""}>${d(f[p])}</option>`).join(""),T={all:"Mọi chủ đề",...be},K=n.preferredTopic??"all",ee=J.map(p=>`<option value="${p}" ${K===p?"selected":""}>${d(T[p])}</option>`).join(""),te=T[K]??"Mọi chủ đề",se=qe(),ie=n.todayStudyDayKey===se?Math.min(G,n.todayAnsweredCount??0):0,U=n.dailyStreakCount??0,ne=Math.max(U,n.bestDailyStreakCount??0),ae=n.claimedStreakMilestones??[],z=ve.find(p=>!ae.includes(p.days)&&(this.sim.state.sandboxMode||ne>=p.days)),oe=!this.sim.state.sandboxMode&&this.sim.state.level<q.unlockLevel?`Cấp ${q.unlockLevel} · ${q.name}`:`${q.name} (×${b})`,le=S.find(p=>p.id===v.tier)?.label??"Tập Sự",re=f[n.preferredFormat]??"Đủ dạng",ce=this.challenge?this.renderChallengeStage(this.challenge):"",de=this.answeredOutcome!==null,E=!!this.sim.state.sandboxMode,A=this.sim.state.galleons,_=q.seedCost,R=q.seedCost*3,he=E?"0":_.toLocaleString("vi-VN"),ue=E?"0":R.toLocaleString("vi-VN");e.innerHTML=`
      <div class="sq-scroll-viewport" id="sqScrollViewport">
        <div class="sq-zoom-sizer" id="sqZoomSizer">
          <div class="sq-zoom-stage" id="sqZoomStage">
            <div class="sq-root">
              <div class="sq-lang-tabs" role="tablist" aria-label="Chọn ngôn ngữ">${c}</div>
              ${this.activeSubView==="codex"?this.renderLexiconCodexPanel(o,v):`
                    <div class="sq-setup-row" title="${d(g.tierLabels[v.tier])}">
                      <img src="${fe(q.id)}" alt="" width="22" height="22" class="sq-crop-pill-img" />
                      <div class="sq-select-shell sq-crop-select">
                        <span class="sq-select-face" aria-hidden="true">
                          <span class="sq-select-label">${d(oe)}</span>
                          <span class="sq-select-caret"></span>
                        </span>
                        <select id="selSqTargetCrop" class="sq-select" aria-label="Chọn hạt giống nhận thưởng">
                          <optgroup label="Cây trồng">${i(!1)}</optgroup>
                          <optgroup label="Hoa">${i(!0)}</optgroup>
                        </select>
                      </div>
                      ${b>0?`<button id="btnSqSowNow" type="button" class="brass-btn gold-cta sq-sow-cta">Gieo ×${b}</button>`:""}
                      <div class="sq-select-shell sq-tier-select">
                        <span class="sq-select-face" aria-hidden="true">
                          <span class="sq-select-label">${d(le)}</span>
                          <span class="sq-select-caret"></span>
                        </span>
                        <select id="selSqTier" class="sq-select" aria-label="Chọn cấp độ">${u}</select>
                      </div>
                    </div>
                    <div class="sq-buy-row" role="group" aria-label="Mua hạt giống bằng Sickle">
                      <button
                        id="btnSqBuy1"
                        type="button"
                        class="brass-btn sq-tool-pill sq-buy-pill"
                        data-unaffordable="${!E&&A<_}"
                        title="Mua 1 hạt ${d(q.name)} (${_.toLocaleString("vi-VN")} Sickle)"
                      >+1 hạt · 🪙${he}</button>
                      <button
                        id="btnSqBuy3"
                        type="button"
                        class="brass-btn sq-tool-pill sq-buy-pill"
                        data-unaffordable="${!E&&A<R}"
                        title="Mua 3 hạt ${d(q.name)} (${R.toLocaleString("vi-VN")} Sickle)"
                      >+3 hạt · 🪙${ue}</button>
                      <span class="sq-sickle-chip" title="Số dư Sickle hiện có">
                        <span class="g-coin">S</span>
                        <strong>${E?"∞":ke(A)}</strong>
                      </span>
                      <span class="sq-sickle-chip" title="Chuỗi học thần chú hằng ngày (3 câu đúng/ngày)">
                        <strong>Chuỗi ${U} ngày (${ie}/${G})</strong>
                      </span>
                      ${z?`<button id="btnSqClaimStreak" type="button" data-streak-days="${z.days}" class="brass-btn gold-cta sq-tool-pill">🎁 Mốc ${z.days}N</button>`:""}
                    </div>
                    <div class="sq-tools-row">
                      <div class="sq-select-shell sq-format-select">
                        <span class="sq-select-face" aria-hidden="true">
                          <span class="sq-select-label">${d(re)}</span>
                          <span class="sq-select-caret"></span>
                        </span>
                        <select id="selSqFormat" class="sq-select" aria-label="Chọn dạng câu hỏi">${x}</select>
                      </div>
                      <div class="sq-select-shell sq-format-select">
                        <span class="sq-select-face" aria-hidden="true">
                          <span class="sq-select-label">${d(te)}</span>
                          <span class="sq-select-caret"></span>
                        </span>
                        <select id="selSqTopic" class="sq-select" aria-label="Chọn chủ đề từ vựng">${ee}</select>
                      </div>
                      <button id="btnSqAutoSpeak" type="button" class="brass-btn sq-tool-pill" aria-pressed="${n.autoSpeak}">Tự đọc</button>
                      <button id="btnSqSpeakSlow" type="button" class="brass-btn sq-tool-pill" title="Nghe chậm">Chậm</button>
                      ${de?"":'<button id="btnSqSkipQuestion" type="button" class="brass-btn sq-tool-pill" title="Đổi câu khác">Đổi</button>'}
                    </div>
                    ${ce}
                  `}
            </div>
          </div>
        </div>
      </div>
    `,this.bindRenderedEvents(e);const N=e.querySelector("#sqScrollViewport");N&&(r>0||h>0)&&(N.scrollTop=r,N.scrollLeft=h)}getLexiconEntrySrsInfo(e,t){const a=e.srsBoxes??{};let l=0,r=!1;for(const h of["vocab:","listen:","pairs:","cloze:","bubble:","tiles:"]){const n=a[`${h}${t}`];n&&(n.box>l&&(l=n.box),n.box<5&&n.dueAtTurn<=e.totalAnswered&&(r=!0))}return{box:l,due:r}}getLanguageLexiconEntries(e){return H.filter(t=>t.lang===e).sort((t,a)=>t.levelBand-a.levelBand||t.id.localeCompare(a.id))}renderLexiconCodexPanel(e,t){const a=this.getLanguageLexiconEntries(e);let l=0,r=0,h=0;for(const o of a){const{box:g}=this.getLexiconEntrySrsInfo(t,o.id);g>=5?l+=1:g>=1?r+=1:h+=1}const n=[{id:"all",label:`Tất cả (${a.length})`},{id:"mastered",label:`Thuộc (${l})`},{id:"learning",label:`Đang học (${r})`},{id:"unseen",label:`Mới (${h})`}].map(o=>`
          <button
            type="button"
            class="sq-format-chip ${this.codexBoxFilter===o.id?"active":""}"
            data-sq-codex-filter="${o.id}"
            aria-pressed="${this.codexBoxFilter===o.id}"
          >${o.label}</button>
        `).join("");return`
      <div class="sq-codex-panel">
        <div class="sq-codex-toolbar">
          <input
            id="inpSqCodexSearch"
            type="search"
            class="sq-codex-search"
            placeholder="Tìm từ..."
            value="${d(this.codexQuery)}"
            aria-label="Tra cứu Sổ Tay Cổ Ngữ"
          />
          <div class="sq-codex-filters" role="group" aria-label="Lọc theo Hộp SRS">${n}</div>
        </div>
        <div id="sqCodexResultsMount">
          ${this.renderLexiconCodexRowsHtml(e,t,a)}
        </div>
      </div>
    `}renderLexiconCodexRowsHtml(e,t,a){const l=a??this.getLanguageLexiconEntries(e),r=this.codexQuery.trim().toLowerCase(),h=l.filter(o=>{const{box:g}=this.getLexiconEntrySrsInfo(t,o.id);return this.codexBoxFilter==="mastered"&&g<5||this.codexBoxFilter==="learning"&&(g<1||g>=5)||this.codexBoxFilter==="unseen"&&g>0?!1:r?o.word.toLowerCase().includes(r)||o.phonetic.toLowerCase().includes(r)||o.meaningVi.toLowerCase().includes(r)||o.exampleSentence.toLowerCase().includes(r)||o.exampleVi.toLowerCase().includes(r):!0});return h.length===0?`
        <div class="sq-codex-empty">
          Không có mục từ phù hợp.
        </div>
      `:`
      <div class="sq-codex-list" role="list">${h.map(o=>{const{box:g,due:v}=this.getLexiconEntrySrsInfo(t,o.id),q=X(o.meaningVi,o.word,o.id);let b="is-unseen",k=`Quyển ${o.levelBand}`;return g>=5?(b="is-box5",k="Thuộc"):g>=1&&(b=v?"is-due":"is-learning",k=`Hộp ${g}/5${v?" · Ôn":""}`),`
          <article class="sq-codex-row" role="listitem">
            <img src="${q.spriteSrc}" alt="" class="sq-codex-pic" />
            <div class="sq-codex-body">
              <div class="sq-codex-head">
                <strong class="sq-codex-word">${d(o.word)}</strong>
                <span class="sq-vocab-ph">[${d(o.phonetic)}]</span>
                <span class="sq-codex-meaning">— ${d(q.shortVi)}</span>
              </div>
              <span class="sq-codex-srs ${b}">${k}</span>
            </div>
            <button
              type="button"
              class="brass-btn sq-vocab-speak"
              data-sq-codex-word="${d(o.id)}"
              title="Nghe phát âm từ ${d(o.word)}"
            >Nghe</button>
          </article>
        `}).join("")}</div>
    `}bindCodexRowSpeakEvents(e,t){e.querySelectorAll("[data-sq-codex-word]").forEach(a=>{a.addEventListener("click",()=>{const l=a.dataset.sqCodexWord??"",r=H.find(h=>h.id===l);r&&w(r.word,t,.9)})}),e.querySelectorAll("[data-sq-codex-ex]").forEach(a=>{a.addEventListener("click",()=>{const l=a.dataset.sqCodexEx??"",r=H.find(h=>h.id===l);r&&w(r.exampleSentence,t,.95)})})}renderChallengeStage(e){const t=this.answeredOutcome!==null,a=e.visualGameKind??(e.format==="listening_comprehension"?"audio_listening":e.format==="vocab_context"?"pic_flashcard":e.format==="dialogue_reply"?"bubble_pop":e.format==="sentence_builder"?"word_tiles":e.format==="match_pairs"?"pic_pairs":"word_flashcard"),l=e.heroSpriteSrc??"/game/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp",r=e.format==="sentence_builder"&&!!(e.expectedSentenceTokens&&e.expectedSentenceTokens.length>=2)&&!!(e.stemText&&e.stemText!==e.heroShortVi),h=e.heroWord??e.stemText,n=e.heroPhonetic??e.stemPhonetic??"",o=r?e.stemText:e.heroShortVi??B(e.translationVi);let g="";if(a==="audio_listening"){const b=t||this.listeningHintRevealed;g=`
        <div class="sq-prompt-row">
          <div class="sq-prompt-copy">
            <strong class="sq-prompt-word">${b?d(h):"Nghe phát âm & chọn nghĩa đúng"}</strong>
            ${b&&n?`<span class="sq-prompt-ph">[${d(n)}]</span>`:""}
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            ${b?"":'<button id="btnSqRevealListeningScript" type="button" class="brass-btn sq-tool-pill">Hiện chữ</button>'}
            <button id="btnSqHeroAudio" type="button" class="brass-btn gold-cta sq-audio-btn">Nghe</button>
          </div>
        </div>
      `}else a==="pic_flashcard"?g=`
        <div class="sq-prompt-row">
          <div class="sq-prompt-copy">
            <strong class="sq-prompt-word">${d(h)}</strong>
            ${n?`<span class="sq-prompt-ph">[${d(n)}]</span>`:""}
          </div>
          <button id="btnSqHeroAudio" type="button" class="brass-btn gold-cta sq-audio-btn">Nghe</button>
        </div>
      `:a!=="pic_pairs"&&(g=`
        <div class="sq-prompt-row">
          ${a==="word_flashcard"||a==="bubble_pop"||!!(e.choiceSprites&&e.choiceSprites.length>0)?'<span class="sq-prompt-badge" aria-hidden="true">📜</span>':`<img src="${l}" alt="" class="sq-prompt-img" />`}
          <div class="sq-prompt-copy">
            <strong class="sq-prompt-word">${d(o)}</strong>
            ${t&&n?`<span class="sq-prompt-ph">[${d(n)}]</span>`:""}
          </div>
          <button id="btnSqHeroAudio" type="button" class="brass-btn gold-cta sq-audio-btn">Nghe</button>
        </div>
      `);let v="";if(a==="audio_listening"||a==="pic_flashcard"||a==="word_flashcard"||a==="bubble_pop"){const b=e.choices??[],k=e.choicePhonetics??[],s=e.choiceSprites??[],i=e.choiceSubtitles??[],c=a==="pic_flashcard"||a==="audio_listening";v=`
        <div class="sq-choice-grid">
          ${b.map((S,u)=>{let f="";t&&(u===e.correctIndex?f="is-correct":u===this.selectedChoiceIdx?f="is-wrong":f="is-dimmed");const x=s[u]??l,T=i[u]??"";return`
                <button
                  type="button"
                  class="sq-choice-btn ${f}"
                  data-sq-choice="${u}"
                  ${t?"disabled":""}
                >
                  <img src="${x}" alt="" class="sq-kid-card-img" />
                  <div class="sq-kid-card-caption">
                    <span class="sq-choice-main">${d(S)}</span>
                    ${!c&&k[u]?`<small class="sq-choice-ph">[${d(k[u])}]</small>`:t&&T?`<small class="sq-choice-ph">${d(T)}</small>`:""}
                  </div>
                </button>
              `}).join("")}
        </div>
      `}else if(e.format==="sentence_builder"){const b=e.shuffledTokens??[],k=e.expectedSentenceTokens??[],s=new Set(this.placedTokenIndices),i=k.map((S,u)=>{const f=this.placedTokenIndices[u],x=f!==void 0?b.find(T=>T.idx===f):void 0;return x?`
              <button
                type="button"
                class="sq-word-chip placed sq-kid-slot-filled"
                data-sq-unplace="${u}"
                ${t?"disabled":""}
                title="Bấm để bỏ mảnh chữ này xuống"
              >
                ${d(x.text)}
              </button>
            `:'<span class="sq-kid-slot-empty">?</span>'}).join(""),c=b.map(S=>{const u=s.has(S.idx);return`
            <button
              type="button"
              class="sq-word-chip bank sq-kid-tile ${u?"used":""}"
              data-sq-place="${S.idx}"
              ${u||t?"disabled":""}
            >
              ${d(S.text)}
            </button>
          `}).join("");v=`
        <div class="sq-sentence-builder sq-kid-tile-builder">
          <div class="sq-sentence-slots sq-kid-tile-slots ${this.placedTokenIndices.length>0?"has-words":""}">
            ${i}
          </div>
          <div class="sq-word-bank sq-kid-tile-bank">${c}</div>
          ${t?"":`
                <div class="sq-sentence-actions">
                  <button id="btnSqHintTile" type="button" class="brass-btn" title="Gợi ý 1 mảnh chữ">Gợi ý</button>
                  <button id="btnSqResetSentence" type="button" class="brass-btn" ${this.placedTokenIndices.length===0?"disabled":""}>Xếp lại</button>
                  <button id="btnSqCheckSentence" type="button" class="brass-btn gold-cta" ${this.placedTokenIndices.length===0?"disabled":""}>Kiểm tra</button>
                </div>
              `}
        </div>
      `}else if(e.format==="match_pairs"){const b=e.leftCards??[],k=e.rightCards??[];v=`
        <div class="sq-pairs-wrap sq-kid-pairs-wrap">
          <div class="sq-pairs-col">
            <div class="sq-pairs-col-title">Từ vựng</div>
            ${b.map(s=>{const i=this.matchedPairIds.has(s.pairId),c=this.selectedLeftPairId===s.pairId;return`
                  <button
                    type="button"
                    class="sq-pair-btn sq-pair-left sq-kid-pair-word ${i?"matched":""} ${c?"selected":""}"
                    data-sq-left-pair="${d(s.pairId)}"
                    ${i||t?"disabled":""}
                  >
                    <span class="sq-pair-word">${d(s.word)}</span>
                    <small class="sq-pair-ph">[${d(s.phonetic)}]</small>
                  </button>
                `}).join("")}
          </div>
          <div class="sq-pairs-col">
            <div class="sq-pairs-col-title">Nghĩa</div>
            ${k.map(s=>{const i=this.matchedPairIds.has(s.pairId),c=this.flashWrongPairKey===s.pairId,S=s.spriteSrc??X(s.meaningVi,s.word,s.pairId).spriteSrc,u=s.shortVi??B(s.meaningVi);return`
                  <button
                    type="button"
                    class="sq-pair-btn sq-pair-right sq-kid-pair-pic ${i?"matched":""} ${c?"wrong-flash":""}"
                    data-sq-right-pair="${d(s.pairId)}"
                    ${i||t?"disabled":""}
                  >
                    <img src="${S}" alt="" class="sq-pair-pic-img" />
                    <span class="sq-pair-meaning">${d(u)}</span>
                  </button>
                `}).join("")}
          </div>
        </div>
      `}const q=this.answeredOutcome?this.renderVietnameseExplanationCard(e,this.answeredOutcome):"";return`
      <div class="sq-stage-card">
        ${g}
        ${v}
        ${q}
      </div>
    `}renderVietnameseExplanationCard(e,t){const a=this.sim.getSeedCount(this.targetCropId),l=e.format==="sentence_builder"&&!!(e.expectedSentenceTokens&&e.expectedSentenceTokens.length>=2),r=l?e.fullSentence:e.heroWord??e.fullSentence,h=l?e.fullPhonetic:e.heroPhonetic??e.fullPhonetic,n=l?e.translationVi:e.heroShortVi??B(e.translationVi);return`
      <div class="sq-explain-card ${t.correct?"is-pass":"is-review"}">
        <div class="sq-explain-copy">
          <div class="sq-explain-status">
            ${t.practice?"<strong>Đúng</strong> · Đủ 30 câu thưởng hôm nay":t.correct?`<strong>Đúng</strong> · +${t.seedsAwarded} ${d(t.cropName)} · +${t.xpAwarded} XP${t.buildReduction&&t.buildReduction.reducedSec>0?` · −${M(t.buildReduction.reducedSec)}`:""}`:`<strong>Đáp án:</strong> ${d(r)}${h?` [${d(h)}]`:""} — ${d(n)}`}
          </div>
          ${t.correct?`<div class="sq-kid-result-word"><strong>${d(r)}</strong>${h?` <span class="sq-vocab-ph">[${d(h)}]</span>`:""} — ${d(n)}</div>`:""}
        </div>
        <div class="sq-explain-actions">
          <button id="btnSqSpeakFull" type="button" class="brass-btn sq-tool-pill">Nghe</button>
          ${a>0?`<button id="btnSqExplainSow" type="button" class="brass-btn sq-tool-pill">Gieo ×${a}</button>`:""}
          <button id="btnSqNextQuestion" type="button" class="brass-btn gold-cta sq-next-btn">Câu tiếp</button>
        </div>
      </div>
    `}bindRenderedEvents(e){const t=e.querySelector("#selSqTargetCrop");t?.addEventListener("change",()=>{const s=t.value;s&&C[s]&&(this.targetCropId=s,this.render())}),e.querySelector("#btnSqSowNow")?.addEventListener("click",()=>{this.handleSowEquippedSeed()}),e.querySelector("#btnSqExplainSow")?.addEventListener("click",()=>{this.handleSowEquippedSeed()}),e.querySelector("#btnSqBuy1")?.addEventListener("click",()=>{this.handleBuySeedsWithSickle(1)}),e.querySelector("#btnSqBuy3")?.addEventListener("click",()=>{this.handleBuySeedsWithSickle(3)});const a=e.querySelector("#btnSqAutoSpeak");a?.addEventListener("click",()=>{const s=this.sim.ensureLanguageQuiz();s.autoSpeak=!s.autoSpeak,a.setAttribute("aria-pressed",String(s.autoSpeak)),this.sim.saveToStorage()});const l=e.querySelector("#selSqTier");l?.addEventListener("change",()=>{const s=l.value,i=this.sim.ensureLanguageQuiz();(s==="beginner"||s==="intermediate"||s==="advanced")&&(this.challenge&&!this.answeredOutcome&&I(i,this.challenge),j(i,i.activeLang,s),this.loadNextQuestion(!0))});const r=e.querySelector("#selSqFormat");r?.addEventListener("change",()=>{const s=r.value,i=this.sim.ensureLanguageQuiz();D.includes(s)&&i.preferredFormat!==s&&(this.challenge&&!this.answeredOutcome&&I(i,this.challenge),i.preferredFormat=s,this.loadNextQuestion(!0))});const h=e.querySelector("#selSqTopic");h?.addEventListener("change",()=>{const s=h.value,i=this.sim.ensureLanguageQuiz();J.includes(s)&&(i.preferredTopic??"all")!==s&&(this.challenge&&!this.answeredOutcome&&I(i,this.challenge),i.preferredTopic=s,this.loadNextQuestion(!0))}),e.querySelector("#btnSqClaimStreak")?.addEventListener("click",s=>{const i=s.currentTarget,c=Number(i.dataset.streakDays),S=this.sim.claimQuizDailyStreakMilestone(c);this.onToast(S.msg,S.ok?"📖":"⏳"),this.onRefreshHud(),this.render()}),e.querySelector("#btnSqRevealListeningScript")?.addEventListener("click",()=>{this.listeningHintRevealed=!0,this.sim.audio.playClick(),this.render()}),e.querySelectorAll("[data-sq-lang]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.sqLang,c=this.sim.ensureLanguageQuiz();i&&F.includes(i)&&c.activeLang!==i&&(this.challenge&&!this.answeredOutcome&&I(c,this.challenge),c.activeLang=i,this.activeSubView==="codex"?(this.ensureActiveLangPackLoaded(i,!1),this.sim.saveToStorage(),this.render()):this.loadNextQuestion(!0))})});const n=e.querySelector("#inpSqCodexSearch");n&&n.addEventListener("input",()=>{this.codexQuery=n.value;const s=e.querySelector("#sqCodexResultsMount");if(s){const i=this.sim.ensureLanguageQuiz(),c=i.activeLang;s.innerHTML=this.renderLexiconCodexRowsHtml(c,i.profiles[c]),this.bindCodexRowSpeakEvents(s,c)}}),e.querySelectorAll("[data-sq-codex-filter]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.sqCodexFilter;(i==="all"||i==="mastered"||i==="learning"||i==="unseen")&&(this.codexBoxFilter=i,this.render())})});const o=e.querySelector("#sqCodexResultsMount");if(o){const s=this.sim.ensureLanguageQuiz();this.bindCodexRowSpeakEvents(o,s.activeLang)}const g=(s,i,c)=>{w(s,i,c)||(this.listeningHintRevealed||(this.listeningHintRevealed=!0,this.render()),this.onToast("Thiết bị chưa hỗ trợ phát âm — đã tự hiện chữ để bạn tiếp tục!","📖"))};e.querySelector("#btnSqHeroAudio")?.addEventListener("click",()=>{this.challenge&&g(this.challenge.ttsPromptText||this.challenge.fullSentence,this.challenge.lang,.94)}),e.querySelector("#btnSqSpeakSlow")?.addEventListener("click",()=>{if(!this.challenge)return;const s=this.answeredOutcome?this.challenge.fullSentence:this.challenge.ttsPromptText;g(s,this.challenge.lang,.72)}),e.querySelector("#btnSqSpeakFull")?.addEventListener("click",()=>{this.challenge&&g(this.challenge.fullSentence,this.challenge.lang,.96)}),e.querySelectorAll("[data-sq-speak-word]").forEach(s=>{s.addEventListener("click",()=>{if(!this.challenge)return;const i=Number(s.dataset.sqSpeakWord??-1),c=this.challenge.vocabNotes[i];c&&w(c.word,this.challenge.lang,.9)})}),e.querySelector("#btnSqSkipQuestion")?.addEventListener("click",()=>{const s=this.sim.ensureLanguageQuiz();I(s,this.challenge),this.skipFormatOffset+=1,this.loadNextQuestion(!0)}),e.querySelector("#btnSqNextQuestion")?.addEventListener("click",()=>{this.loadNextQuestion(!0)}),e.querySelectorAll("[data-sq-choice]").forEach(s=>{s.addEventListener("click",()=>{if(!this.challenge||this.answeredOutcome)return;const i=Number(s.dataset.sqChoice??-1);this.selectedChoiceIdx=i;const c=i===(this.challenge.correctIndex??0);c?this.sim.audio.playMatchPop(2):this.sim.audio.playClick(),this.submitAttempt(c)})});const v=()=>{if(!this.challenge||this.answeredOutcome)return!1;const s=this.challenge.expectedSentenceTokens??[],i=this.challenge.shuffledTokens??[];if(this.placedTokenIndices.length<s.length)return!1;const c=this.placedTokenIndices.map(u=>i.find(f=>f.idx===u)?.text??""),S=c.length===s.length&&c.every((u,f)=>u===s[f]);return S?this.sim.audio.playMatchPop(2):this.sim.audio.playClick(),this.submitAttempt(S),!0};e.querySelectorAll("[data-sq-place]").forEach(s=>{s.addEventListener("click",()=>{if(!this.challenge||this.answeredOutcome)return;const i=Number(s.dataset.sqPlace??-1);if(i>=0&&!this.placedTokenIndices.includes(i)){this.placedTokenIndices.push(i),this.sim.audio.playMatchPop(1);const c=this.challenge.shuffledTokens?.find(u=>u.idx===i),S=this.sim.ensureLanguageQuiz();c&&S.autoSpeak&&w(c.text,this.challenge.lang,.95),v()||this.render()}})}),e.querySelectorAll("[data-sq-unplace]").forEach(s=>{s.addEventListener("click",()=>{if(!this.challenge||this.answeredOutcome)return;const i=Number(s.dataset.sqUnplace??-1);i>=0&&i<this.placedTokenIndices.length&&(this.placedTokenIndices.splice(i,1),this.sim.audio.playClick(),this.render())})}),e.querySelector("#btnSqHintTile")?.addEventListener("click",()=>{if(!this.challenge||this.answeredOutcome)return;const s=this.challenge.expectedSentenceTokens??[],i=this.challenge.shuffledTokens??[];let c=this.placedTokenIndices.length;for(let u=0;u<this.placedTokenIndices.length;u++)if(i.find(x=>x.idx===this.placedTokenIndices[u])?.text!==s[u]){c=u;break}c<this.placedTokenIndices.length&&(this.placedTokenIndices.length=c);const S=this.placedTokenIndices.length;if(S<s.length){const u=s[S],f=i.find(x=>x.text===u&&!this.placedTokenIndices.includes(x.idx));f&&(this.placedTokenIndices.push(f.idx),this.sim.audio.playMatchPop(1),v()||this.render())}}),e.querySelector("#btnSqResetSentence")?.addEventListener("click",()=>{this.answeredOutcome||(this.placedTokenIndices=[],this.sim.audio.playClick(),this.render())}),e.querySelector("#btnSqCheckSentence")?.addEventListener("click",()=>{if(!this.challenge||this.answeredOutcome)return;const s=this.challenge.expectedSentenceTokens??[],i=this.challenge.shuffledTokens??[],c=this.placedTokenIndices.map(u=>i.find(f=>f.idx===u)?.text??""),S=c.length===s.length&&c.every((u,f)=>u===s[f]);this.submitAttempt(S)}),e.querySelectorAll("[data-sq-left-pair]").forEach(s=>{s.addEventListener("click",()=>{if(!this.challenge||this.answeredOutcome)return;const i=s.dataset.sqLeftPair??"";if(!i||this.matchedPairIds.has(i))return;this.selectedLeftPairId=i,this.flashWrongPairKey=null,this.sim.audio.playClick();const c=this.challenge.leftCards?.find(u=>u.pairId===i),S=this.sim.ensureLanguageQuiz();c&&S.autoSpeak&&w(c.word,this.challenge.lang,.92),this.render()})}),e.querySelectorAll("[data-sq-right-pair]").forEach(s=>{s.addEventListener("click",()=>{if(!this.challenge||this.answeredOutcome)return;const i=s.dataset.sqRightPair??"";if(!(!i||this.matchedPairIds.has(i))){if(!this.selectedLeftPairId){this.onToast("Chọn thẻ Từ bên trái trước.","🪄");return}if(this.selectedLeftPairId===i){this.matchedPairIds.add(i),this.selectedLeftPairId=null,this.flashWrongPairKey=null,this.sim.audio.playMatchPop(2);const c=this.challenge.leftCards?.length??3;if(this.matchedPairIds.size>=c){this.submitAttempt(this.pairMistakes<=1);return}this.render()}else this.pairMistakes+=1,this.flashWrongPairKey=i,this.sim.audio.playClick(),this.render()}})});const q=e.querySelector("#sqScrollViewport"),b=e.querySelector("#sqZoomSizer"),k=e.querySelector("#sqZoomStage");$.bindDomScrollStageInteractions({rootScope:e,scrollViewportEl:q,sizerEl:b,contentStageEl:k,onOrientationToggled:()=>this.render(),onPlayClick:()=>this.sim.audio.playClick()})}}export{Pe as SeedQuizModalController};
