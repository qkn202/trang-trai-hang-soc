import { formatDurationCountdownVi, getFarmItemMeta } from '../data/catalog';
import {
  callHogwartsExpressEarly,
  dispatchHogwartsExpress,
  ensureHogwartsExpressState,
  EXPRESS_EARLY_CALL_SAND_COST,
  EXPRESS_MAX_HELP_PER_TRAIN,
  getHogwartsExpressTreasurePreview,
  loadExpressCrate,
  requestExpressCrateHelp,
  tickHogwartsExpress,
} from '../sim/hogwartsExpressEngine';
import type { GameHUD } from './hud';
import { escapeHtml } from './hudShared';

export const HOGWARTS_EXPRESS_DIALOG_ID = 'hogwartsExpressDialog';
export const HOGWARTS_EXPRESS_CONTENT_ID = 'hogwartsExpressDialogContent';

const SPRITE_BASE = '/game/trang-trai-hang-soc/sprites/';
const liveTimerByBox = new WeakMap<HTMLElement, number>();

export function renderHogwartsExpressHtml(hud: GameHUD, nowMs = Date.now()): string {
  const exp = ensureHogwartsExpressState(hud.sim, nowMs);
  const sandbox = Boolean(hud.sim.state.sandboxMode);
  const remainSec = Math.max(0, Math.ceil((exp.phaseEndsAt - nowMs) / 1000));
  const treasure = getHogwartsExpressTreasurePreview(hud.sim.state.level, exp.trainNumber);
  const loadedCount = exp.crates.filter((c) => c.loaded).length;
  const allLoaded = loadedCount >= exp.crates.length;
  const helpUsed = Math.max(
    exp.helpRequestsUsedThisTrain,
    exp.crates.filter((c) => c.helpRequested).length
  );

  const cratesHtml = exp.crates
    .map((crate) => {
      const meta = getFarmItemMeta(crate.itemId);
      const have = hud.sim.getFarmItemCount(crate.itemId);
      const enough = sandbox || have >= crate.qty;
      const stockLabel = sandbox ? `∞/${crate.qty}` : `${have}/${crate.qty}`;
      const canAskHelp = !crate.loaded && !crate.helpRequested && helpUsed < EXPRESS_MAX_HELP_PER_TRAIN;

      const statusBadge = crate.loaded
        ? crate.helpFulfilled
          ? `<span class="hs-mega-pill is-ok">✓ ${escapeHtml(crate.helperName ?? 'Hàng Xóm')} đóng hộ</span>`
          : `<span class="hs-mega-pill is-ok">✓ Đã xếp xong</span>`
        : crate.helpRequested
          ? `<span class="hs-mega-pill is-gold">Đã gọi Bạn Bè hỗ trợ</span>`
          : `<span class="hs-mega-pill">Toa #${crate.index + 1}</span>`;

      const actionHtml = crate.loaded
        ? `<div class="hs-mega-done-banner">✓ Kiện hàng đã niêm phong an toàn</div>`
        : `
          <div class="hs-mega-card-actions">
            ${
              enough
                ? `<button type="button" class="hs-mega-btn is-green" data-express-load="${crate.index}">Xếp Kiện Hàng</button>`
                : `<button type="button" class="hs-mega-btn is-paper" data-express-find="${escapeHtml(crate.itemId)}">→ Tìm nguồn</button>`
            }
            ${
              canAskHelp
                ? `<button type="button" class="hs-mega-btn is-gold" data-express-help="${crate.index}" title="Nhờ Hàng Xóm hoặc thành viên Nhà đóng hộ 1 kiện mỗi chuyến">Nhờ Bạn Bè</button>`
                : crate.helpRequested
                  ? `<span class="hs-mega-subtle-note">Đang chờ Hàng Xóm ghé đóng hộ kiện này</span>`
                  : ''
            }
          </div>
        `;

      return `
        <article class="hs-mega-card hs-express-crate ${crate.loaded ? 'is-done' : enough ? 'is-ready' : ''}">
          <div class="hs-mega-card-head">
            <strong class="hs-mega-card-title">Kiện Toa #${crate.index + 1}</strong>
            ${statusBadge}
          </div>
          <div class="hs-express-crate-item">
            <img
              class="hs-mega-item-img"
              src="${escapeHtml(meta.iconSrc)}"
              alt="${escapeHtml(meta.name)}"
              width="44"
              height="44"
              draggable="false"
            />
            <div class="hs-mega-item-copy">
              <strong class="hs-mega-item-name">${escapeHtml(meta.name)}</strong>
              <span class="hs-mega-stock ${enough || crate.loaded ? 'is-ok' : 'is-lack'}">
                Kho Đỏ: ${stockLabel}
              </span>
            </div>
          </div>
          <div class="hs-mega-reward-strip">
            <span class="hs-mega-rew-chip is-gold">+${crate.rewardSickle} Sickle</span>
            <span class="hs-mega-rew-chip">+${crate.rewardXp} XP</span>
            <span class="hs-mega-rew-chip is-ok">+${crate.rewardFeastPoints} Mùa Gặt</span>
          </div>
          ${actionHtml}
        </article>
      `;
    })
    .join('');

  const cratesSectionHtml = `
        <section class="hs-mega-section" aria-label="3 Kiện Hàng Toa Tàu">
          <div class="hs-mega-sec-head">
            <h4 class="hs-mega-sec-title">3 Kiện Tiếp Tế Chuyến #${exp.trainNumber}</h4>
            <span class="hs-mega-pill ${allLoaded ? 'is-ok' : ''}">${loadedCount}/3 kiện đã xếp</span>
          </div>
          <div class="hs-mega-grid-3">${cratesHtml}</div>
        </section>
  `;
  const treasureSectionHtml = `
        <section class="hs-mega-card hs-express-treasure ${allLoaded ? 'is-ready' : ''}" aria-label="Rương Bảo Vật Hogsmeade">
          <div class="hs-mega-card-head">
            <strong class="hs-mega-card-title">Rương Bảo Vật Hogsmeade</strong>
            <span class="hs-mega-pill is-gold">Thưởng đủ 3/3 kiện</span>
          </div>
          <div class="hs-mega-reward-strip">
            <span class="hs-mega-rew-chip is-gold">+${treasure.rewardStars} Sao Phép Thuật</span>
            <span class="hs-mega-rew-chip is-sky">${escapeHtml(treasure.supplyLabelVi)}</span>
            <span class="hs-mega-rew-chip is-ok">+${treasure.rewardSickle} Sickle</span>
            <span class="hs-mega-rew-chip">+${treasure.rewardXp} XP</span>
          </div>
          <div class="hs-mega-card-actions">
            <button
              type="button"
              class="hs-mega-btn ${allLoaded || sandbox ? 'is-green' : 'is-muted'}"
              data-express-dispatch="1"
              ${allLoaded || sandbox ? '' : 'disabled'}
            >
              ${allLoaded || sandbox ? 'Khởi Hành & Mở Rương Hogsmeade' : `Xếp thêm ${3 - loadedCount} kiện để khởi hành`}
            </button>
          </div>
        </section>
  `;

  const bodySectionHtml =
    exp.phase === 'docked'
      ? allLoaded
        ? `${treasureSectionHtml}${cratesSectionHtml}`
        : `${cratesSectionHtml}${treasureSectionHtml}`
      : `
        <section class="hs-mega-card hs-express-restock" aria-label="Tàu đang tiếp hàng">
          <div class="hs-express-restock-copy">
            <h4 class="hs-mega-card-title">Tàu Hogwarts Express Đang Quay Về Tiếp Hàng</h4>
            <p class="hs-mega-item-sub">
              Chuyến #${exp.trainNumber + 1} sẽ tự động cập ga Hogsmeade sau
              <strong data-express-countdown-end="${exp.phaseEndsAt}">${formatDurationCountdownVi(remainSec)}</strong>.
            </p>
          </div>
          <div class="hs-mega-card-actions">
            <button type="button" class="hs-mega-btn is-gold" data-express-call-early="1">
              Đón Tàu Sớm (${EXPRESS_EARLY_CALL_SAND_COST} Cát Thời Gian)
            </button>
          </div>
        </section>
      `;

  return `
    <div class="hs-mega-panel hs-express-panel" data-express-phase="${exp.phase}">
      <header class="hs-mega-hero hs-express-hero">
        <img
          class="hs-mega-hero-img"
          src="${SPRITE_BASE}yule_hogwarts_snow_loco.webp"
          alt="Tàu Hogwarts Express"
          width="58"
          height="58"
          draggable="false"
        />
        <div class="hs-mega-hero-copy">
          <div class="hs-mega-hero-top-row">
            <h3 class="hs-mega-hero-title">Tàu Hỏa Tốc Hogwarts Express · Chuyến #${exp.trainNumber}</h3>
            <span class="hs-mega-pill ${exp.phase === 'docked' ? 'is-ok' : 'is-gold'}">
              ${exp.phase === 'docked' ? 'Đang đỗ tại ga' : 'Đang tiếp hàng'}
            </span>
          </div>
          <p class="hs-mega-hero-sub">
            ${
              exp.phase === 'docked'
                ? `Rời ga sau <strong data-express-countdown-end="${exp.phaseEndsAt}">${formatDurationCountdownVi(remainSec)}</strong> · Hỗ trợ Hàng Xóm: ${helpUsed}/${EXPRESS_MAX_HELP_PER_TRAIN}`
                : `Chuyến kế tiếp cập bến sau <strong data-express-countdown-end="${exp.phaseEndsAt}">${formatDurationCountdownVi(remainSec)}</strong>`
            }
          </p>
        </div>
      </header>

      ${bodySectionHtml}

      <footer class="hs-mega-foot-stats">
        <span>Chuyến đã khởi hành: <strong>${exp.trainsDispatched}</strong></span>
        <span>Tổng kiện đã xếp: <strong>${exp.cratesLoadedTotal}</strong></span>
      </footer>
    </div>
  `;
}

