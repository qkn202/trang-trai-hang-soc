import { FARM_GOODS, formatDurationCountdownVi, getFarmItemMeta } from '../data/catalog';
import {
  claimDobbyBasket,
  DOBBY_BASKET_CAPACITY,
  DOBBY_FREE_MEAL_GOODS,
  DOBBY_HIRE_12H_SICKLE,
  DOBBY_HIRE_6H_SICKLE,
  ensureDobbyHelperState,
  findAvailableDobbyMeal,
  getDobbyBasketCount,
  getDobbyRemainingSec,
  hireDobbyHelper,
  isDobbyHelperActive,
  tickDobbyHelper,
} from '../sim/dobbyHelperEngine';
import type { FarmGoodId, FarmItemId } from '../types/game';
import type { GameHUD } from './hud';
import { escapeHtml } from './hudShared';

export const DOBBY_HELPER_DIALOG_ID = 'dobbyHelperDialog';
export const DOBBY_HELPER_CONTENT_ID = 'dobbyHelperDialogContent';

const SPRITE_BASE = '/game/trang-trai-hang-soc/sprites/';
const liveTimerByBox = new WeakMap<HTMLElement, number>();

export function renderDobbyHelperHtml(hud: GameHUD, nowMs = Date.now()): string {
  const dobby = ensureDobbyHelperState(hud.sim);
  const active = isDobbyHelperActive(hud.sim, nowMs);
  const remainSec = getDobbyRemainingSec(hud.sim, nowMs);
  const basketUsed = getDobbyBasketCount(dobby);
  const basketPct = Math.min(100, Math.round((basketUsed / DOBBY_BASKET_CAPACITY) * 100));
  const sandbox = Boolean(hud.sim.state.sandboxMode);
  const sickle = hud.sim.state.galleons;
  const availableMeal = findAvailableDobbyMeal(hud.sim);

  const basketEntries = (Object.entries(dobby.basket) as Array<[FarmItemId, number]>).filter(
    ([, qty]) => typeof qty === 'number' && qty > 0
  );

  const basketGridHtml =
    basketEntries.length > 0
      ? basketEntries
          .map(([itemId, qty]) => {
            const meta = getFarmItemMeta(itemId);
            return `
              <div class="hs-dobby-basket-chip">
                <img
                  class="hs-dobby-chip-img"
                  src="${escapeHtml(meta.iconSrc)}"
                  alt="${escapeHtml(meta.name)}"
                  width="28"
                  height="28"
                  draggable="false"
                />
                <span class="hs-dobby-chip-name">${escapeHtml(meta.name)}</span>
                <strong class="hs-dobby-chip-qty">×${qty}</strong>
              </div>
            `;
          })
          .join('')
      : `<div class="hs-mega-empty">Giỏ đang trống — khi hoạt động, Dobby tự thu hoạch luống chín và sản vật đồng cỏ bỏ vào đây (tối đa ${DOBBY_BASKET_CAPACITY} món).</div>`;

  const mealOptionsHtml = DOBBY_FREE_MEAL_GOODS.map((gid) => {
    const meta = FARM_GOODS[gid];
    const have = hud.sim.getFarmItemCount(gid);
    const ok = sandbox || have >= 1;
    return `
      <button
        type="button"
        class="hs-mega-btn ${ok ? 'is-green' : 'is-muted'} hs-dobby-meal-btn"
        data-dobby-hire-meal="${escapeHtml(gid)}"
        ${ok ? '' : 'disabled'}
      >
        <span>Mời 1 ${escapeHtml(meta.name)}</span>
        <small>(Kho: ${sandbox ? '∞' : have})</small>
      </button>
    `;
  }).join('');

  return `
    <div class="hs-mega-panel hs-dobby-panel" data-dobby-active="${active ? '1' : '0'}">
      <header class="hs-mega-hero hs-dobby-hero">
        <img
          class="hs-mega-hero-img"
          src="${SPRITE_BASE}yule_dobby_sock_tree.webp"
          alt="Trợ Lý Gia Tinh Dobby"
          width="58"
          height="58"
          draggable="false"
        />
        <div class="hs-mega-hero-copy">
          <div class="hs-mega-hero-top-row">
            <h3 class="hs-mega-hero-title">Trợ Lý Gia Tinh Dobby</h3>
            <span class="hs-mega-pill ${active ? 'is-ok' : ''}">
              ${
                active
                  ? `Đang trực · <span data-dobby-countdown-end="${dobby.expiresAt}">${formatDurationCountdownVi(remainSec)}</span>`
                  : 'Đang nghỉ ngơi'
              }
            </span>
          </div>
          <p class="hs-mega-hero-sub">${escapeHtml(dobby.lastActionVi)}</p>
        </div>
      </header>

      <div class="hs-mega-stat-strip">
        <div class="hs-mega-stat-cell">
          <span class="hs-mega-stat-k">Luống tưới Aguamenti</span>
          <strong class="hs-mega-stat-v">${dobby.totalPlotsWatered}</strong>
        </div>
        <div class="hs-mega-stat-cell">
          <span class="hs-mega-stat-k">Đồng cỏ đã chăm</span>
          <strong class="hs-mega-stat-v">${dobby.totalPasturesTended}</strong>
        </div>
        <div class="hs-mega-stat-cell">
          <span class="hs-mega-stat-k">Nông sản đã gom</span>
          <strong class="hs-mega-stat-v">${dobby.totalItemsCollected}</strong>
        </div>
      </div>

      <section class="hs-mega-card hs-dobby-basket-card ${basketUsed > 0 ? 'is-ready' : ''}" aria-label="Giỏ thu hoạch của Dobby">
        <div class="hs-mega-card-head">
          <strong class="hs-mega-card-title">Giỏ Thu Hoạch Của Dobby</strong>
          <span class="hs-mega-pill ${basketUsed >= DOBBY_BASKET_CAPACITY ? 'is-gold' : basketUsed > 0 ? 'is-ok' : ''}">
            ${basketUsed}/${DOBBY_BASKET_CAPACITY} món
          </span>
        </div>
        <div class="hs-mega-bar" role="progressbar" aria-label="Sức chứa giỏ Dobby" aria-valuemin="0" aria-valuemax="${DOBBY_BASKET_CAPACITY}" aria-valuenow="${basketUsed}">
          <div class="hs-mega-bar-fill ${basketUsed > 0 ? 'is-ok' : ''}" style="width:${basketPct}%"></div>
        </div>
        <div class="hs-dobby-basket-grid">${basketGridHtml}</div>
        ${
          dobby.pendingSickle > 0
            ? `<div class="hs-mega-subtle-note">Kèm tiền bán phần tràn giỏ: +${dobby.pendingSickle} Sickle chờ nhận</div>`
            : ''
        }
        <div class="hs-mega-card-actions">
          <button
            type="button"
            class="hs-mega-btn ${basketUsed > 0 || dobby.pendingSickle > 0 ? 'is-green' : 'is-muted'}"
            data-dobby-claim-basket="1"
            ${basketUsed > 0 || dobby.pendingSickle > 0 ? '' : 'disabled'}
          >
            Nhận Toàn Bộ Vào Kho Đỏ
          </button>
          ${
            active
              ? `<button type="button" class="hs-mega-btn is-paper" data-dobby-sweep-now="1">Tuần Tra Ngay</button>`
              : ''
          }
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
              <span class="hs-mega-pill is-gold">${DOBBY_HIRE_6H_SICKLE.toLocaleString('vi-VN')} Sickle</span>
            </div>
            <p class="hs-mega-item-sub">Tự tưới Aguamenti (−25%), cho ăn đồng cỏ & thu hoạch vào giỏ suốt 6 giờ.</p>
            <div class="hs-mega-card-actions">
              <button
                type="button"
                class="hs-mega-btn ${sandbox || sickle >= DOBBY_HIRE_6H_SICKLE ? 'is-gold' : 'is-muted'}"
                data-dobby-hire-plan="6h_sickle"
                ${sandbox || sickle >= DOBBY_HIRE_6H_SICKLE ? '' : 'disabled'}
              >
                Thuê 6 Giờ (${DOBBY_HIRE_6H_SICKLE.toLocaleString('vi-VN')} Sickle)
              </button>
            </div>
          </article>

          <article class="hs-mega-card hs-dobby-plan-card">
            <div class="hs-mega-card-head">
              <strong class="hs-mega-card-title">Ca 12 Giờ</strong>
              <span class="hs-mega-pill is-gold">${DOBBY_HIRE_12H_SICKLE.toLocaleString('vi-VN')} Sickle</span>
            </div>
            <p class="hs-mega-item-sub">Tiết kiệm hơn cho ca dài ngày — cộng dồn trực tiếp nếu Dobby đang làm việc!</p>
            <div class="hs-mega-card-actions">
              <button
                type="button"
                class="hs-mega-btn ${sandbox || sickle >= DOBBY_HIRE_12H_SICKLE ? 'is-gold' : 'is-muted'}"
                data-dobby-hire-plan="12h_sickle"
                ${sandbox || sickle >= DOBBY_HIRE_12H_SICKLE ? '' : 'disabled'}
              >
                Thuê 12 Giờ (${DOBBY_HIRE_12H_SICKLE.toLocaleString('vi-VN')} Sickle)
              </button>
            </div>
          </article>
        </div>

        <article class="hs-mega-card hs-dobby-meal-card ${availableMeal ? 'is-ready' : ''}">
          <div class="hs-mega-card-head">
            <strong class="hs-mega-card-title">Vé 6 Giờ Miễn Phí Bằng Đặc Sản Bếp Bà Molly</strong>
            <span class="hs-mega-pill is-ok">0 Sickle</span>
          </div>
          <p class="hs-mega-item-sub">
            Tặng Dobby 1 phần bánh nướng hoặc súp nấm nóng hổi để mời Dobby chăm vườn miễn phí trọn 6 giờ!
          </p>
          <div class="hs-dobby-meal-grid">${mealOptionsHtml}</div>
        </article>
      </section>
    </div>
  `;
}

