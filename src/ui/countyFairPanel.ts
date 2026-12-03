import {
  formatDurationCountdownVi,
  getFarmItemMeta,
} from '../data/catalog';
import {
  COUNTY_FAIR_RIBBON_MILESTONES,
  COUNTY_FAIR_STAMP_MILESTONES,
  getMultitaskDailyStatus,
} from '../sim/hayDay2026Depth';
import { secondsToVietnamMidnight } from '../sim/neighborSocial';
import type { FarmItemId } from '../types/game';
import type { GameHUD } from './hud';
import { escapeHtml } from './hudShared';

const MAX_DAILY_RIBBONS_TRACK = 300;
const CALENDAR_DAYS: readonly number[] = [1, 2, 3, 4, 5, 6, 7];

export function getCountyFairReadyBadgeCount(hud: GameHUD, nowMs = Date.now()): number {
  const cf = hud.sim.ensureCountyFair(nowMs);
  const board = hud.sim.ensureMultitaskBoard(nowMs);
  const sandbox = Boolean(hud.sim.state.sandboxMode);

  let count = 0;
  for (const b of cf.baskets) {
    if (!b.fulfilled && (sandbox || hud.sim.getFarmItemCount(b.itemId) >= b.qty)) {
      count += 1;
    }
  }
  for (const m of COUNTY_FAIR_RIBBON_MILESTONES) {
    if (!cf.claimedRibbonTiers.includes(m.tier) && (sandbox || cf.dailyRibbons >= m.ribbonsRequired)) {
      count += 1;
    }
  }
  for (const s of COUNTY_FAIR_STAMP_MILESTONES) {
    if (!cf.claimedStampMilestones.includes(s.dayTarget) && (sandbox || cf.calendarStamps >= s.dayTarget)) {
      count += 1;
    }
  }
  const mtStatus = getMultitaskDailyStatus(board, sandbox);
  let readyMt = 0;
  for (const slot of board.slots) {
    const isTrashed = Boolean(slot.trashedUntilAt && slot.trashedUntilAt > nowMs);
    if (!isTrashed && (sandbox || slot.progress >= slot.target)) {
      readyMt += 1;
    }
  }
  count += sandbox ? readyMt : Math.min(readyMt, mtStatus.dailyRemaining);
  return count;
}

