import { getFarmItemMeta } from '../data/catalog';
import {
  advanceFishingSession,
  cancelFishingSession,
  castFishingLine,
  claimFishingAlmanacMilestone,
  collectBeachcombSpot,
  collectCrabPot,
  computeTensionBarPosition,
  craftFishingBait,
  deployCrabPot,
  ensureBeachcombSpots,
  ensureCrabPots,
  ensureRiverFishingState,
  FISHING_ALMANAC_MILESTONES,
  FISHING_BAIT_ORDER,
  FISHING_BAIT_RECIPES,
  FISHING_BIOME_ORDER,
  FISHING_BIOMES,
  getFishingAlmanacProgress,
  getSpeciesForBiome,
  isFishingBiomeUnlocked,
  reelInFishingLine,
  RIVER_FISH_BY_ID,
  setActiveFishingBiome,
  type FishingBaitId,
  type FishingBiomeId,
} from '../sim/riverFishingEngine';
import type { GameHUD } from './hud';
import { escapeHtml } from './hudShared';

export const RIVER_FISHING_DIALOG_ID = 'riverFishingDialog';
export const RIVER_FISHING_CONTENT_ID = 'riverFishingDialogContent';

const SPRITE_BASE = '/game/trang-trai-hang-soc/sprites/';

interface FishingUiRuntime {
  selectedBait: FishingBaitId;
  rafId: number;
  lastStatusMsg?: string;
}

const runtimeByBox = new WeakMap<HTMLElement, FishingUiRuntime>();

function getRuntime(box: HTMLElement): FishingUiRuntime {
  let rt = runtimeByBox.get(box);
  if (!rt) {
    rt = { selectedBait: 'wheat_bait', rafId: 0 };
    runtimeByBox.set(box, rt);
  }
  return rt;
}

function stopFishingRaf(box: HTMLElement): void {
  const rt = runtimeByBox.get(box);
  if (rt && rt.rafId) {
    window.cancelAnimationFrame(rt.rafId);
    rt.rafId = 0;
  }
}