function stopExpressLiveTimer(box: HTMLElement): void {
  const prev = liveTimerByBox.get(box);
  if (prev) {
    window.clearInterval(prev);
    liveTimerByBox.delete(box);
  }
}

function getExpressUiSig(hud: GameHUD): string {
  const exp = hud.sim.state.hogwartsExpress;
  if (!exp) return '';
  return `${exp.trainNumber}|${exp.phase}|${exp.crates.map((c) => `${c.loaded ? 1 : 0}${c.helpRequested ? 1 : 0}`).join('')}`;
}

function syncExpressLiveCountdown(box: HTMLElement, hud: GameHUD, rerender: () => void): void {
  if (typeof window === 'undefined' || typeof window.setInterval !== 'function') return;
  stopExpressLiveTimer(box);

  if (!box.querySelector('[data-express-countdown-end]')) return;
  const initialSig = getExpressUiSig(hud);

  const id = window.setInterval(() => {
    const dlg = box.closest('dialog') as HTMLDialogElement | null;
    if (!box.isConnected || !box.querySelector('.hs-express-panel') || (dlg && !dlg.open)) {
      stopExpressLiveTimer(box);
      return;
    }
    const now = Date.now();
    let shouldRefresh = getExpressUiSig(hud) !== initialSig;
    box.querySelectorAll<HTMLElement>('[data-express-countdown-end]').forEach((el) => {
      const endMs = Number(el.dataset.expressCountdownEnd);
      if (!Number.isFinite(endMs)) return;
      const left = Math.max(0, Math.ceil((endMs - now) / 1000));
      el.textContent = formatDurationCountdownVi(left);
      if (left <= 0) shouldRefresh = true;
    });
    if (shouldRefresh) {
      stopExpressLiveTimer(box);
      rerender();
    }
  }, 1000);

  liveTimerByBox.set(box, id);
}