function stopDobbyLiveTimer(box: HTMLElement): void {
  const prev = liveTimerByBox.get(box);
  if (prev) {
    window.clearInterval(prev);
    liveTimerByBox.delete(box);
  }
}

function syncDobbyLiveCountdown(box: HTMLElement, rerender: () => void): void {
  if (typeof window === 'undefined' || typeof window.setInterval !== 'function') return;
  stopDobbyLiveTimer(box);

  if (!box.querySelector('[data-dobby-countdown-end]')) return;

  const id = window.setInterval(() => {
    const dlg = box.closest('dialog') as HTMLDialogElement | null;
    if (!box.isConnected || !box.querySelector('.hs-dobby-panel') || (dlg && !dlg.open)) {
      stopDobbyLiveTimer(box);
      return;
    }
    const now = Date.now();
    let expired = false;
    box.querySelectorAll<HTMLElement>('[data-dobby-countdown-end]').forEach((el) => {
      const endMs = Number(el.dataset.dobbyCountdownEnd);
      if (!Number.isFinite(endMs)) return;
      const left = Math.max(0, Math.ceil((endMs - now) / 1000));
      el.textContent = formatDurationCountdownVi(left);
      if (left <= 0) expired = true;
    });
    if (expired) {
      stopDobbyLiveTimer(box);
      rerender();
    }
  }, 1000);

  liveTimerByBox.set(box, id);
}