export function renderCountyFairAndMultitaskHtml(hud: GameHUD, nowMs = Date.now()): string {
  const cf = hud.sim.ensureCountyFair(nowMs);
  const board = hud.sim.ensureMultitaskBoard(nowMs);
  const sandbox = Boolean(hud.sim.state.sandboxMode);

  const ribbons = Math.max(0, Math.floor(cf.dailyRibbons ?? 0));
  const ribbonPct = Math.min(100, Math.round((ribbons / MAX_DAILY_RIBBONS_TRACK) * 100));
  const stampedToday = cf.dailyStampedDayKey === cf.dayKey;

  const ribbonMilestonesHtml = COUNTY_FAIR_RIBBON_MILESTONES.map((m) => {
    const claimed = cf.claimedRibbonTiers.includes(m.tier);
    const unlocked = sandbox || ribbons >= m.ribbonsRequired;
    const canClaim = !claimed && unlocked;
    const stateCls = claimed ? 'is-claimed' : canClaim ? 'is-ready' : 'is-locked';
    const ctaText = claimed ? '✓ Đã nhận' : canClaim ? '🎁 Nhận' : `🔒 ${m.ribbonsRequired} 🎀`;
    return `
      <button
        type="button"
        class="hs-cf-ms-pill ${stateCls}"
        data-cf-claim-ribbon="${m.tier}"
        ${canClaim ? '' : 'disabled'}
        title="${escapeHtml(m.labelVi)}: ${escapeHtml(m.rewardLabelVi)}"
      >
        <span class="hs-cf-ms-tier">${m.ribbonsRequired} 🎀 Ruy-băng</span>
        <span class="hs-cf-ms-rew">${escapeHtml(m.rewardLabelVi)}</span>
        <span class="hs-cf-ms-cta">${ctaText}</span>
      </button>
    `;
  }).join('');

  const basketsHtml = cf.baskets
    .map((basket) => {
      const meta = getFarmItemMeta(basket.itemId);
      const have = hud.sim.getFarmItemCount(basket.itemId);
      const canDeliver = !basket.fulfilled && (sandbox || have >= basket.qty);
      const stockText = sandbox ? `∞/${basket.qty}` : `${have}/${basket.qty}`;

      const actionHtml = basket.fulfilled
        ? `<span class="hs-cf-done-pill">✓ Đã giao xong</span>`
        : canDeliver
          ? `<button type="button" class="hs-cf-btn is-green" data-cf-fulfill-basket="${escapeHtml(basket.id)}">🎁 Giao Giỏ</button>`
          : `<button type="button" class="hs-cf-btn is-paper" data-cf-find-item="${escapeHtml(basket.itemId)}" title="Đi tới ruộng hoặc xưởng sản xuất ${escapeHtml(meta.name)}">→ Tìm nguồn</button>`;

      return `
        <article class="hs-cf-basket-card ${basket.fulfilled ? 'is-done' : canDeliver ? 'is-ready' : ''}">
          <div class="hs-cf-basket-head">
            <span class="hs-cf-basket-title">${escapeHtml(basket.titleVi)}</span>
            <span class="hs-cf-ribbon-tag">+${basket.rewardRibbons} 🎀</span>
          </div>
          <div class="hs-cf-basket-item">
            <img src="${meta.iconSrc}" alt="${escapeHtml(meta.name)}" class="hs-cf-basket-img" draggable="false" />
            <div class="hs-cf-basket-meta">
              <div class="hs-cf-basket-name">${escapeHtml(meta.name)}</div>
              <div class="hs-cf-basket-stock ${canDeliver || basket.fulfilled ? 'is-ok' : 'is-lack'}">Kho: ${stockText}</div>
            </div>
          </div>
          <div class="hs-cf-rew-row">
            <span class="hs-cf-rew-chip">+🪙${basket.rewardSickle} Sickle</span>
            <span class="hs-cf-rew-chip">+⭐${basket.rewardXp}</span>
          </div>
          <div class="hs-cf-basket-cta">${actionHtml}</div>
        </article>
      `;
    })
    .join('');

  const stampCellsHtml = CALENDAR_DAYS.map((dayNum) => {
    const stamped = dayNum <= cf.calendarStamps;
    const isNext = !stamped && dayNum === cf.calendarStamps + 1;
    const isMilestone = dayNum === 3 || dayNum === 5 || dayNum === 7;
    return `
      <div class="hs-cf-stamp-cell ${stamped ? 'is-stamped' : ''} ${isNext ? 'is-next' : ''} ${isMilestone ? 'is-milestone' : ''}" role="listitem">
        <span class="hs-cf-stamp-day">Ngày ${dayNum}</span>
        <span class="hs-cf-stamp-mark" aria-hidden="true">${stamped ? '✓' : isMilestone ? '🎁' : '·'}</span>
      </div>
    `;
  }).join('');

  const stampMilestonesHtml = COUNTY_FAIR_STAMP_MILESTONES.map((sm) => {
    const claimed = cf.claimedStampMilestones.includes(sm.dayTarget);
    const canClaim = !claimed && (sandbox || cf.calendarStamps >= sm.dayTarget);
    const stateCls = claimed ? 'is-claimed' : canClaim ? 'is-ready' : 'is-locked';
    return `
      <div class="hs-cf-stamp-chest ${stateCls}">
        <div class="hs-cf-stamp-chest-info">
          <div class="hs-cf-stamp-chest-title">🏆 Mốc Ngày ${sm.dayTarget}</div>
          <div class="hs-cf-stamp-chest-rew">${escapeHtml(sm.rewardLabelVi)}</div>
        </div>
        ${
          claimed
            ? `<span class="hs-cf-done-pill">✓ Đã mở</span>`
            : `<button type="button" class="hs-cf-btn ${canClaim ? 'is-gold' : 'is-muted'}" data-cf-claim-stamp="${sm.dayTarget}" ${canClaim ? '' : 'disabled'}>${canClaim ? '🎁 Mở rương' : `🔒 ${cf.calendarStamps}/${sm.dayTarget}`}</button>`
        }
      </div>
    `;
  }).join('');

  const mtStatus = getMultitaskDailyStatus(board, sandbox);
  const activeMultitaskCount = board.slots.filter(
    (s) => !(s.trashedUntilAt && s.trashedUntilAt > nowMs)
  ).length;
  const rawReadyMultitaskCount = board.slots.filter((s) => {
    const trashed = Boolean(s.trashedUntilAt && s.trashedUntilAt > nowMs);
    return !trashed && (sandbox || s.progress >= s.target);
  }).length;
  const readyMultitaskCount = sandbox
    ? rawReadyMultitaskCount
    : Math.min(rawReadyMultitaskCount, mtStatus.dailyRemaining);

  const multitaskCardsHtml = board.slots
    .map((slot) => {
      const isTrashed = Boolean(slot.trashedUntilAt && slot.trashedUntilAt > nowMs);
      if (isTrashed) {
        const leftSec = Math.max(1, Math.ceil((slot.trashedUntilAt! - nowMs) / 1000));
        return `
          <article class="hs-mt-card is-trashed" data-mt-slot="${slot.slotIndex}">
            <div class="hs-mt-head">
              <span class="hs-mt-slot-tag">Ô #${slot.slotIndex + 1}</span>
              <span class="hs-mt-cd-pill">⏳ <span data-mt-trash-end="${slot.trashedUntilAt}">${formatDurationCountdownVi(leftSec)}</span></span>
            </div>
            <div class="hs-mt-trashed-copy">
              <strong>Đang đổi việc…</strong>
              <span>🧹 Miễn phí · 5p</span>
            </div>
          </article>
        `;
      }

      const done = sandbox || slot.progress >= slot.target;
      const pct = Math.min(100, Math.round((slot.progress / Math.max(1, slot.target)) * 100));
      return `
        <article class="hs-mt-card ${done ? 'is-ready' : ''}" data-mt-slot="${slot.slotIndex}">
          <div class="hs-mt-head">
            <span class="hs-mt-slot-tag">Ô #${slot.slotIndex + 1}</span>
            <span class="hs-mt-prog-num ${done ? 'is-done' : ''}">${Math.min(slot.progress, slot.target)}/${slot.target}</span>
          </div>
          <div class="hs-mt-title">${slot.emoji} ${escapeHtml(slot.titleVi)}</div>
          <div class="hs-mt-bar" role="progressbar" aria-label="${escapeHtml(slot.titleVi)}" aria-valuemin="0" aria-valuemax="${slot.target}" aria-valuenow="${Math.min(slot.progress, slot.target)}">
            <div class="hs-mt-bar-fill ${done ? 'is-done' : ''}" style="width:${pct}%"></div>
          </div>
          <div class="hs-cf-rew-row">
            <span class="hs-cf-rew-chip is-ribbon">+${slot.rewardRibbons} 🎀 Ruy-băng</span>
            <span class="hs-cf-rew-chip">+🪙${slot.rewardSickle}</span>
            <span class="hs-cf-rew-chip">+⭐${slot.rewardXp}</span>
          </div>
          <div class="hs-mt-actions">
            ${
              mtStatus.limitReached
                ? `<span class="hs-mt-running-pill">⏳ Hẹn 00:00</span>`
                : `${
                    done
                      ? `<button type="button" class="hs-cf-btn is-green" data-mt-claim-slot="${slot.slotIndex}">🎁 Nhận</button>`
                      : `<span class="hs-mt-running-pill">Đang chạy song song</span>`
                  }
            <button
              type="button"
              class="hs-cf-btn is-trash"
              data-mt-trash-slot="${slot.slotIndex}"
              title="Đổi miễn phí nhiệm vụ này — việc mới về sau 5 phút"
            >🧹 Đổi (5p)</button>`
            }
          </div>
        </article>
      `;
    })
    .join('');

  return `
    <section class="hs-cf-panel" data-cf-panel="1" aria-label="Hội Chợ Ruy-Băng &amp; Sự Kiện Đa Nhiệm">
      <div class="hs-cf-card">
        <div class="hs-cf-header">
          <div class="hs-cf-header-copy">
            <h3 class="hs-cf-title">🏆 Hội Chợ Ruy-Băng Hàng Ngày</h3>
            <div class="hs-cf-sub hs-glance-strip" title="Giao giỏ hàng và làm việc Đa Nhiệm để tích Ruy-băng mở 3 rương mỗi ngày">
              <span class="hs-glance-chip is-gold">🎀 Ruy-băng hôm nay ${ribbons}/${MAX_DAILY_RIBBONS_TRACK}</span>
              <span class="hs-glance-chip ${stampedToday ? 'is-ok' : ''}">📅 Tem 7 ngày ${cf.calendarStamps}/7</span>
            </div>
          </div>
          <div class="hs-cf-ribbon-counter">
            <strong class="hs-cf-ribbon-val">${ribbons}/${MAX_DAILY_RIBBONS_TRACK}</strong>
            <span class="hs-cf-ribbon-unit">Ruy-băng</span>
          </div>
        </div>

        <div class="hs-cf-progress-wrap">
          <div class="hs-cf-progress-bar" role="progressbar" aria-label="Tiến độ Ruy-băng Hội Chợ" aria-valuemin="0" aria-valuemax="${MAX_DAILY_RIBBONS_TRACK}" aria-valuenow="${Math.min(ribbons, MAX_DAILY_RIBBONS_TRACK)}">
            <div class="hs-cf-progress-fill" style="width:${ribbonPct}%"></div>
          </div>
          <div class="hs-cf-scale-ticks">
            <span>0</span>
            <span>100</span>
            <span>200</span>
            <span>300</span>
          </div>
        </div>

        <div class="hs-cf-milestones">${ribbonMilestonesHtml}</div>

        <div class="hs-cf-subhead">
          <span>📦 3 Giỏ Hôm Nay</span>
          <span class="hs-cf-stamp-status ${stampedToday ? 'is-ok' : ''}" title="Giao ít nhất 1 giỏ mỗi ngày để đóng dấu lịch 7 ngày">${stampedToday ? `✓ Tem ${cf.calendarStamps}/7` : '📌 +1 giỏ → 1 tem'}</span>
        </div>
        <div class="hs-cf-basket-grid">${basketsHtml}</div>

        <div class="hs-cf-subhead">
          <span>📅 Tem 7 Ngày (${cf.calendarStamps}/7)</span>
          <span class="hs-cf-stamp-hint">🎁 Ngày 3 · 5 · 7</span>
        </div>
        <div class="hs-cf-stamp-strip" role="list" aria-label="Lịch đóng dấu 7 ngày Hội Chợ">${stampCellsHtml}</div>
        <div class="hs-cf-stamp-chests">${stampMilestonesHtml}</div>
      </div>

      <div class="hs-cf-card hs-mt-section">
        <div class="hs-cf-header">
          <div class="hs-cf-header-copy">
            <h3 class="hs-cf-title">⭐ Bảng Sự Kiện Đa Nhiệm (4 Ô)</h3>
            <div class="hs-cf-sub hs-glance-strip" title="Tối đa ${mtStatus.dailyLimit} việc Đa Nhiệm/ngày (làm mới lúc 00:00 giờ VN) · Đổi việc miễn phí mỗi 5 phút">
              <span class="hs-glance-chip ${mtStatus.limitReached ? 'is-gold' : 'is-ok'}">⭐ Hôm nay ${sandbox ? '∞' : `${mtStatus.dailyClaimed}/${mtStatus.dailyLimit}`}</span>
              <span class="hs-glance-chip">⚡ ${activeMultitaskCount}/4 ô</span>
            </div>
          </div>
          <span class="hs-cf-badge-pill ${readyMultitaskCount > 0 ? 'is-ready' : ''}">
            ${mtStatus.limitReached ? `⏳ 00:00` : readyMultitaskCount > 0 ? `🎁 ${readyMultitaskCount} sẵn sàng` : `Tổng xong: ${board.completedCount}`}
          </span>
        </div>
        ${
          mtStatus.limitReached
            ? `<div class="quest-card-mini" style="margin-bottom:8px;padding:8px 10px;font-size:12px;font-weight:700;color:var(--ink);">⏳ Đã hoàn thành đủ ${mtStatus.dailyLimit}/${mtStatus.dailyLimit} việc Đa Nhiệm hôm nay · Làm mới sau ${formatDurationCountdownVi(secondsToVietnamMidnight(nowMs))}</div>`
            : ''
        }
        <div class="hs-mt-grid">${multitaskCardsHtml}</div>
      </div>
    </section>
  `;
}