export function bindHogwartsExpressEvents(
  box: HTMLElement,
  hud: GameHUD,
  rerender: () => void
): void {
  box.querySelectorAll<HTMLButtonElement>('[data-express-load]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.expressLoad);
      const now = Date.now();
      const res = loadExpressCrate(hud.sim, idx, now);
      if (!res.ok) {
        hud.showToast(res.msg, '📦');
      } else if (res.allCratesLoaded) {
        // Chất đủ 3/3 kiện -> tự động cho Tàu Hogwarts Express khởi hành & mở Rương Hogsmeade ngay
        dispatchHogwartsExpress(hud.sim, now);
      }
      hud.refreshHeader();
      rerender();
    });
  });

  box.querySelectorAll<HTMLButtonElement>('[data-express-find]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const itemId = btn.dataset.expressFind;
      if (!itemId) return;
      (box.closest('dialog') as HTMLDialogElement | null)?.close();
      hud.jumpToMissingFarmItem(itemId as Parameters<GameHUD['jumpToMissingFarmItem']>[0]);
    });
  });

  box.querySelectorAll<HTMLButtonElement>('[data-express-help]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.expressHelp);
      const res = requestExpressCrateHelp(hud.sim, idx);
      if (!res.ok) hud.showToast(res.msg, '🦉');
      rerender();
    });
  });

  box.querySelector<HTMLButtonElement>('[data-express-dispatch]')?.addEventListener('click', () => {
    const res = dispatchHogwartsExpress(hud.sim);
    if (!res.ok) hud.showToast(res.msg, '🎁');
    hud.refreshHeader();
    rerender();
  });

  box.querySelector<HTMLButtonElement>('[data-express-call-early]')?.addEventListener('click', () => {
    const res = callHogwartsExpressEarly(hud.sim);
    if (!res.ok) hud.showToast(res.msg, '⏳');
    hud.refreshHeader();
    rerender();
  });

  syncExpressLiveCountdown(box, hud, rerender);
}

export function openHogwartsExpressModal(
  hud: GameHUD,
  dialogEl?: HTMLDialogElement | null
): boolean {
  const dlg =
    dialogEl ??
    (hud.root.querySelector(`#${HOGWARTS_EXPRESS_DIALOG_ID}`) as HTMLDialogElement | null);
  const box =
    (dlg?.querySelector(`#${HOGWARTS_EXPRESS_CONTENT_ID}`) as HTMLElement | null) ??
    (hud.root.querySelector(`#${HOGWARTS_EXPRESS_CONTENT_ID}`) as HTMLElement | null);
  if (!dlg || !box) return false;

  const rerender = () => {
    tickHogwartsExpress(hud.sim, Date.now(), false);
    box.innerHTML = renderHogwartsExpressHtml(hud);
    bindHogwartsExpressEvents(box, hud, rerender);
  };
  rerender();

  if (!dlg.dataset.expressCloseBound) {
    dlg.dataset.expressCloseBound = '1';
    dlg.addEventListener('close', () => {
      if (dlg.open) return;
      stopExpressLiveTimer(box);
      hud.refreshHeader();
    });
  }

  if (!dlg.open) {
    dlg.showModal();
  }
  return true;
}
