import { FARM_CROPS } from '../data/catalog';
import {
  claimDailyProphetCrossQuest,
  ensureDailyProphetEditionState,
  getDailyProphetEdition,
  isDailyProphetCrossQuestReady,
  markDailyProphetRead,
} from '../sim/dailyProphetEngine';
import type { GameHUD } from './hud';
import { escapeHtml } from './hudShared';

export const DAILY_PROPHET_DIALOG_ID = 'dailyProphetDialog';
export const DAILY_PROPHET_CONTENT_ID = 'dailyProphetDialogContent';

const SPRITE_BASE = '/game/trang-trai-hang-soc/sprites/';

function formatVnDateLabel(dateKey: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!m) return dateKey;
  return `Ngày ${m[3]}/${m[2]}/${m[1]}`;
}

export function renderDailyProphetHtml(hud: GameHUD, nowMs = Date.now()): string {
  const dp = ensureDailyProphetEditionState(hud.sim, nowMs);
  const edition = getDailyProphetEdition(hud.sim, nowMs);
  const cq = edition.crossQuest;
  const seedMeta = FARM_CROPS[cq.rewardSeedCropId];

  const isUnread = dp.readDateKey !== edition.dateKey;
  const isClaimed = dp.questClaimedDateKey === edition.dateKey;
  const isReady = isDailyProphetCrossQuestReady(hud.sim, nowMs);

  const farmPct = Math.min(100, Math.round((dp.farmProgress / Math.max(1, cq.farmTarget)) * 100));
  const mgPct = Math.min(
    100,
    Math.round((dp.minigameProgress / Math.max(1, cq.minigameTarget)) * 100)
  );
  const farmDone = dp.farmProgress >= cq.farmTarget;
  const mgDone = dp.minigameProgress >= cq.minigameTarget;

  return `
    <div class="hs-mega-panel hs-prophet-panel" data-prophet-date="${escapeHtml(edition.dateKey)}">
      <header class="hs-prophet-masthead">
        <div class="hs-prophet-masthead-top">
          <span class="hs-mega-kicker">Ấn bản số #${edition.editionNumber} · ${escapeHtml(formatVnDateLabel(edition.dateKey))}</span>
          <span class="hs-mega-pill ${isUnread ? 'is-gold' : 'is-ok'}">
            ${isUnread ? 'Số mới hôm nay' : '✓ Đã xem số hôm nay'}
          </span>
        </div>
        <h3 class="hs-prophet-banner-title">NHẬT BÁO TIÊN TRI · THUNG LŨNG OTTERY</h3>
        <p class="hs-prophet-banner-sub">Bản tin mùa vụ, ưu đãi Quầy Ven Đường và thử thách liên thông hằng ngày</p>
      </header>

      <article class="hs-mega-card hs-prophet-lead">
        <div class="hs-prophet-lead-row">
          <img
            class="hs-prophet-thumb"
            src="${escapeHtml(edition.illustrationSprite)}"
            alt=""
            width="64"
            height="64"
            draggable="false"
          />
          <div class="hs-prophet-lead-copy">
            <h4 class="hs-prophet-headline">${escapeHtml(edition.headlineVi)}</h4>
            <p class="hs-prophet-subhead">${escapeHtml(edition.subheadVi)}</p>
          </div>
        </div>
        <p class="hs-prophet-body">${escapeHtml(edition.bodyVi)}</p>
        <div class="hs-prophet-byline">— ${escapeHtml(edition.bylineVi)}</div>
      </article>

      <div class="hs-mega-grid-2">
        <section class="hs-mega-card hs-prophet-buff-card" aria-label="Phúc lợi mùa vụ hôm nay">
          <div class="hs-mega-card-head">
            <span class="hs-mega-card-title">Phúc Lợi Thời Tiết</span>
            <span class="hs-mega-pill is-ok">+${edition.weatherBuff.bonusPct}% sản lượng</span>
          </div>
          <div class="hs-prophet-highlight-main">
            <img
              class="hs-mega-item-img"
              src="${SPRITE_BASE}res_herb.webp"
              alt=""
              width="40"
              height="40"
              draggable="false"
            />
            <div class="hs-mega-item-copy">
              <strong class="hs-mega-item-name">${escapeHtml(edition.weatherBuff.categoryLabelVi)}</strong>
              <span class="hs-mega-item-sub">${escapeHtml(edition.weatherBuff.weatherNoteVi)}</span>
            </div>
          </div>
        </section>

        <section class="hs-mega-card hs-prophet-hot-card" aria-label="Món hót trong ngày">
          <div class="hs-mega-card-head">
            <span class="hs-mega-card-title">Món Hót Trong Ngày</span>
            <span class="hs-mega-pill is-gold">+${edition.hotItem.bonusPct}% Sickle</span>
          </div>
          <div class="hs-prophet-highlight-main">
            <img
              class="hs-mega-item-img"
              src="${escapeHtml(edition.hotItem.iconSrc)}"
              alt="${escapeHtml(edition.hotItem.nameVi)}"
              width="40"
              height="40"
              draggable="false"
            />
            <div class="hs-mega-item-copy">
              <strong class="hs-mega-item-name">${escapeHtml(edition.hotItem.nameVi)}</strong>
              <span class="hs-mega-item-sub">
                Quầy Ven Đường: ${edition.hotItem.baseSellValue} → ${edition.hotItem.boostedSellValue} Sickle/món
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

      <section class="hs-mega-card hs-prophet-quest-card ${isReady ? 'is-ready' : isClaimed ? 'is-done' : ''}" aria-label="Nhiệm vụ liên thông hôm nay">
        <div class="hs-mega-card-head">
          <strong class="hs-mega-card-title">${escapeHtml(cq.titleVi)}</strong>
          <span class="hs-mega-pill ${isClaimed ? 'is-ok' : isReady ? 'is-gold' : ''}">
            ${isClaimed ? '✓ Đã nhận hôm nay' : isReady ? 'Sẵn sàng nhận thưởng' : 'Liên Thông Nông Trại ↔ Mini Game'}
          </span>
        </div>

        <div class="hs-mega-progress-list">
          <div class="hs-mega-prog-row ${farmDone ? 'is-done' : ''}">
            <div class="hs-mega-prog-top">
              <span>${escapeHtml(cq.farmLabelVi)}</span>
              <strong>${Math.min(dp.farmProgress, cq.farmTarget)}/${cq.farmTarget}</strong>
            </div>
            <div class="hs-mega-bar" role="progressbar" aria-label="${escapeHtml(cq.farmLabelVi)}" aria-valuemin="0" aria-valuemax="${cq.farmTarget}" aria-valuenow="${Math.min(dp.farmProgress, cq.farmTarget)}">
              <div class="hs-mega-bar-fill ${farmDone ? 'is-ok' : ''}" style="width:${farmPct}%"></div>
            </div>
          </div>

          <div class="hs-mega-prog-row ${mgDone ? 'is-done' : ''}">
            <div class="hs-mega-prog-top">
              <span>${escapeHtml(cq.minigameLabelVi)}</span>
              <strong>${Math.min(dp.minigameProgress, cq.minigameTarget)}/${cq.minigameTarget}</strong>
            </div>
            <div class="hs-mega-bar" role="progressbar" aria-label="${escapeHtml(cq.minigameLabelVi)}" aria-valuemin="0" aria-valuemax="${cq.minigameTarget}" aria-valuenow="${Math.min(dp.minigameProgress, cq.minigameTarget)}">
              <div class="hs-mega-bar-fill ${mgDone ? 'is-ok' : ''}" style="width:${mgPct}%"></div>
            </div>
          </div>
        </div>

        <div class="hs-mega-reward-strip">
          <span class="hs-mega-rew-chip is-gold">+${cq.rewardSickle} Sickle</span>
          <span class="hs-mega-rew-chip">+${cq.rewardXp} XP</span>
          <span class="hs-mega-rew-chip is-sky">+${cq.rewardMorningDew} Sương Mai</span>
          <span class="hs-mega-rew-chip is-ok">+${cq.rewardSeedQty} hạt ${escapeHtml(seedMeta.name)}</span>
        </div>

        <div class="hs-mega-card-actions">
          ${
            isClaimed
              ? `<span class="hs-mega-done-banner">✓ Đã hoàn tất ấn bản hôm nay · Hẹn gặp lại ở số báo sáng mai!</span>`
              : isReady
                ? `<button type="button" class="hs-mega-btn is-green" data-prophet-claim-quest="1">Nhận Thưởng Liên Thông</button>`
                : `
                  <button type="button" class="hs-mega-btn is-paper" data-prophet-go-farm="1">→ Ra Nông Trại</button>
                  <button type="button" class="hs-mega-btn is-gold" data-prophet-go-minigame="1">→ Chơi Mini Game</button>
                `
          }
        </div>
      </section>

      <footer class="hs-mega-foot-stats">
        <span>Đã đọc: <strong>${dp.editionsReadCount}</strong> ấn bản</span>
        <span>Hoàn tất Liên Thông: <strong>${dp.crossQuestsCompletedCount}</strong> ngày</span>
      </footer>
    </div>
  `;
}