export function renderRiverFishingHtml(
  hud: GameHUD,
  selectedBait: FishingBaitId = 'wheat_bait',
  nowMs = Date.now(),
  statusNotice?: string
): string {
  const rf = ensureRiverFishingState(hud.sim);
  const activeBiome: FishingBiomeId = rf.activeBiome ?? 'river_pond';
  const activeBiomeDef = FISHING_BIOMES[activeBiome];
  const biomeSpecies = getSpeciesForBiome(activeBiome);
  const progress = getFishingAlmanacProgress(hud.sim);
  const sandbox = Boolean(hud.sim.state.sandboxMode);
  const session = rf.activeSession;
  const crabPots = ensureCrabPots(hud.sim);
  const beachSpots = ensureBeachcombSpots(hud.sim, nowMs);
  const seaUnlocked = isFishingBiomeUnlocked(hud.sim, 'cornish_sea');

  const biomeTabsHtml = FISHING_BIOME_ORDER.map((bId) => {
    const def = FISHING_BIOMES[bId];
    const unlocked = isFishingBiomeUnlocked(hud.sim, bId);
    const isSel = bId === activeBiome;
    const bList = getSpeciesForBiome(bId);
    const bFound = bList.filter((sp) => (rf.almanac[sp.id]?.caughtCount ?? 0) > 0).length;
    return `
      <button
        type="button"
        class="hs-fish-bait-pill ${isSel ? 'is-selected' : ''}"
        data-fish-select-biome="${bId}"
        ${session ? 'disabled' : ''}
      >
        <img src="${escapeHtml(def.iconSrc)}" alt="" width="24" height="24" draggable="false" />
        <span class="hs-fish-bait-pill-copy">
          <strong>${escapeHtml(def.nameVi)}</strong>
          <small>${unlocked ? `${bFound}/${bList.length} loài` : `Mở Cấp ${def.unlockLevel}`}</small>
        </span>
      </button>
    `;
  }).join('');

  const baitPillsHtml = FISHING_BAIT_ORDER.map((bid) => {
    const recipe = FISHING_BAIT_RECIPES[bid];
    const count = rf.baits[bid] ?? 0;
    const isSel = bid === selectedBait;
    return `
      <button
        type="button"
        class="hs-fish-bait-pill ${isSel ? 'is-selected' : ''}"
        data-fish-select-bait="${bid}"
        ${session ? 'disabled' : ''}
      >
        <img src="${escapeHtml(recipe.iconSrc)}" alt="" width="24" height="24" draggable="false" />
        <span class="hs-fish-bait-pill-copy">
          <strong>${escapeHtml(recipe.nameVi)}</strong>
          <small>Còn: ${sandbox ? '∞' : count}</small>
        </span>
      </button>
    `;
  }).join('');

  let dockStageHtml = '';
  if (!session) {
    const curBait = FISHING_BAIT_RECIPES[selectedBait];
    const canCast = sandbox || (rf.baits[selectedBait] ?? 0) >= 1;
    dockStageHtml = `
      <div class="hs-fish-water-stage is-idle">
        <div class="hs-fish-stage-copy">
          <strong>${escapeHtml(activeBiomeDef.nameVi)}</strong>
          <span>${escapeHtml(activeBiomeDef.subtitleVi)}</span>
        </div>
        <button
          type="button"
          class="hs-mega-btn ${canCast ? 'is-gold' : 'is-muted'} hs-fish-cast-btn"
          data-fish-cast="1"
          ${canCast ? '' : 'disabled'}
        >
          ${canCast ? `Thả Cần Với ${escapeHtml(curBait.nameVi)}` : `Hết ${escapeHtml(curBait.nameVi)} · Hãy chế thêm bên dưới`}
        </button>
      </div>
    `;
  } else if (session.phase === 'casting') {
    dockStageHtml = `
      <div class="hs-fish-water-stage is-casting">
        <div class="hs-fish-bobber-wrap" aria-live="polite">
          <span class="hs-fish-bobber-dot"></span>
          <strong class="hs-fish-stage-alert">Đang chờ sinh vật sông Ottery cắn mồi…</strong>
        </div>
        <span class="hs-mega-subtle-note">Đừng vội kéo sớm — đợi tín hiệu cá đớp phao!</span>
        <button type="button" class="hs-mega-btn is-paper" data-fish-reel="1">Kéo Thử Sớm</button>
      </div>
    `;
  } else {
    const curPos = computeTensionBarPosition(session, nowMs);
    const zoneWidth = Math.max(8, session.sweetZoneEnd - session.sweetZoneStart);
    const centerLeft = session.sweetZoneStart + zoneWidth * 0.32;
    const centerWidth = zoneWidth * 0.36;
    const secLeft = Math.max(0, Math.ceil((session.biteExpiresAtMs - nowMs) / 1000));
    dockStageHtml = `
      <div class="hs-fish-water-stage is-nibbling" aria-live="assertive">
        <div class="hs-fish-bite-head">
          <strong class="hs-fish-stage-alert">Cá Đã Cắn Câu! Kéo Khi Kim Vào Vùng Sáng!</strong>
          <span class="hs-mega-pill is-gold" data-fish-bite-timer="1">${secLeft}s</span>
        </div>
        <div class="hs-fish-tension-track" role="meter" aria-label="Thanh lực kéo cần câu" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(curPos)}">
          <div class="hs-fish-sweet-zone" style="left:${session.sweetZoneStart}%;width:${zoneWidth}%"></div>
          <div class="hs-fish-perfect-zone" style="left:${centerLeft}%;width:${centerWidth}%"></div>
          <div class="hs-fish-needle" data-fish-needle="1" style="left:${curPos.toFixed(1)}%"></div>
        </div>
        <div class="hs-mega-card-actions">
          <button type="button" class="hs-mega-btn is-green hs-fish-reel-btn" data-fish-reel="1">
            Kéo Cần Ngay!
          </button>
        </div>
      </div>
    `;
  }

  const lastCatchHtml = rf.lastCatch
    ? (() => {
        const sp = RIVER_FISH_BY_ID[rf.lastCatch.speciesId];
        return `
          <div class="hs-fish-last-catch is-rarity-${escapeHtml(rf.lastCatch.rarity)}">
            <img
              class="hs-mega-item-img"
              src="${escapeHtml(sp?.iconSrc ?? `${SPRITE_BASE}m3_icon_star.webp`)}"
              alt="${escapeHtml(rf.lastCatch.speciesNameVi)}"
              width="40"
              height="40"
              draggable="false"
            />
            <div class="hs-mega-item-copy">
              <div class="hs-fish-catch-title-row">
                <strong class="hs-mega-item-name">${escapeHtml(rf.lastCatch.speciesNameVi)} · ${rf.lastCatch.weightKg.toFixed(2)} kg</strong>
                ${rf.lastCatch.isNewSpecies ? '<span class="hs-mega-pill is-gold">Loài Mới!</span>' : ''}
                ${rf.lastCatch.perfect ? '<span class="hs-mega-pill is-ok">Hoàn Hảo</span>' : ''}
              </div>
              <span class="hs-mega-item-sub">
                +${rf.lastCatch.rewardSickle} Sickle · +${rf.lastCatch.rewardXp} XP${
                  rf.lastCatch.bonusLootVi ? ` · ${escapeHtml(rf.lastCatch.bonusLootVi)}` : ''
                }
              </span>
            </div>
          </div>
        `;
      })()
    : '';

  const craftCardsHtml = FISHING_BAIT_ORDER.map((bid) => {
    const recipe = FISHING_BAIT_RECIPES[bid];
    const haveSickle = hud.sim.state.galleons >= recipe.costSickle;
    let allCropsOk = true;
    const ingChips = recipe.cropInputs
      .map((inp) => {
        const meta = getFarmItemMeta(inp.cropId);
        const have = hud.sim.getFarmItemCount(inp.cropId);
        const ok = sandbox || have >= inp.qty;
        if (!ok) allCropsOk = false;
        return `<span class="hs-mega-rew-chip ${ok ? 'is-ok' : 'is-lack'}">${escapeHtml(meta.name)} ${sandbox ? '∞' : have}/${inp.qty}</span>`;
      })
      .join('');
    const canCraft = sandbox || (haveSickle && allCropsOk);
    return `
      <article class="hs-mega-card hs-fish-craft-card">
        <div class="hs-mega-card-head">
          <div class="hs-fish-craft-head">
            <img src="${escapeHtml(recipe.iconSrc)}" alt="" width="28" height="28" draggable="false" />
            <strong class="hs-mega-card-title">${escapeHtml(recipe.nameVi)}</strong>
          </div>
          <span class="hs-mega-pill">×${recipe.yieldQty} mồi</span>
        </div>
        <p class="hs-mega-item-sub">${escapeHtml(recipe.descVi)}</p>
        <div class="hs-mega-reward-strip">
          <span class="hs-mega-rew-chip ${sandbox || haveSickle ? 'is-gold' : 'is-lack'}">${recipe.costSickle.toLocaleString('vi-VN')} Sickle</span>
          ${ingChips}
        </div>
        <div class="hs-mega-card-actions">
          <button
            type="button"
            class="hs-mega-btn ${canCraft ? 'is-green' : 'is-muted'}"
            data-fish-craft="${bid}"
            ${canCraft ? '' : 'disabled'}
          >
            Chế +${recipe.yieldQty} Mồi
          </button>
        </div>
      </article>
    `;
  }).join('');

  const milestonesHtml = FISHING_ALMANAC_MILESTONES.map((m) => {
    const claimed = rf.claimedAlmanacMilestones.includes(m.speciesTarget);
    const unlocked = sandbox || progress.discoveredCount >= m.speciesTarget;
    const canClaim = !claimed && unlocked;
    return `
      <div class="hs-mega-card hs-fish-ms-card ${claimed ? 'is-done' : canClaim ? 'is-ready' : ''}">
        <div class="hs-mega-item-copy">
          <strong class="hs-mega-item-name">${escapeHtml(m.titleVi)}</strong>
          <span class="hs-mega-item-sub">${escapeHtml(m.rewardLabelVi)}</span>
        </div>
        ${
          claimed
            ? `<span class="hs-mega-pill is-ok">✓ Đã nhận</span>`
            : `<button type="button" class="hs-mega-btn ${canClaim ? 'is-gold' : 'is-muted'}" data-fish-claim-ms="${m.speciesTarget}" ${canClaim ? '' : 'disabled'}>
                ${canClaim ? 'Mở Rương' : `${progress.discoveredCount}/${m.speciesTarget}`}
              </button>`
        }
      </div>
    `;
  }).join('');

  const almanacCardsHtml = biomeSpecies.map((sp) => {
    const entry = rf.almanac[sp.id];
    const discovered = Boolean(entry && entry.caughtCount > 0);
    return `
      <article class="hs-fish-almanac-card ${discovered ? `is-discovered is-rarity-${sp.rarity}` : 'is-locked'}">
        <div class="hs-fish-almanac-top">
          <img
            class="hs-fish-almanac-img"
            src="${escapeHtml(discovered ? sp.iconSrc : `${SPRITE_BASE}ui_lock.webp`)}"
            alt="${escapeHtml(discovered ? sp.nameVi : 'Chưa khám phá')}"
            width="34"
            height="34"
            draggable="false"
          />
          <span class="hs-mega-pill hs-fish-rarity-pill is-rarity-${sp.rarity}">${escapeHtml(sp.rarityLabelVi)}</span>
        </div>
        <strong class="hs-fish-almanac-name">${escapeHtml(discovered ? sp.nameVi : '??? Sinh vật ẩn mình')}</strong>
        ${
          discovered && entry
            ? `
              <div class="hs-fish-almanac-stats">
                <span>Kỷ lục: <strong>${entry.maxWeightKg.toFixed(2)} kg</strong></span>
                <span>Đã câu: <strong>${entry.caughtCount}</strong></span>
              </div>
              <p class="hs-fish-almanac-lore">${escapeHtml(sp.loreVi)}</p>
            `
            : `<p class="hs-fish-almanac-lore">Thử thả mồi tại ${escapeHtml(activeBiomeDef.nameVi)} để khám phá loài này.</p>`
        }
      </article>
    `;
  }).join('');

  const crabPotsHtml = crabPots
    .map((pot) => {
      const ready = Boolean(pot.baitId && nowMs >= pot.readyAtMs);
      const remMin = pot.baitId ? Math.max(1, Math.ceil((pot.readyAtMs - nowMs) / 60_000)) : 0;
      return `
        <div class="hs-mega-milestone-card">
          <div class="hs-mega-item-copy">
            <strong>Lồng Tôm #${pot.slotIndex + 1}</strong>
            <span class="hs-mega-item-sub">${
              !pot.baitId
                ? 'Trống · Thả 1 mồi thu sau 30p'
                : ready
                  ? 'Đầy ắp tôm hùm & sò ngọc!'
                  : `Đang ngâm sóng · còn ~${remMin} phút`
            }</span>
          </div>
          ${
            !pot.baitId
              ? `<button type="button" class="hs-mega-btn ${seaUnlocked ? 'is-paper' : 'is-muted'}" data-fish-deploy-pot="${pot.slotIndex}" ${seaUnlocked ? '' : 'disabled'}>Thả Lồng</button>`
              : ready
                ? `<button type="button" class="hs-mega-btn is-gold" data-fish-collect-pot="${pot.slotIndex}">Kéo Lồng</button>`
                : `<span class="hs-mega-pill">⏳ ${remMin}p</span>`
          }
        </div>
      `;
    })
    .join('');

  const beachcombsHtml = beachSpots
    .map((sp) => `
      <div class="hs-mega-milestone-card">
        <div class="hs-mega-item-copy">
          <strong>${escapeHtml(sp.labelVi)}</strong>
          <span class="hs-mega-item-sub">Bãi Cát Vàng (${sp.gx}, ${sp.gy})</span>
        </div>
        ${
          sp.collected
            ? `<span class="hs-mega-pill is-ok">✓ Đã nhặt</span>`
            : `<button type="button" class="hs-mega-btn ${seaUnlocked ? 'is-gold' : 'is-muted'}" data-fish-beachcomb="${escapeHtml(sp.id)}" ${seaUnlocked ? '' : 'disabled'}>Nhặt Ngay</button>`
        }
      </div>
    `)
    .join('');

  return `
    <div class="hs-mega-panel hs-fish-panel" data-fish-phase="${session ? session.phase : 'idle'}">
      <header class="hs-mega-hero hs-fish-hero">
        <img
          class="hs-mega-hero-img"
          src="${escapeHtml(activeBiomeDef.iconSrc)}"
          alt="${escapeHtml(activeBiomeDef.nameVi)}"
          width="58"
          height="58"
          draggable="false"
        />
        <div class="hs-mega-hero-copy">
          <div class="hs-mega-hero-top-row">
            <h3 class="hs-mega-hero-title">Đại Bến Câu Ao · Hồ Sen · Biển Cornish</h3>
            <span class="hs-mega-pill is-gold">Tuyển tập ${progress.discoveredCount}/${progress.totalSpecies} loài</span>
          </div>
          <p class="hs-mega-hero-sub">
            Chuyển tự do giữa 3 thủy vực Ao Sông, Hồ Sen Ngọc &amp; Vịnh Biển Cornish — săn 24 loài thủy sản, kéo Lồng Tôm Hùm &amp; nhặt Vỏ Sò bãi cát!
          </p>
        </div>
      </header>

      <section class="hs-mega-card hs-fish-dock-card" aria-label="Khu vực thả câu">
        <div class="hs-fish-bait-row">${biomeTabsHtml}</div>
        <div class="hs-fish-bait-row">${baitPillsHtml}</div>
        ${dockStageHtml}
        ${statusNotice ? `<div class="hs-fish-status-notice" role="status">${escapeHtml(statusNotice)}</div>` : ''}
        ${lastCatchHtml}
      </section>

      <section class="hs-mega-section" aria-label="Lồng Bắt Tôm Hùm & Nhặt Vỏ Sò Bãi Biển">
        <div class="hs-mega-sec-head">
          <h4 class="hs-mega-sec-title">Lồng Tôm Hùm Vịnh Cornish &amp; Báu Vật Bãi Cát</h4>
          <span class="hs-mega-pill">${seaUnlocked ? `Đã kéo: ${rf.crabPotsCollected ?? 0} · Vỏ sò: ${rf.beachcombsCollected ?? 0}` : 'Mở Vịnh Biển Cấp 25'}</span>
        </div>
        <div class="hs-mega-grid-2">${crabPotsHtml}</div>
        <div class="hs-mega-grid-2">${beachcombsHtml}</div>
      </section>

      <section class="hs-mega-section" aria-label="Chế mồi câu phép thuật">
        <div class="hs-mega-sec-head">
          <h4 class="hs-mega-sec-title">Bàn Chế Mồi Câu Phép Thuật</h4>
          <span class="hs-mega-pill">3 bậc mồi</span>
        </div>
        <div class="hs-mega-grid-3">${craftCardsHtml}</div>
      </section>

      <section class="hs-mega-section" aria-label="Tuyển tập sinh vật thủy sinh">
        <div class="hs-mega-sec-head">
          <h4 class="hs-mega-sec-title">Tuyển Tập ${escapeHtml(activeBiomeDef.nameVi)} (Tổng ${progress.completionPct}%)</h4>
          <span class="hs-mega-pill">Tổng câu: ${rf.totalCatches} · Hoàn hảo: ${rf.perfectCatches}</span>
        </div>
        <div class="hs-mega-grid-2">${milestonesHtml}</div>
        <div class="hs-fish-almanac-grid">${almanacCardsHtml}</div>
      </section>
    </div>
  `;
}