export function renderRiverBoatForecastHtml(hud: GameHUD, nowMs = Date.now()): {
  earlyBirdBannerHtml: string;
  forecastSectionHtml: string;
} {
  const forecast = hud.sim.getRiverBoatForecastInfo(nowMs);
  const sandbox = Boolean(hud.sim.state.sandboxMode);
  const earlyBirdEndMs = forecast.boatArrivedAt + forecast.earlyBirdWindowSec * 1000;

  const earlyBirdBannerHtml = forecast.earlyBirdActive
    ? `
      <div class="hs-boat-early-pill is-active">
        <span>⚡ Xuất Bến Sớm (${escapeHtml(forecast.earlyBirdBonusLabelVi)})</span>
        <strong class="hs-boat-early-cd">⏳ <span data-boat-early-end="${earlyBirdEndMs}">${formatDurationCountdownVi(forecast.earlyBirdLeftSec)}</span></strong>
      </div>
    `
    : `
      <div class="hs-boat-early-pill is-expired" title="Đã qua khung Xuất Bến Sớm 2 giờ — chuyến kế tiếp sẽ mở lại thưởng +30% Sickle và +1 Phân Ủ">
        <span>⏳ Hết khung 2h · Chuyến sau: +30% 🪙 +1 🌿</span>
      </div>
    `;

  const previewItemsHtml = forecast.nextCargoPreview
    .map((item) => {
      const ok = sandbox || item.haveInBarn >= item.qtyRequired;
      return `
        <div class="hs-boat-forecast-item ${ok ? 'is-ok' : ''}">
          <img src="${item.iconSrc}" alt="${escapeHtml(item.nameVi)}" class="hs-boat-forecast-img" draggable="false" />
          <div class="hs-boat-forecast-copy">
            <div class="hs-boat-forecast-name">${escapeHtml(item.nameVi)} ×${item.qtyRequired}</div>
            <div class="hs-boat-forecast-stock ${ok ? 'is-ok' : 'is-short'}">
              Kho: ${sandbox ? '∞' : item.haveInBarn}/${item.qtyRequired}
            </div>
          </div>
          ${
            ok
              ? `<span class="hs-boat-forecast-ok">✓ Đủ</span>`
              : `<button type="button" class="brass-btn hs-boat-prep-btn" data-jump-cargo-item="${escapeHtml(item.farmItemId)}" title="Chuẩn bị trước ${escapeHtml(item.nameVi)} cho chuyến tàu sau">→ Chuẩn bị</button>`
          }
        </div>
      `;
    })
    .join('');

  const forecastSectionHtml = `
    <section class="hs-boat-forecast-card" aria-label="Dự báo hàng chuyến tàu kế tiếp">
      <div class="hs-boat-forecast-head">
        <strong class="hs-boat-forecast-title">🗺️ Dự Báo Tàu #${forecast.nextTrainIndex}</strong>
        <span class="hs-boat-forecast-sub" title="Chuẩn bị sẵn hàng trong Kho Đỏ để ăn trọn thưởng Xuất Bến Sớm (+30% Sickle và +1 Phân Ủ)">⚡ Gom sớm → +30% 🪙 +1 🌿</span>
      </div>
      <div class="hs-boat-forecast-grid">${previewItemsHtml}</div>
    </section>
  `;

  return { earlyBirdBannerHtml, forecastSectionHtml };
}