export function bindDailyProphetEvents(
  box: HTMLElement,
  hud: GameHUD,
  rerender: () => void
): void {
  const closeSelf = () => {
    const dlg = box.closest('dialog') as HTMLDialogElement | null;
    dlg?.close();
  };

  box.querySelector<HTMLButtonElement>('[data-prophet-open-stand]')?.addEventListener('click', () => {
    closeSelf();
    hud.openWorkshopDialog('stand');
  });

  box.querySelector<HTMLButtonElement>('[data-prophet-go-farm]')?.addEventListener('click', () => {
    closeSelf();
    hud.showToast('Thu hoạch ruộng, xưởng hoặc đồng cỏ để hoàn thành mục tiêu Nhật Báo hôm nay!', '🌾');
  });

  box.querySelector<HTMLButtonElement>('[data-prophet-go-minigame]')?.addEventListener('click', () => {
    closeSelf();
    hud.openLastPlayedMinigame();
  });

  box.querySelector<HTMLButtonElement>('[data-prophet-claim-quest]')?.addEventListener('click', () => {
    const res = claimDailyProphetCrossQuest(hud.sim);
    if (!res.ok) hud.showToast(res.msg, '📜');
    hud.refreshHeader();
    rerender();
  });
}

export function openDailyProphetModal(
  hud: GameHUD,
  dialogEl?: HTMLDialogElement | null
): boolean {
  const dlg =
    dialogEl ?? (hud.root.querySelector(`#${DAILY_PROPHET_DIALOG_ID}`) as HTMLDialogElement | null);
  const box =
    (dlg?.querySelector(`#${DAILY_PROPHET_CONTENT_ID}`) as HTMLElement | null) ??
    (hud.root.querySelector(`#${DAILY_PROPHET_CONTENT_ID}`) as HTMLElement | null);
  if (!dlg || !box) return false;

  markDailyProphetRead(hud.sim);

  const rerender = () => {
    box.innerHTML = renderDailyProphetHtml(hud);
    bindDailyProphetEvents(box, hud, rerender);
  };
  rerender();

  if (!dlg.dataset.prophetCloseBound) {
    dlg.dataset.prophetCloseBound = '1';
    dlg.addEventListener('close', () => {
      if (dlg.open) return;
      hud.refreshHeader();
    });
  }

  if (!dlg.open) {
    dlg.showModal();
  }
  return true;
}