function startFishingRafLoop(box: HTMLElement, hud: GameHUD, rerender: () => void): void {
  if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') return;
  stopFishingRaf(box);
  const rt = getRuntime(box);

  const step = () => {
    const dlg = box.closest('dialog') as HTMLDialogElement | null;
    if (!box.isConnected || !box.querySelector('.hs-fish-panel') || (dlg && !dlg.open)) {
      rt.rafId = 0;
      return;
    }
    const rf = ensureRiverFishingState(hud.sim);
    const session = rf.activeSession;
    if (!session) {
      rt.rafId = 0;
      return;
    }

    const now = Date.now();
    const prevPhase = session.phase;
    const adv = advanceFishingSession(hud.sim, now);
    if (adv.phase === 'escaped') {
      rt.rafId = 0;
      rt.lastStatusMsg = adv.msg;
      rerender();
      return;
    }
    if (adv.phase !== prevPhase) {
      rt.rafId = 0;
      rt.lastStatusMsg = adv.msg;
      rerender();
      return;
    }

    if (session.phase === 'nibbling') {
      const pos = computeTensionBarPosition(session, now);
      const needle = box.querySelector<HTMLElement>('[data-fish-needle]');
      if (needle) {
        needle.style.left = `${pos.toFixed(1)}%`;
      }
      const track = box.querySelector<HTMLElement>('.hs-fish-tension-track');
      if (track) {
        track.setAttribute('aria-valuenow', String(Math.round(pos)));
      }
      const timerEl = box.querySelector<HTMLElement>('[data-fish-bite-timer]');
      if (timerEl) {
        timerEl.textContent = `${Math.max(0, Math.ceil((session.biteExpiresAtMs - now) / 1000))}s`;
      }
    }

    rt.rafId = window.requestAnimationFrame(step);
  };

  rt.rafId = window.requestAnimationFrame(step);
}