export function handleCountyFairPanelClick(
  btn: HTMLButtonElement,
  hud: GameHUD,
  rerender: () => void
): boolean {
  if (btn.dataset.cfFulfillBasket) {
    const res = hud.sim.fulfillCountyFairBasket(btn.dataset.cfFulfillBasket);
    if (!res.ok) hud.showToast(res.msg, '📦');
    rerender();
    hud.refreshHeader();
    hud.refreshHarvestFeastBadges();
    return true;
  }
  if (btn.dataset.cfFindItem) {
    const itemId = btn.dataset.cfFindItem as FarmItemId;
    (hud.root.querySelector('#harvestFeastDialog') as HTMLDialogElement | null)?.close();
    (hud.root.querySelector('#workshopDialog') as HTMLDialogElement | null)?.close();
    hud.jumpToMissingFarmItem(itemId);
    return true;
  }
  if (btn.dataset.cfClaimRibbon) {
    const tier = Number(btn.dataset.cfClaimRibbon);
    if (tier === 100 || tier === 200 || tier === 300) {
      const res = hud.sim.claimCountyFairRibbonMilestone(tier);
      if (!res.ok) hud.showToast(res.msg, '🎁');
      rerender();
      hud.refreshHeader();
      hud.refreshHarvestFeastBadges();
    }
    return true;
  }
  if (btn.dataset.cfClaimStamp) {
    const dayTarget = Number(btn.dataset.cfClaimStamp);
    if (dayTarget === 3 || dayTarget === 5 || dayTarget === 7) {
      const res = hud.sim.claimCountyFairStampMilestone(dayTarget);
      if (!res.ok) hud.showToast(res.msg, '🏆');
      rerender();
      hud.refreshHeader();
      hud.refreshHarvestFeastBadges();
    }
    return true;
  }
  if (btn.dataset.mtClaimSlot !== undefined) {
    const idx = Number(btn.dataset.mtClaimSlot);
    if (Number.isInteger(idx)) {
      const res = hud.sim.claimMultitaskSlot(idx);
      if (!res.ok) hud.showToast(res.msg, '⭐');
      rerender();
      hud.refreshHeader();
      hud.refreshHarvestFeastBadges();
    }
    return true;
  }
  if (btn.dataset.mtTrashSlot !== undefined) {
    const idx = Number(btn.dataset.mtTrashSlot);
    if (Number.isInteger(idx)) {
      const res = hud.sim.trashMultitaskSlot(idx);
      if (!res.ok) hud.showToast(res.msg, '🧹');
      rerender();
      hud.refreshHarvestFeastBadges();
    }
    return true;
  }
  return false;
}