export function bindDobbyHelperEvents(
  box: HTMLElement,
  hud: GameHUD,
  rerender: () => void
): void {
  box.querySelector<HTMLButtonElement>('[data-dobby-claim-basket]')?.addEventListener('click', () => {
    const res = claimDobbyBasket(hud.sim);
    if (!res.ok) hud.showToast(res.msg, '🧺');
    hud.refreshHeader();
    rerender();
  });

  box.querySelector<HTMLButtonElement>('[data-dobby-sweep-now]')?.addEventListener('click', () => {
    const sum = tickDobbyHelper(hud.sim, Date.now(), false);
    const totalOps =
      sum.wateredPlots + sum.tendedPastures + sum.harvestedCrops + sum.harvestedPastures;
    if (totalOps > 0) {
      hud.sim.saveToStorage();
      hud.showToast(
        `Dobby vừa tuần tra xong: tưới ${sum.wateredPlots} luống, chăm ${sum.tendedPastures} đồng cỏ, gom ${sum.itemsAddedToBasket} món!`,
        '🧙'
      );
    } else {
      hud.showToast('Mọi luống cây và đồng cỏ hiện đã được Dobby chăm sóc chu đáo!', '🧙');
    }
    rerender();
  });

  box.querySelectorAll<HTMLButtonElement>('[data-dobby-hire-plan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const plan = btn.dataset.dobbyHirePlan;
      if (plan !== '6h_sickle' && plan !== '12h_sickle') return;
      const res = hireDobbyHelper(hud.sim, plan);
      if (!res.ok) hud.showToast(res.msg, '🧙');
      hud.refreshHeader();
      rerender();
    });
  });

  box.querySelectorAll<HTMLButtonElement>('[data-dobby-hire-meal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const gid = btn.dataset.dobbyHireMeal as FarmGoodId | undefined;
      if (!gid) return;
      const res = hireDobbyHelper(hud.sim, '6h_meal', { mealGoodId: gid });
      if (!res.ok) hud.showToast(res.msg, '🥧');
      hud.refreshHeader();
      rerender();
    });
  });

  syncDobbyLiveCountdown(box, rerender);
}

export function openDobbyHelperModal(
  hud: GameHUD,
  dialogEl?: HTMLDialogElement | null
): boolean {
  const dlg =
    dialogEl ?? (hud.root.querySelector(`#${DOBBY_HELPER_DIALOG_ID}`) as HTMLDialogElement | null);
  const box =
    (dlg?.querySelector(`#${DOBBY_HELPER_CONTENT_ID}`) as HTMLElement | null) ??
    (hud.root.querySelector(`#${DOBBY_HELPER_CONTENT_ID}`) as HTMLElement | null);
  if (!dlg || !box) return false;

  const rerender = () => {
    box.innerHTML = renderDobbyHelperHtml(hud);
    bindDobbyHelperEvents(box, hud, rerender);
  };
  rerender();

  if (!dlg.dataset.dobbyCloseBound) {
    dlg.dataset.dobbyCloseBound = '1';
    dlg.addEventListener('close', () => {
      if (dlg.open) return;
      stopDobbyLiveTimer(box);
      hud.refreshHeader();
    });
  }

  if (!dlg.open) {
    dlg.showModal();
  }
  return true;
}