export function bindRiverFishingEvents(
  box: HTMLElement,
  hud: GameHUD,
  rerender: () => void
): void {
  const rt = getRuntime(box);

  box.querySelectorAll<HTMLButtonElement>('[data-fish-select-bait]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bid = btn.dataset.fishSelectBait as FishingBaitId | undefined;
      if (!bid || !(bid in FISHING_BAIT_RECIPES)) return;
      rt.selectedBait = bid;
      rt.lastStatusMsg = undefined;
      rerender();
    });
  });

  box.querySelector<HTMLButtonElement>('[data-fish-cast]')?.addEventListener('click', () => {
    const res = castFishingLine(hud.sim, rt.selectedBait);
    rt.lastStatusMsg = res.msg;
    if (!res.ok) hud.showToast(res.msg, '💧');
    hud.refreshHeader();
    rerender();
  });

  box.querySelector<HTMLButtonElement>('[data-fish-reel]')?.addEventListener('click', () => {
    stopFishingRaf(box);
    const res = reelInFishingLine(hud.sim);
    rt.lastStatusMsg = res.msg;
    if (!res.caught) hud.showToast(res.msg, '💧');
    hud.refreshHeader();
    rerender();
  });

  box.querySelectorAll<HTMLButtonElement>('[data-fish-craft]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bid = btn.dataset.fishCraft as FishingBaitId | undefined;
      if (!bid || !(bid in FISHING_BAIT_RECIPES)) return;
      const res = craftFishingBait(hud.sim, bid, 1);
      rt.lastStatusMsg = res.msg;
      if (res.ok) rt.selectedBait = bid;
      else hud.showToast(res.msg, '🌿');
      hud.refreshHeader();
      rerender();
    });
  });

  box.querySelectorAll<HTMLButtonElement>('[data-fish-select-biome]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bId = btn.dataset.fishSelectBiome as FishingBiomeId | undefined;
      if (!bId || !(bId in FISHING_BIOMES)) return;
      const res = setActiveFishingBiome(hud.sim, bId);
      rt.lastStatusMsg = res.msg;
      if (!res.ok) hud.showToast(res.msg, '🌊');
      rerender();
    });
  });

  box.querySelectorAll<HTMLButtonElement>('[data-fish-deploy-pot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.fishDeployPot);
      if (!Number.isInteger(idx)) return;
      const res = deployCrabPot(hud.sim, idx, rt.selectedBait);
      rt.lastStatusMsg = res.msg;
      if (!res.ok) hud.showToast(res.msg, '🦞');
      hud.refreshHeader();
      rerender();
    });
  });

  box.querySelectorAll<HTMLButtonElement>('[data-fish-collect-pot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.fishCollectPot);
      if (!Number.isInteger(idx)) return;
      const res = collectCrabPot(hud.sim, idx);
      rt.lastStatusMsg = res.msg;
      if (!res.ok) hud.showToast(res.msg, '🦞');
      hud.refreshHeader();
      rerender();
    });
  });

  box.querySelectorAll<HTMLButtonElement>('[data-fish-beachcomb]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const spotId = btn.dataset.fishBeachcomb;
      if (!spotId) return;
      const res = collectBeachcombSpot(hud.sim, spotId);
      rt.lastStatusMsg = res.msg;
      if (!res.ok) hud.showToast(res.msg, '🐚');
      hud.refreshHeader();
      rerender();
    });
  });

  box.querySelectorAll<HTMLButtonElement>('[data-fish-claim-ms]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.fishClaimMs);
      if (target !== 4 && target !== 8 && target !== 16 && target !== 24) return;
      const res = claimFishingAlmanacMilestone(hud.sim, target);
      rt.lastStatusMsg = res.msg;
      if (!res.ok) hud.showToast(res.msg, '🏆');
      hud.refreshHeader();
      rerender();
    });
  });

  const rf = ensureRiverFishingState(hud.sim);
  if (rf.activeSession) {
    startFishingRafLoop(box, hud, rerender);
  } else {
    stopFishingRaf(box);
  }
}