export function bindCountyFairAndMultitaskListeners(
  container: HTMLElement,
  hud: GameHUD,
  rerender: () => void
): void {
  if (typeof container.querySelectorAll !== 'function') return;
  container
    .querySelectorAll<HTMLButtonElement>(
      '[data-cf-fulfill-basket], [data-cf-find-item], [data-cf-claim-ribbon], [data-cf-claim-stamp], [data-mt-claim-slot], [data-mt-trash-slot]'
    )
    .forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        handleCountyFairPanelClick(btn, hud, rerender);
      });
    });
}

export function updateCountyFairLiveTimers(
  box: HTMLElement,
  hud: GameHUD,
  nowMs = Date.now()
): boolean {
  if (hud.sim.tickMultitaskBoard(nowMs)) {
    return true;
  }
  let needsFullRerender = false;
  box.querySelectorAll<HTMLElement>('[data-mt-trash-end]').forEach((el) => {
    const endMs = Number(el.dataset.mtTrashEnd);
    if (!Number.isFinite(endMs)) return;
    const leftSec = Math.max(0, Math.ceil((endMs - nowMs) / 1000));
    el.textContent = formatDurationCountdownVi(leftSec);
    if (leftSec <= 0) {
      needsFullRerender = true;
    }
  });
  return needsFullRerender;
}

export function updateCountyFairAndBoatLiveTimers(
  box: HTMLElement,
  hud: GameHUD,
  nowMs = Date.now()
): boolean {
  let needsFullRerender = false;
  if (hud.activeWorkshopTab === 'market') {
    return updateCountyFairLiveTimers(box, hud, nowMs);
  } else if (hud.activeWorkshopTab === 'cargo') {
    box.querySelectorAll<HTMLElement>('[data-boat-early-end]').forEach((el) => {
      const endMs = Number(el.dataset.boatEarlyEnd);
      if (!Number.isFinite(endMs)) return;
      const leftSec = Math.max(0, Math.ceil((endMs - nowMs) / 1000));
      el.textContent = formatDurationCountdownVi(leftSec);
      if (leftSec <= 0) {
        needsFullRerender = true;
      }
    });
  }
  return needsFullRerender;
}