export function openRiverFishingModal(
  hud: GameHUD,
  dialogEl?: HTMLDialogElement | null,
  initialBiome?: FishingBiomeId
): boolean {
  const dlg =
    dialogEl ?? (hud.root.querySelector(`#${RIVER_FISHING_DIALOG_ID}`) as HTMLDialogElement | null);
  const box =
    (dlg?.querySelector(`#${RIVER_FISHING_CONTENT_ID}`) as HTMLElement | null) ??
    (hud.root.querySelector(`#${RIVER_FISHING_CONTENT_ID}`) as HTMLElement | null);
  if (!dlg || !box) return false;

  if (initialBiome && isFishingBiomeUnlocked(hud.sim, initialBiome)) {
    setActiveFishingBiome(hud.sim, initialBiome);
  }

  const rt = getRuntime(box);

  const rerender = () => {
    box.innerHTML = renderRiverFishingHtml(hud, rt.selectedBait, Date.now(), rt.lastStatusMsg);
    bindRiverFishingEvents(box, hud, rerender);
  };
  rerender();

  if (!dlg.dataset.fishingCloseBound) {
    dlg.dataset.fishingCloseBound = '1';
    dlg.addEventListener('close', () => {
      if (dlg.open) return;
      stopFishingRaf(box);
      cancelFishingSession(hud.sim);
      hud.refreshHeader();
    });
  }

  if (!dlg.open) {
    dlg.showModal();
  }
  return true;
}
