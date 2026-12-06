// Tách tự động từ src/ui/hud.ts (P0 — tách god file theo domain).
// Pattern delegation: hàm nhận `hud` để giữ nguyên state, không đổi hành vi.

import { avatarGlyph, iconHtml } from '../hpvn/emoji';
import {
  fetchHouseCup,
  formatAllianceMultiplierVi,
  getActiveHouseCupWeekKey,
  HOUSE_CUP_DERBY_MIN_TASKS_FOR_POINTS,
  houseCup,
  houseCupAllianceBalance,
  houseCupAllianceStandings,
  houseCupDisciplineSummaries,
  houseCupFirstPlaceCounts,
  houseCupMinStagesForPoints,
  HouseCupDisciplineId,
  houseWeekPoints,
} from '../hpvn/houseCup';
import {
  buildAllianceWeeklyRewardBannerHtml,
  renderFarmExchange,
} from '../hpvn/exchange';
import { getVietnamCalendarKey, secondsToVietnamMidnight } from '../sim/neighborSocial'; // HPVN: real countdown to VN midnight
import {
  CATALOG,
  FARM_CROPS,
  FARM_GOODS,
  formatDurationCompactVi,
  formatDurationCountdownVi,
  getCatalogItem,
  getFarmItemIconSrc,
  getFarmItemMeta,
  PASTURE_ANIMALS,
} from '../data/catalog';
import {
  getLevelInfo,
  getNextLevelXp,
  getPlayerTitle,
  getRoadmapMilestoneLevels,
  getWinsRequiredForNextLevel,
  LEVELS,
  MAX_LEVEL,
  type RoadmapEraFilter,
} from '../data/levels';
import {
  HARVEST_FEAST_TIERS,
  STORY_CHAPTER_TITLES_VI,
  STORY_QUESTS,
  TUTORIAL_STEPS,
} from '../data/quests';
import {
  CRAFT_RECIPES,
  DISTRICT_SYNERGIES,
  RAW_INGREDIENTS_INFO,
} from '../data/synergiesAndSupply';
import {
  CREATURE_SPECIES_PROFILES,
  getBondIncomeMultiplier,
  getBondXpRequiredForNext,
  getCompendiumMasteryBonusPct,
  getSpeciesProfile,
  GROOM_COOLDOWN_MS,
  INCUBATION_DURATION_MS,
  MAX_BOND_LEVEL,
  MORPH_INFO,
  SUITCASE_EXPEDITIONS,
  TRAIN_COOLDOWN_MS,
} from '../data/suitcase';
import {
  getItemPuzzleStarCost,
  getUpgradePuzzleStarCost,
  getZonePuzzleStarCost,
  MAX_MATCH3_HEARTS,
  MAX_MINIGAME_STAGE,
} from '../data/match3Levels';
import { getZoneById, GRID_SIZE, ZONES } from '../data/zones';
import { triggerAmbientOwlFlyby } from '../engine/ambientWildlife';
import {
  Camera,
  centerCameraOnGrid,
  COMPASS_LABELS_VI,
  rotateCamera90,
  unrotateGridPoint,
} from '../engine/isometric';
import { SpriteRegistry } from '../engine/spriteLoader';
import {
  ACHIEVEMENT_REGISTRY,
  AchievementCategory,
  DAY_1_TO_7_REWARDS,
  ensureRetentionState,
  FARM_HARVEST_CHEST_XP,
  formatHarvestFeastRewardVi,
  getAchievementCodexSummary,
  getCategoryMetricValue,
  getItemPriceBounds,
  getNpcScheduleForPeriod,
  getUpgradeCost,
  loadFromNamedSlot,
  MAX_PHOENIX_TALISMANS,
  ParkSimulation,
  PHOENIX_FORGE_GOLD_COST,
  SaveSlotId,
  STORY_CUTSCENE_CHAPTERS,
} from '../sim/simulation';
import { VALLEY_VILLAGER_PROFILES, getLocalDateKey } from '../sim/simulationData';
import {
  ensureSeasonalFestivalState,
  SEASONAL_FESTIVAL_DEFS,
} from '../sim/socialFestivalsAndAlmanac';
import { yuleTaskProgress } from '../sim/yuleEvent';
import {
  FRIENDSHIP_CHEST_TOKEN_COST,
  getMinigameKindLabelVi,
  getPresetNoteMeta,
  MAX_DAILY_MINIGAME_RESCUES,
  MAX_DAILY_OWL_HELP_REQUESTS,
  NEIGHBOR_PRESET_NOTES,
} from '../sim/neighborSocial';
import {
  AlmanacChapterId,
  BuildingCategory,
  CatalogItem,
  CraftedGoodId,
  CreatureMorphVariant,
  FarmCropId,
  FarmItemId,
  FestivalType,
  FlyRewardKind,
  GameState,
  HeatmapMode,
  HouseName,
  LayoutPresetId,
  LeaderboardGameId,
  LeaderboardScope,
  MAX_RIDE_QUEUE,
  MAX_STAFF_PER_ROLE,
  MinigameRescueContext,
  MinigameTrialKind,
  NeighborPresetNoteId,
  OfflineReport,
  PastureAnimalId,
  PuzzleArcadeMode,
  QuizFormatKind,
  QuizLanguageId,
  QuizProficiencyTier,
  RawIngredientId,
  RibbonUnveilCelebration,
  SuitcaseExpeditionId,
  TimeOverride,
  WeatherOverride,
  YuleCollectionId,
  ZoneId,
} from '../types/game';
import { LeaderboardModalController } from './leaderboardModal';
import { ensureModalCss } from './lazyModalCss';
import {
  lookupRealPlayerByFriendCode,
  registerRealPlayerProfileOnline,
} from './cloudSave';
import type { Match3ModalController } from './match3Modal';
import type { PuzzleArcadeModalController } from './puzzleArcadeModal';
import { SeedQuizModalController } from './seedQuizModal';
import {
  BUILD_HUD_CATEGORIES,
  HEATMAP_CYCLE,
  InspectSelection,
  captureModalScrollSnapshot,
  escapeHtml,
  restoreModalScrollSnapshot,
} from "./hudShared";
import {
  STROLL_ROBE_ORDER,
  STROLL_ROBE_WARDROBE,
  VILLAGER_AFFECTION_GIFT_META,
} from '../sim/villagerGiftsPetAndStroll';
import type { StrollRobeId } from '../types/game';
import {
  bindWeeklyDerbyTabEvents,
  renderWeeklyDerbyTabHtml,
} from './weeklyDerbyPanel';
import {
  bindCountyFairAndMultitaskListeners,
  getCountyFairReadyBadgeCount,
  renderCountyFairAndMultitaskHtml,
} from './countyFairPanel';
import type { GameHUD } from './hud';

export function questsUiOpenHarvestFeastDialog(hud: GameHUD, tab?: 'feast' | 'fair'): void {
    if (tab) {
      hud.activeFeastTab = tab;
    }
    hud.closeHudPopovers();
    questsUiRenderHarvestFeastDialog(hud);
    const dlg = hud.root.querySelector('#harvestFeastDialog') as HTMLDialogElement | null;
    if (dlg && !dlg.open) {
      dlg.showModal();
    }
}

export function questsUiRefreshHarvestFeastBadges(hud: GameHUD): void {
    const endlessReady = hud.sim.getHarvestFeastActivePerks().endlessChestsAvailable;
    const fairReady = getCountyFairReadyBadgeCount(hud);
    const claimable = hud.sim.getClaimableHarvestFeastCount() + endlessReady + fairReady;
    const cornerBadge = hud.root.querySelector('#badgeFeastCount') as HTMLElement | null;
    if (cornerBadge) {
      if (claimable > 0) {
        cornerBadge.textContent = String(claimable);
        cornerBadge.classList.remove('hidden');
      } else {
        cornerBadge.classList.add('hidden');
      }
    }
    const manageBadge = hud.root.querySelector('#badgeManageFeastCount') as HTMLElement | null;
    if (manageBadge) {
      if (claimable > 0) {
        manageBadge.textContent = String(claimable);
        manageBadge.classList.remove('hidden');
      } else {
        manageBadge.classList.add('hidden');
      }
    }
}

export function questsUiShowRibbonUnveilBanner(hud: GameHUD, info: RibbonUnveilCelebration): void {
    const card = hud.root.querySelector('#ribbonUnveilToastCard') as HTMLElement | null;
    if (!card) return;
    card.innerHTML = `
      <div class="ribbon-unveil-banner-inner">
        <img src="/game/trang-trai-hang-soc/sprites/prop_ribbon_unveil.webp" alt="" class="ribbon-unveil-banner-art" />
        <div class="ribbon-unveil-banner-body">
          <div class="ribbon-unveil-banner-kicker">🎀 ${escapeHtml(info.speakerEmoji)} ${escapeHtml(info.speakerName)}</div>
          <div class="ribbon-unveil-banner-title">${escapeHtml(info.buildingName)}</div>
          <div class="ribbon-unveil-banner-rewards">${info.bonusSickle > 0 ? `+${info.bonusSickle.toLocaleString('vi-VN')} 🪙 • +${info.bonusXp.toLocaleString('vi-VN')} ⭐ • +${info.feastPoints} 🍁` : 'Thưởng khánh thành chỉ nhận một lần cho mỗi loại công trình'}</div>
        </div>
      </div>
    `;
    card.classList.remove('hidden');
    if (hud.ribbonBannerTimer) {
      window.clearTimeout(hud.ribbonBannerTimer);
    }
    hud.ribbonBannerTimer = window.setTimeout(() => {
      card.classList.add('hidden');
      hud.ribbonBannerTimer = 0;
    }, 5200);
}

const FEAST_EMOJI_SPRITE_FALLBACK: Record<string, string> = {
  '🔥': 'beast_phoenix',
  '🎀': 'prop_ribbon_unveil',
  '🎄': 'yule_blue_spruce_starlight',
  '💰': 'ui_icon_golden_sickle',
  '🐸': 'ui_icon_frog_choc',
  '👑': 'ui_trophy_cup',
  '🧪': 'ui_icon_herb_elixir',
};

function feastIconHtml(icon: string): string {
  const spriteKey = FEAST_EMOJI_SPRITE_FALLBACK[icon];
  return spriteKey ? iconHtml(spriteKey) : escapeHtml(icon);
}

const OWL_SENDER_PORTRAIT_FALLBACK: Record<string, string> = {
  luna: 'crest-ravenclaw',
  dumbledore: 'staff_wizard',
};

export function questsUiRenderHarvestFeastDialog(hud: GameHUD): void {
    const box = hud.root.querySelector('#harvestFeastDialogContent') as HTMLElement | null;
    if (!box) return;
    const prevTab = box.dataset.activeFeastTab ?? '';
    const scrollSnap = captureModalScrollSnapshot(box);
    const nowMs = Date.now();
    const activeTab: 'feast' | 'fair' = hud.activeFeastTab === 'fair' ? 'fair' : 'feast';

    const feast = hud.sim.ensureHarvestFeast();
    const perks = hud.sim.getHarvestFeastActivePerks();
    const claimedSet = new Set(feast.claimedTiers);
    const maxPts = HARVEST_FEAST_TIERS[HARVEST_FEAST_TIERS.length - 1]?.pointsRequired ?? 3000;
    const pct = Math.min(100, Math.round((feast.points / Math.max(1, maxPts)) * 100));
    const claimableCount = hud.sim.getClaimableHarvestFeastCount();
    const feastReadyTotal = claimableCount + perks.endlessChestsAvailable;
    const cf = hud.sim.ensureCountyFair(nowMs);
    const fairReadyTotal = getCountyFairReadyBadgeCount(hud, nowMs);

    const feastTabsHtml = `
      <div class="workshop-tabs hs-feast-tabs" role="tablist" aria-label="Lễ Hội Mùa Gặt &amp; Hội Chợ Đa Nhiệm">
        <button
          type="button"
          role="tab"
          id="feastTabPass"
          data-feast-tab="feast"
          data-active="${activeTab === 'feast'}"
          aria-selected="${activeTab === 'feast'}"
          class="brass-btn"
        >
          <span class="nb-tab-ico">${iconHtml('res_festival_leaf')}</span>
          <span>Đại Tiệc Mùa Gặt</span>
          <span class="nb-tab-badge">${feastReadyTotal > 0 ? `${feastReadyTotal} sẵn` : `${feast.points}/${maxPts}`}</span>
        </button>
        <button
          type="button"
          role="tab"
          id="feastTabFair"
          data-feast-tab="fair"
          data-active="${activeTab === 'fair'}"
          aria-selected="${activeTab === 'fair'}"
          class="brass-btn"
        >
          <span class="nb-tab-ico">${iconHtml('prop_ribbon_unveil')}</span>
          <span>Hội Chợ &amp; Đa Nhiệm</span>
          <span class="nb-tab-badge">${fairReadyTotal > 0 ? `${fairReadyTotal} sẵn` : `${cf.dailyRibbons}/300`}</span>
        </button>
      </div>
    `;

    const bindFeastTabSwitchers = () => {
      box.querySelectorAll<HTMLButtonElement>('[data-feast-tab]').forEach((tabBtn) => {
        tabBtn.addEventListener('click', () => {
          const nextTab = tabBtn.dataset.feastTab === 'fair' ? 'fair' : 'feast';
          if (hud.activeFeastTab === nextTab) return;
          hud.activeFeastTab = nextTab;
          questsUiRenderHarvestFeastDialog(hud);
        });
      });
    };

    if (activeTab === 'fair') {
      box.innerHTML = `${feastTabsHtml}${renderCountyFairAndMultitaskHtml(hud, nowMs)}`;
      box.dataset.activeFeastTab = 'fair';
      restoreModalScrollSnapshot(box, scrollSnap, Boolean(prevTab && prevTab !== 'fair'));
      bindFeastTabSwitchers();
      bindCountyFairAndMultitaskListeners(box, hud, () => questsUiRenderHarvestFeastDialog(hud));
      return;
    }

    const allClaimed = HARVEST_FEAST_TIERS.every((t) => claimedSet.has(t.tier));
    const nextLocked = HARVEST_FEAST_TIERS.find((t) => feast.points < t.pointsRequired);
    const nextUnclaimed = nextLocked ?? HARVEST_FEAST_TIERS.find((t) => !claimedSet.has(t.tier));
    const feastPerksHtml = `
      <section class="hs-feast-perks-card" aria-label="Đặc quyền Đại Tiệc Mùa Gặt">
        <div class="hs-feast-perks-head">
          <strong>⭐ 3 Đặc Quyền Mùa Tiệc</strong>
          <span class="hs-glance-chip" title="Mở tự động khi nhận thưởng các bậc 10, 20 và 30">🔓 Bậc 10 · 20 · 30</span>
        </div>
        <div class="hs-feast-perks-grid">
          ${perks.perks
            .map(
              (p) => `
              <div class="hs-feast-perk-pill ${p.active ? 'is-active' : 'is-locked'}" title="${escapeHtml(p.descVi)}">
                <div class="hs-feast-perk-top">
                  <span class="hs-feast-perk-tier">${p.tierRequired === 20 ? iconHtml('molly_apple_bakery') : feastIconHtml(p.icon)} Bậc ${p.tierRequired}</span>
                  <span class="hs-feast-perk-state">${p.active ? '✓ Đang bật' : '🔒 Chưa mở'}</span>
                </div>
                <div class="hs-feast-perk-desc">${escapeHtml(p.descVi)}</div>
              </div>
            `
            )
            .join('')}
        </div>
      </section>
    `;
    const endlessChestPct = Math.min(
      100,
      Math.round((perks.endlessPoints / Math.max(1, perks.endlessChestCost)) * 100)
    );
    const canClaimEndless =
      perks.endlessUnlocked &&
      (perks.endlessChestsAvailable > 0 || Boolean(hud.sim.state.sandboxMode));
    const endlessChestHtml = perks.endlessUnlocked
      ? `
        <section class="hs-feast-endless-card" aria-label="Rương Mùa Gặt Vô Tận">
          <div class="hs-feast-endless-top">
            <div>
              <div class="hs-feast-endless-title">🎁 Rương Mùa Gặt Vô Tận</div>
              <div class="hs-feast-endless-sub hs-glance-strip" title="Mỗi ${perks.endlessChestCost} điểm Đại Tiệc dư mở 1 rương: +65 Sickle, +1 Phân Ủ, +1 Bình Sương Mai, +1 Cát Thời Gian">
                <span class="hs-glance-chip">🍁 ${perks.endlessChestCost}/rương</span>
                <span class="hs-glance-chip is-gold">🪙 +65</span>
                <span class="hs-glance-chip">🌿 +1</span>
                <span class="hs-glance-chip">${iconHtml('ui_icon_herb_elixir')} +1</span>
                <span class="hs-glance-chip">⏳ +1</span>
                <span class="hs-glance-chip is-ok">✓ ×${perks.endlessChestsClaimed}</span>
              </div>
            </div>
            <button
              id="btnClaimEndlessFeastChest"
              type="button"
              class="brass-btn ${canClaimEndless ? 'gold-cta' : ''}"
              ${canClaimEndless ? '' : 'disabled'}
            >
              🎁 Mở Rương${perks.endlessChestsAvailable > 1 ? ` (×${perks.endlessChestsAvailable})` : ''}
            </button>
          </div>
          <div class="hs-feast-endless-meter-row">
            <div class="quest-bar" style="flex:1;margin:0;">
              <div class="quest-bar-fill" style="width:${endlessChestPct}%"></div>
            </div>
            <strong class="hs-feast-endless-pts">${perks.endlessPoints.toLocaleString('vi-VN')} / ${perks.endlessChestCost} 🍁</strong>
          </div>
        </section>
      `
      : '';

    const tiersHtml = HARVEST_FEAST_TIERS.map((tierDef) => {
      const isClaimed = claimedSet.has(tierDef.tier);
      const isUnlocked = feast.points >= tierDef.pointsRequired;
      const canClaim = isUnlocked && !isClaimed;
      const rewardLabel = formatHarvestFeastRewardVi(tierDef);
      const isGrand = tierDef.tier % 5 === 0;
      const stateClass = isClaimed
        ? 'is-claimed'
        : canClaim
          ? 'is-claimable'
          : 'is-locked';
      return `
        <article class="feast-tier-card ${stateClass} ${isGrand ? 'is-grand' : ''}">
          <div class="feast-tier-badge">
            <span class="feast-tier-num">#${tierDef.tier}</span>
            <span class="feast-tier-pts">🍁 ${tierDef.pointsRequired.toLocaleString('vi-VN')}</span>
          </div>
          <div class="feast-tier-main">
            <div class="feast-tier-title">
              <span>${feastIconHtml(tierDef.icon)} ${escapeHtml(tierDef.titleVi)}</span>
              ${isGrand ? '<span class="feast-grand-pill">Mốc lớn</span>' : ''}
            </div>
            <div class="feast-tier-reward">${escapeHtml(rewardLabel)}</div>
          </div>
          <div class="feast-tier-cta">
            ${
              isClaimed
                ? '<span class="feast-claimed-pill">✓</span>'
                : canClaim
                  ? `<button type="button" data-claim-feast-tier="${tierDef.tier}" class="brass-btn gold-cta">🎁 Nhận</button>`
                  : `<span class="feast-need-pill">Còn ${(tierDef.pointsRequired - feast.points).toLocaleString('vi-VN')} 🍁</span>`
            }
          </div>
        </article>
      `;
    }).join('');

    box.innerHTML = `
      ${feastTabsHtml}
      <div class="feast-hero-banner">
        <div class="feast-hero-top">
          <div>
            <div class="feast-hero-kicker">🍲 MÙA ${feast.seasonCycle}</div>
            <div class="feast-hero-points">🍁 ${feast.points.toLocaleString('vi-VN')} / ${maxPts.toLocaleString('vi-VN')}</div>
            <div class="feast-hero-sub hs-glance-strip">
              ${
                allClaimed
                  ? '<span class="hs-glance-chip is-ok">🎉 30/30 Bậc</span>'
                  : nextLocked
                    ? `<span class="hs-glance-chip is-gold">🎯 #${nextLocked.tier} · 🍁 ${nextLocked.pointsRequired.toLocaleString('vi-VN')}</span>`
                    : nextUnclaimed
                      ? `<span class="hs-glance-chip is-ok">🎁 Sẵn nhận #${nextUnclaimed.tier}</span>`
                      : ''
              }
            </div>
          </div>
          <div class="feast-hero-actions">
            ${
              claimableCount > 0
                ? `<button id="btnFeastClaimAll" type="button" class="brass-btn gold-cta">🎁 Nhận (${claimableCount})</button>`
                : ''
            }
            ${
              allClaimed
                ? `<button id="btnFeastNextSeason" type="button" class="brass-btn gold-cta">✨ Mùa ${feast.seasonCycle + 1}</button>`
                : ''
            }
          </div>
        </div>
        <progress class="ts-build-progress feast-progress-bar" max="100" value="${pct}" aria-label="Tiến độ Đại Tiệc Mùa Gặt"></progress>
        <div class="feast-earn-guide hs-glance-strip" aria-label="Điểm Đại Tiệc theo hoạt động">
          <span class="hs-glance-chip" title="Thu hoạch ruộng &amp; đồng cỏ: +5 đến +7 điểm">🌾 +5~7🍁</span>
          <span class="hs-glance-chip" title="Thu hoạch mẻ bánh &amp; đặc sản xưởng: +10 điểm">🥧 +10🍁</span>
          <span class="hs-glance-chip" title="Trả lời đúng tại Học Viện Thần Chú: +12 điểm">🪄 +12🍁</span>
          <span class="hs-glance-chip" title="Giao Đơn Hàng Cú: +22 điểm">🦉 +22🍁</span>
          <span class="hs-glance-chip" title="Lễ Cắt Băng Khánh Thành công trình mới: +25 điểm">${iconHtml('prop_ribbon_unveil')} +25🍁</span>
          <span class="hs-glance-chip" title="Thắng ván Bùa Gặt hoặc Khảo Thí: +28 đến +40 điểm">🧩 +28~40🍁</span>
        </div>
      </div>

      ${feastPerksHtml}
      ${endlessChestHtml}

      ${(() => {
        const activeFestDef =
          hud.sim.getActiveSeasonalFestivalDef() ?? SEASONAL_FESTIVAL_DEFS.lunar_tet;
        const festProg = ensureSeasonalFestivalState(hud.sim.state);
        const todayKey = getLocalDateKey();
        const liXiClaimedToday = festProg.lastLiXiClaimDayKey === todayKey;
        const isLiveFest = hud.sim.getActiveFestival() === activeFestDef.festival;
        const festPills = (
          [
            ['lunar_tet', '🏮 Tết Việt'],
            ['mid_autumn', '🥮 Trung Thu'],
            ['halloween', '🎃 Halloween'],
            ['christmas', `${iconHtml('yule_blue_spruce_starlight')} Giáng Sinh`],
          ] as const
        )
          .map(([fid, label]) => {
            const sel = activeFestDef.festival === fid;
            return `<button type="button" data-feast-switch-fest="${fid}" class="brass-btn ${sel ? 'gold-cta' : ''}" style="font-size:12px;padding:3px 8px;">${label}</button>`;
          })
          .join('');
        const tasksRows = activeFestDef.tasks
          .map((t) => {
            const done = festProg.claimedTaskIds.includes(t.id);
            const cur = hud.sim.getSeasonalFestivalTaskProgress(t.id);
            const canClaim = !done && (hud.sim.state.sandboxMode || cur >= t.target);
            return `
              <div class="quest-card-mini" style="margin-top:6px;" title="${escapeHtml(t.descVi)}">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <div>
                    <div style="font-size:13px;font-weight:700;">${feastIconHtml(activeFestDef.icon)} ${escapeHtml(t.titleVi)}</div>
                    <div class="hs-glance-strip" style="margin-top:3px;">
                      <span class="hs-glance-chip ${cur >= t.target ? 'is-ok' : ''}">${Math.min(cur, t.target)}/${t.target}</span>
                      <span class="hs-glance-chip is-gold">🪙 +${t.rewardSickle}</span>
                      ${t.rewardStars ? `<span class="hs-glance-chip is-gold">🌟 +${t.rewardStars}</span>` : ''}
                    </div>
                  </div>
                  ${
                    done
                      ? `<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>`
                      : `<button type="button" data-claim-seasonal-task="${t.id}" ${canClaim ? '' : 'disabled'} class="brass-btn ${canClaim ? 'gold-cta' : ''}" style="font-size:12px;padding:4px 10px;">🎁 Nhận</button>`
                  }
                </div>
              </div>
            `;
          })
          .join('');
        return `
          <section class="quest-card-mini" style="margin-bottom:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <div>
                <div style="font-size:13px;font-weight:700;">${escapeHtml(activeFestDef.kickerVi)}</div>
                <div style="font-size:12px;color:var(--ink-soft);">${escapeHtml(activeFestDef.buffSummaryVi)}</div>
              </div>
              ${
                activeFestDef.hasDailyLiXi && isLiveFest
                  ? `<button id="btnClaimTetLiXi" type="button" ${liXiClaimedToday ? 'disabled' : ''} class="brass-btn ${liXiClaimedToday ? '' : 'gold-cta'}" style="font-size:12px;padding:4px 10px;">${liXiClaimedToday ? '✓ Đã nhận Lộc Xuân' : '🏮 Nhận Lộc Xuân (+68 Sickle)'}</button>`
                  : ''
              }
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:4px;">${festPills}</div>
            ${tasksRows}
          </section>
        `;
      })()}

      <div class="feast-tier-list" role="list">
        ${tiersHtml}
      </div>
    `;
    box.dataset.activeFeastTab = 'feast';
    restoreModalScrollSnapshot(box, scrollSnap, Boolean(prevTab && prevTab !== 'feast'));
    bindFeastTabSwitchers();

    box.querySelector('#btnFeastClaimAll')?.addEventListener('click', () => {
      const res = hud.sim.claimAllHarvestFeastTiers();
      hud.showToast(res.msg, res.ok ? '🍁' : '⏳');
      hud.refreshAll();
    });

    box.querySelector('#btnFeastNextSeason')?.addEventListener('click', () => {
      const res = hud.sim.startNextHarvestFeastCycle();
      hud.showToast(res.msg, res.ok ? '✨' : '🍁');
      hud.refreshAll();
    });

    box.querySelector('#btnClaimEndlessFeastChest')?.addEventListener('click', () => {
      const res = hud.sim.claimEndlessHarvestFeastChest();
      if (!res.ok) hud.showToast(res.msg, '🍁');
      hud.refreshAll();
    });

    box.querySelectorAll<HTMLButtonElement>('[data-claim-feast-tier]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tierNum = Number(btn.dataset.claimFeastTier);
        if (!Number.isFinite(tierNum)) return;
        const res = hud.sim.claimHarvestFeastTier(tierNum);
        hud.showToast(res.msg, res.ok ? '🎁' : '🍁');
        hud.refreshAll();
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-feast-switch-fest]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const fid = btn.dataset.feastSwitchFest as FestivalType;
        hud.sim.state.settings.activeFestival = fid;
        hud.sim.saveToStorage();
        hud.refreshAll();
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-claim-seasonal-task]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tid = btn.dataset.claimSeasonalTask ?? '';
        if (!tid) return;
        const res = hud.sim.claimSeasonalFestivalTask(tid);
        hud.showToast(res.msg, res.ok ? '🏮' : '⏳');
        hud.refreshAll();
      });
    });

    box.querySelector('#btnClaimTetLiXi')?.addEventListener('click', () => {
      const res = hud.sim.claimDailyTetLiXi();
      hud.showToast(res.msg, res.ok ? '🏮' : '⏳');
      hud.refreshAll();
    });
}

export function questsUiRenderFinanceDialog(hud: GameHUD): void {
    const box = hud.root.querySelector('#financeDialogContent') as HTMLElement;
    const f = hud.sim.state.finance;
    const totalIn = f.gateRevenue + f.ticketRevenue + f.shopRevenue + f.harvestRevenue;
    const totalOut = f.staffWagesPaid + f.constructionSpent;
    const net = totalIn - totalOut;
    const wagePerCycle = hud.sim.getHourlyStaffWage();

    box.innerHTML = `
      <div class="grid-2col" style="margin-bottom:16px;">
        <div class="quest-card-mini">
          <h3 class="hs-section-title" style="color:#15803d;">📈 Thu</h3>
          <div style="font-size:13px;display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;"><span>🌾 Nông sản &amp; Đơn Cú</span><strong>+${f.harvestRevenue.toLocaleString('vi-VN')} Sickle</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>🍻 Cửa tiệm</span><strong>+${(f.shopRevenue + f.ticketRevenue + f.gateRevenue).toLocaleString('vi-VN')} Sickle</strong></div>
            <hr style="border:none;border-top:1px solid rgba(138,90,43,0.22);margin:2px 0;" />
            <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:700;color:#15803d;"><span>Tổng thu</span><strong>+${totalIn.toLocaleString('vi-VN')} Sickle</strong></div>
          </div>
        </div>

        <div class="quest-card-mini">
          <h3 class="hs-section-title" style="color:#9a3412;">📉 Chi</h3>
          <div style="font-size:13px;display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;"><span>🏗️ Xây &amp; Nâng sao</span><strong>-${f.constructionSpent.toLocaleString('vi-VN')} Sickle</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>🧦 Phụ tá (${wagePerCycle}/ca)</span><strong>-${f.staffWagesPaid.toLocaleString('vi-VN')} Sickle</strong></div>
            <hr style="border:none;border-top:1px solid rgba(138,90,43,0.22);margin:2px 0;" />
            <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:700;color:${net >= 0 ? '#15803d' : '#b45309'};">
              <span>Ròng</span><strong>${net >= 0 ? '+' : ''}${net.toLocaleString('vi-VN')} Sickle</strong>
            </div>
          </div>
        </div>
      </div>
      <div id="hpvnExchange"></div>
    `;
    renderFarmExchange(box.querySelector('#hpvnExchange') as HTMLElement, hud); // HPVN: Quầy Gringotts (src/hpvn/exchange.ts)
}

// HPVN: everything in the Cúp tab is the server's (src/hpvn/houseCup.ts); a fetch re-renders the open tab.
// Only a new reply re-renders: the cached answer (same object) would re-render, refetch the cache and loop forever.
function refreshHouseCup(hud: GameHUD) {
  const before = houseCup();
  return fetchHouseCup().then((cup) => {
    const dlg = hud.root.querySelector('#albumDialog') as HTMLDialogElement | null;
    if (cup !== before && dlg?.open && hud.activeAlbumTab === 'cup') questsUiRenderAlbumDialog(hud);
    const introDlg = hud.root.querySelector('#houseCupIntroDialog') as HTMLDialogElement | null;
    if (cup !== before && introDlg?.open) questsUiRenderHouseCupIntroDialog(hud);
    return cup;
  });
}

const CUP_DISCIPLINE_META: Record<HouseCupDisciplineId, { nameVi: string; spriteIcon: string }> = {
  match3: { nameVi: 'Bùa Gặt', spriteIcon: '/game/trang-trai-hang-soc/sprites/m3_farm_pinwheel.webp' },
  caro: { nameVi: 'Dò Mìn', spriteIcon: '/game/trang-trai-hang-soc/paintings/mines_flag.webp?v=flag1' },
  sudoku: { nameVi: 'Số Học', spriteIcon: '/game/trang-trai-hang-soc/sprites/m3_piece_scroll.webp' },
  chess: { nameVi: 'Bắn Cá', spriteIcon: '/game/trang-trai-hang-soc/paintings/plimpy_icon.webp?v=sea2' },
  blocks: { nameVi: 'Sinh Vật', spriteIcon: '/game/trang-trai-hang-soc/sprites/beast_niffler.webp' },
  jigsaw: { nameVi: 'Tranh Ghép', spriteIcon: '/game/trang-trai-hang-soc/sprites/ui_icon_jigsaw.webp' },
  block_blast: { nameVi: 'Khảm Ngọc', spriteIcon: '/game/trang-trai-hang-soc/sprites/res_brick.webp' },
  pvz: { nameVi: 'Vườn Thủ', spriteIcon: '/game/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp' },
  bubble_shooter: { nameVi: 'Bắn Bóng', spriteIcon: '/game/trang-trai-hang-soc/paintings/bubble-shooter/orb_rainbow.webp' },
  farm: { nameVi: 'Nông Trại', spriteIcon: '/game/trang-trai-hang-soc/sprites/ui_icon_crop_ottery_wheat.webp' },
  derby: { nameVi: 'Nông Trại', spriteIcon: '/game/trang-trai-hang-soc/sprites/ui_icon_crop_ottery_wheat.webp' },
};

function openHouseCupDiscipline(hud: GameHUD, discId: HouseCupDisciplineId): void {
  if (discId === 'match3') {
    hud.openMatch3Dialog();
  } else if (discId === 'farm') {
    const fs = hud.sim.getFarmScoreSummary();
    hud.showToast(
      `🌾 Nông Trại · Mốc #${fs.currentMilestone} (${fs.milestoneXp}/${fs.milestoneXpRequired} XP) · Mốc tuần ${fs.weeklyMilestonesCleared}/${fs.minMilestonesForHouseCup}!`,
      '🌾'
    );
  } else if (discId === 'derby') {
    hud.activeQuestTab = 'derby';
    questsUiRenderQuestDialog(hud);
    const qDlg = hud.root.querySelector('#questDialog') as HTMLDialogElement | null;
    if (qDlg && !qDlg.open) {
      qDlg.showModal();
    }
  } else {
    hud.openPuzzleArcadeDialog(discId);
  }
}

function buildHouseCupDisciplinesHtml(
  playerHouse: HouseName,
  noHouse: boolean,
  weeklyClearedByDisc?: Partial<Record<HouseCupDisciplineId, number>>,
  isF2Mode = false
): string {
  const summaries = houseCupDisciplineSummaries();
  if (summaries.length === 0) return '';
  const minStages = houseCupMinStagesForPoints();
  const cardsHtml = summaries
    .map((disc) => {
      const meta = CUP_DISCIPLINE_META[disc.id];
      const isDerby = disc.id === 'derby';
      const isFarm = disc.id === 'farm';
      const minRequired = isDerby ? HOUSE_CUP_DERBY_MIN_TASKS_FOR_POINTS : minStages;
      const unitWeekVi = isDerby ? 'việc tuần' : isFarm ? 'mốc tuần' : 'màn tuần';
      const unitShortVi = isDerby ? 'việc' : isFarm ? 'mốc' : 'màn';
      const myRow = disc.byHouse[playerHouse];
      const myWeeklyCleared = Math.max(0, Math.floor(weeklyClearedByDisc?.[disc.id] ?? 0));
      const isLeading = !noHouse && disc.leaderHouse !== null && myRow?.rank === 1 && myRow.rawPoints > 0;
      const leaderHtml = disc.leaderHouse
        ? `<span class="hs-cup-disc-lead" data-house="${disc.leaderHouse}">
            <img class="hs-cup-disc-crest" src="/game/trang-trai-hang-soc/sprites/crest-${disc.leaderHouse.toLowerCase()}.webp" alt="" width="16" height="16">
            <span>${disc.leaderHouse}</span>
            <strong>${disc.leaderRawPoints.toLocaleString('vi-VN')}</strong>
          </span>`
        : `<span class="hs-cup-disc-lead is-empty">Chưa có đội dẫn đầu</span>`;

      let statusText = 'Chưa phân Nhà';
      if (!noHouse && myRow) {
        if (myRow.rawPoints <= 0) {
          if (myWeeklyCleared > 0 && myWeeklyCleared < minRequired) {
            statusText = isF2Mode
              ? `Bạn: ${myWeeklyCleared}/${minRequired} ${unitWeekVi} · +0 đ`
              : `Bạn: ${myWeeklyCleared}/${minRequired} ${unitWeekVi} · +0 Cúp`;
          } else if (myWeeklyCleared >= minRequired) {
            statusText = `Nhà bạn: 0 đ · Bạn ${myWeeklyCleared} ${unitWeekVi}`;
          } else {
            statusText = isF2Mode ? 'Nhà bạn: 0 đ' : 'Nhà bạn: 0 đ (+0 Cúp)';
          }
        } else if (myRow.rank === 1) {
          if (isF2Mode) {
            statusText =
              myWeeklyCleared > 0 && myWeeklyCleared < minRequired
                ? `Hạng 1 · ${myRow.rawPoints.toLocaleString('vi-VN')} đ · Bạn ${myWeeklyCleared}/${minRequired} ${unitShortVi}`
                : `Hạng 1 · ${myRow.rawPoints.toLocaleString('vi-VN')} đ`;
          } else {
            statusText =
              myWeeklyCleared > 0 && myWeeklyCleared < minRequired
                ? `Hạng 1 · +${myRow.cupPoints} đ · Bạn ${myWeeklyCleared}/${minRequired} ${unitShortVi}`
                : `Hạng 1 · +${myRow.cupPoints} đ Cúp`;
          }
        } else {
          statusText = isF2Mode
            ? `Hạng ${myRow.rank} (${myRow.rawPoints.toLocaleString('vi-VN')} đ) · Kém ${myRow.gapToFirst.toLocaleString('vi-VN')}`
            : `Hạng ${myRow.rank} (+${myRow.cupPoints} đ) · Kém ${myRow.gapToFirst.toLocaleString('vi-VN')}`;
        }
      }

      return `
        <button type="button" class="hs-cup-disc-card${isLeading ? ' is-leading' : ''}" data-cup-play="${disc.id}">
          <span class="hs-cup-disc-head">
            <img class="hs-cup-disc-ico" src="${meta.spriteIcon}" alt="" width="22" height="22">
            <strong class="hs-cup-disc-name">${meta.nameVi}</strong>
            <span class="hs-cup-disc-cta">Đua</span>
          </span>
          ${leaderHtml}
          <span class="hs-cup-disc-me">${statusText}</span>
        </button>`;
    })
    .join('');

  return `
    <div class="hs-cup-disciplines">
      <div class="hs-cup-disc-title-row hs-glance-strip">
        <span class="hs-cup-kicker">⚔️ ${summaries.length} môn Cúp Nhà</span>
        <span class="hs-glance-chip" title="Chạm vào từng môn để vào thi đấu ghi điểm cho Nhà">👆 Chạm để đua</span>
      </div>
      <div class="hs-cup-disc-grid">${cardsHtml}</div>
    </div>`;
}

function bindHouseCupDisciplineButtons(
  box: HTMLElement,
  dialogId: '#houseCupIntroDialog' | '#albumDialog',
  hud: GameHUD
): void {
  if (typeof box.querySelectorAll !== 'function') return;
  box.querySelectorAll<HTMLButtonElement>('[data-cup-play]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.cupPlay as HouseCupDisciplineId | undefined;
      if (!id || !(id in CUP_DISCIPLINE_META)) return;
      (hud.root.querySelector(dialogId) as HTMLDialogElement | null)?.close();
      openHouseCupDiscipline(hud, id);
    });
  });
}

function buildHouseCupAlliancesHtml(
  playerHouse: HouseName,
  noHouse: boolean,
  cup: ReturnType<typeof houseCup>
): string {
  const [first, second] = houseCupAllianceStandings(noHouse ? null : playerHouse);
  const myAlliance = first.isPlayerAlliance ? first : second.isPlayerAlliance ? second : null;
  const balanceInfo = houseCupAllianceBalance();
  const winWeeks = balanceInfo?.windowWeeks ?? 3;
  const maxCapLabel = formatAllianceMultiplierVi(balanceInfo?.multiplierCap ?? 2.5);
  const sideHtml = (a: typeof first, slot: 'a' | 'b') => {
    const [h0, h1] = a.houses;
    const hasMult = a.balanceMultiplier > 1.005;
    const multLabel = hasMult ? formatAllianceMultiplierVi(a.balanceMultiplier) : '';
    const multBadge = hasMult
      ? `<span class="hs-cup-ally-mult" title="Hệ số cân bằng quân số khóa đầu tuần (TB ${winWeeks} tuần, tối đa ${maxCapLabel}×)">×${multLabel} cân quân số</span>`
      : '';
    const rawDetail =
      cup && hasMult && a.rawPoints > 0
        ? ` · Gốc ${a.rawPoints.toLocaleString('vi-VN')} đ`
        : '';
    return `
      <div class="hs-cup-ally-side${a.isPlayerAlliance ? ' is-mine' : ''}" data-slot="${slot}">
        <div class="hs-cup-ally-head">
          <span class="hs-cup-ally-crests">
            <img src="/game/trang-trai-hang-soc/sprites/crest-${h0.toLowerCase()}.webp" alt="${h0}" width="22" height="22">
            <img src="/game/trang-trai-hang-soc/sprites/crest-${h1.toLowerCase()}.webp" alt="${h1}" width="22" height="22">
          </span>
          <strong class="hs-cup-ally-pts">${cup ? `${a.points.toLocaleString('vi-VN')} đ` : '…'}</strong>
        </div>
        <div class="hs-cup-ally-name">${escapeHtml(a.nameVi)}${a.isPlayerAlliance ? '<span class="hs-cup-ally-badge">Liên minh bạn</span>' : ''}${multBadge}</div>
        <div class="hs-cup-ally-houses">${h0} + ${h1}${rawDetail}</div>
      </div>`;
  };

  const leadPct = Math.max(12, Math.min(88, first.sharePercent));
  const footHtml = myAlliance?.allyHouse
    ? `<div class="hs-cup-ally-foot hs-glance-strip"><span class="hs-glance-chip is-ok">🤝 Đồng minh tuần này: Nhà ${myAlliance.allyHouse}</span></div>`
    : '';

  return `
    <div class="hs-cup-alliances">
      <div class="hs-cup-ally-title-row">
        <span class="hs-cup-kicker">Liên Minh Tuần Này (2 vs 2)</span>
      </div>
      <div class="hs-cup-ally-vs">
        ${sideHtml(first, 'a')}
        <span class="hs-cup-ally-divider" aria-hidden="true">VS</span>
        ${sideHtml(second, 'b')}
      </div>
      <div class="hs-cup-tugbar" aria-hidden="true">
        <i class="is-a" style="width:${leadPct}%"></i>
        <i class="is-b" style="width:${100 - leadPct}%"></i>
      </div>
      ${footHtml}
    </div>`;
}

function extractLocalWeeklyClearedByDiscipline(
  records?: GameState['minigameLeaderboard'] extends infer L
    ? L extends { records?: infer R }
      ? R
      : never
    : never,
  weeklyDerby?: GameState['weeklyDerby'],
  farmScore?: GameState['farmScore']
): Partial<Record<HouseCupDisciplineId, number>> {
  const out: Partial<Record<HouseCupDisciplineId, number>> = {};
  const activeWeek = getActiveHouseCupWeekKey();
  if (records) {
    const ids = [
      'match3',
      'caro',
      'sudoku',
      'chess',
      'blocks',
      'jigsaw',
      'block_blast',
      'pvz',
      'bubble_shooter',
      'farm',
    ] as const;
    for (const id of ids) {
      const w = records[id]?.weekly;
      if (w && w.weekKey === activeWeek && w.stagesCleared > 0) {
        out[id] = Math.floor(w.stagesCleared);
      }
    }
  }
  if (farmScore && farmScore.weeklyWeekKey === activeWeek && farmScore.weeklyMilestonesCleared > 0) {
    out.farm = Math.max(out.farm ?? 0, Math.floor(farmScore.weeklyMilestonesCleared));
  }
  if (weeklyDerby && weeklyDerby.weekKey === activeWeek && weeklyDerby.tasksCompleted > 0) {
    out.derby = Math.floor(weeklyDerby.tasksCompleted);
  }
  return out;
}

function buildHouseCupStandingsHtml(
  playerHouse: HouseName,
  cup: ReturnType<typeof houseCup>,
  localPlays?: Partial<Record<HouseCupDisciplineId, number>>,
  weeklyClearedByDisc?: Partial<Record<HouseCupDisciplineId, number>>
): {
  alliancesHtml: string;
  prizeBannerHtml: string;
  listHtml: string;
  disciplinesHtml: string;
  isMedalMode: boolean;
  noHouse: boolean;
  perTier: number;
  bank: number;
} {
  const summaries = houseCupDisciplineSummaries();
  const isF2Mode = cup?.mode === 'f2';
  const isMedalMode = isF2Mode || cup?.mode === 'medals' || summaries.length > 0;
  const firstCounts = isMedalMode ? houseCupFirstPlaceCounts() : null;
  const houses = (['Gryffindor', 'Slytherin', 'Ravenclaw', 'Hufflepuff'] as HouseName[])
    .map((house) => ({ house, pts: houseWeekPoints(house), firsts: firstCounts?.[house] ?? 0 }))
    .sort((x, y) => y.pts - x.pts || y.firsts - x.firsts);
  const top = Math.max(1, houses[0].pts);
  const noHouse = cup?.house === null;
  const pts = (v: number) => `${v.toLocaleString('vi-VN')} đ`;
  const listHtml = houses
    .map((h) => {
      const mine = !noHouse && h.house === playerHouse;
      const crownTag = isMedalMode && h.firsts > 0
        ? `<span class="hs-cup-medals">${h.firsts} nhất môn</span>`
        : '';
      const name = `${h.house}${mine ? '<span class="hs-cup-you">Nhà bạn</span>' : ''}${crownTag}`;
      const crest = `<img class="hs-cup-crest" src="/game/trang-trai-hang-soc/sprites/crest-${h.house.toLowerCase()}.webp" alt="" width="32" height="32">`;
      const pct = Math.round((h.pts / top) * 100);
      return `
        <li class="hs-cup-row" data-house="${h.house}" data-mine="${mine}">
          ${crest}
          <span class="hs-cup-name">${name}</span>
          <span class="hs-cup-pts">${cup ? pts(h.pts) : '…'}</span>
          <span class="hs-cup-bar"><i style="width:${pct}%"></i></span>
        </li>`;
    })
    .join('');
  const perTier = cup?.perTier ?? 300;
  const bank = Math.min(perTier, cup?.memberBank ?? 0);
  const alliancesHtml = buildHouseCupAlliancesHtml(playerHouse, noHouse, cup);
  const [leadingAlliance, trailingAlliance] = houseCupAllianceStandings(noHouse ? null : playerHouse);
  const playerAlliance = leadingAlliance.isPlayerAlliance
    ? leadingAlliance
    : trailingAlliance.isPlayerAlliance
      ? trailingAlliance
      : null;
  const prizeBannerHtml = buildAllianceWeeklyRewardBannerHtml({
    cup,
    leadingAlliance,
    playerAlliance,
    noHouse,
    localPlays,
  });
  const disciplinesHtml = isMedalMode
    ? buildHouseCupDisciplinesHtml(playerHouse, noHouse, weeklyClearedByDisc, isF2Mode)
    : '';
  return { alliancesHtml, prizeBannerHtml, listHtml, disciplinesHtml, isMedalMode, noHouse, perTier, bank };
}

/** Mở pop-up thông tin Cúp 4 Nhà Hogwarts (khi mới vào game). */
export function questsUiOpenHouseCupIntroDialog(hud: GameHUD): void {
  hud.hasShownHouseCupIntro = true;
  hud.closeHudPopovers();
  questsUiRenderHouseCupIntroDialog(hud);
  const dlg = hud.root.querySelector('#houseCupIntroDialog') as HTMLDialogElement | null;
  if (dlg && !dlg.open) {
    dlg.showModal();
  }
}

/** Dựng nội dung pop-up thông tin Cúp 4 Nhà Hogwarts từ dữ liệu máy chủ HPVN. */
export function questsUiRenderHouseCupIntroDialog(hud: GameHUD): void {
  const box = hud.root.querySelector('#houseCupIntroDialogContent') as HTMLElement | null;
  if (!box) return;
  const playerHouse = hud.sim.getPlayerHouse();
  const cup = houseCup();
  refreshHouseCup(hud).catch(() => {});

  const { alliancesHtml, prizeBannerHtml, listHtml, disciplinesHtml, isMedalMode, noHouse, perTier, bank } =
    buildHouseCupStandingsHtml(
      playerHouse,
      cup,
      hud.sim.state.minigamePlays,
      extractLocalWeeklyClearedByDiscipline(
        hud.sim.state.minigameLeaderboard?.records,
        hud.sim.state.weeklyDerby,
        hud.sim.state.farmScore
      )
    );
  const tierNum = cup?.memberTier ?? 1;
  const dailyCap = cup?.memberDailyCap ?? 0;
  const todayPts = cup?.memberTodayPoints ?? 0;
  const summaries = houseCupDisciplineSummaries();
  const hasFarmInGrid = summaries.some((s) => s.id === 'farm' || s.id === 'derby');
  const crestSrc = noHouse
    ? '/game/trang-trai-hang-soc/sprites/ui_trophy_cup.webp'
    : `/game/trang-trai-hang-soc/sprites/crest-${playerHouse.toLowerCase()}.webp`;
  const todayLabel =
    isMedalMode && (cup?.unlimited || dailyCap === 0)
      ? `Hôm nay: ${todayPts.toLocaleString('vi-VN')} đ`
      : `Hôm nay: ${todayPts.toLocaleString('vi-VN')}${dailyCap > 0 ? `/${dailyCap.toLocaleString('vi-VN')}` : ''} đ`;
  const subText = noHouse
    ? 'Chưa phân Nhà'
    : cup
      ? `${todayLabel} · Cúp Đợt ${tierNum}: ${bank.toLocaleString('vi-VN')}/${perTier.toLocaleString('vi-VN')} đ`
      : 'Đang tải…';

  box.innerHTML = `
    <div class="hs-cup hs-cup-intro">
      <div class="hs-cup-intro-hero" data-house="${noHouse ? '' : escapeHtml(playerHouse)}">
        <img class="hs-cup-intro-crest" src="${crestSrc}" alt="" width="40" height="40" />
        <div class="hs-cup-intro-copy">
          <span class="hs-cup-kicker">${cup?.weekKey ? `Mùa giải Tuần ${escapeHtml(cup.weekKey)}` : 'Cúp 4 Nhà'}</span>
          <strong class="hs-cup-intro-title">${noHouse ? 'Chưa phân Nhà trên HPVN' : `Nhà ${escapeHtml(playerHouse)}`}</strong>
          <span class="hs-cup-intro-sub">${subText}</span>
        </div>
      </div>

      ${alliancesHtml}
      ${prizeBannerHtml}
      <ol class="hs-cup-list hs-cup-intro-standings">${listHtml}</ol>
      ${disciplinesHtml}

      <div class="hs-dlg-actions">
        <button id="btnCupIntroPlay" type="button" class="brass-btn">Thi đấu ngay</button>
        ${hasFarmInGrid ? '' : '<button type="button" data-cup-play="derby" class="brass-btn">🏆 Derby</button>'}
        <button id="btnCupIntroClose" type="button" class="brass-btn gold-cta">Vào trang trại</button>
      </div>
    </div>
  `;

  box.querySelector('#btnCupIntroClose')?.addEventListener('click', () => {
    (hud.root.querySelector('#houseCupIntroDialog') as HTMLDialogElement | null)?.close();
  });

  box.querySelector('#btnCupIntroPlay')?.addEventListener('click', () => {
    (hud.root.querySelector('#houseCupIntroDialog') as HTMLDialogElement | null)?.close();
    const last = hud.sim.getLastPlayedMinigame();
    if (isMedalMode) {
      const activeIds = new Set<string>(summaries.map((s) => s.id));
      if (last !== 'seedquiz' && activeIds.has(last)) {
        openHouseCupDiscipline(hud, last as HouseCupDisciplineId);
        return;
      }
      // Prefer the closest trailing discipline for the player's House when switching from an unscored game
      if (!noHouse && summaries.length > 0) {
        const trailing = summaries
          .filter((s) => (s.byHouse[playerHouse]?.rank ?? 4) > 1)
          .sort((a, b) => (a.byHouse[playerHouse]?.gapToFirst ?? 0) - (b.byHouse[playerHouse]?.gapToFirst ?? 0));
        if (trailing.length > 0) {
          openHouseCupDiscipline(hud, trailing[0].id);
          return;
        }
      }
    }
    if (
      last === 'caro' ||
      last === 'sudoku' ||
      last === 'chess' ||
      last === 'blocks' ||
      last === 'jigsaw' ||
      last === 'block_blast' ||
      last === 'pvz' ||
      last === 'bubble_shooter'
    ) {
      hud.openPuzzleArcadeDialog(last);
    } else {
      hud.openMatch3Dialog();
    }
  });

  bindHouseCupDisciplineButtons(box, '#houseCupIntroDialog', hud);
}

export function questsUiRenderAlbumDialog(hud: GameHUD): void {
    const box = hud.root.querySelector('#albumDialogContent') as HTMLElement;
    const prevTabSig = box.dataset.activeAlbumTabSig ?? '';
    const nextTabSig = `${hud.activeAlbumTab}:${hud.activeProfileSubTab}`;
    const scrollSnap = captureModalScrollSnapshot(box);
    const st = hud.sim.homeStateWhileVisiting ?? hud.sim.state;
    hud.sim.checkAndToastAchievements();
    const ret = ensureRetentionState(st);
    const codex = getAchievementCodexSummary(st);
    const claimableAchCount = ACHIEVEMENT_REGISTRY.filter((a) => {
      const e = ret.achievements[a.id];
      return Boolean(e?.unlockedAt && !e?.claimedAt);
    }).length;
    const maxLoginDay = hud.sim.getUnlockedLoginDayMax(st);
    const claimableLoginCount = DAY_1_TO_7_REWARDS.filter(
      (d) => d.day <= maxLoginDay && !ret.claimedLoginDays.includes(d.day)
    ).length;
    const almanacSummary = hud.sim.evaluateCollectionAlmanac();
    const decoBookSets = hud.sim.getDecoCollectionBookSets();
    const claimableDecoSetCount = decoBookSets.filter((s) => s.canClaim).length;
    const almanacTotalBadge = almanacSummary.claimableCount + claimableDecoSetCount;
    const totalProfileBadge = claimableAchCount + claimableLoginCount + almanacTotalBadge;

    // HPVN: unified Hồ Sơ, Cúp Nhà & Bảng Xếp Hạng hub (Đợt 8).
    const tab = (id: GameHUD['activeAlbumTab'], label: string, badge = 0) =>
      `<button type="button" role="tab" data-atab="${id}" aria-selected="${hud.activeAlbumTab === id}" class="hs-tab">${label}${
        badge > 0 ? `<span class="hs-tab-badge">${badge}</span>` : ''
      }</button>`;
    const tabsHtml = `
      <div class="hs-tabs" role="tablist" aria-label="Hồ Sơ, Cúp &amp; Xếp Hạng">
        ${tab('profile', 'Hồ sơ', totalProfileBadge)}${tab('cup', 'Cúp Nhà')}${tab('leaderboard', 'Xếp hạng')}
      </div>
    `;

    let bodyHtml = '';
    if (hud.activeAlbumTab === 'cup') {
      const playerHouse = hud.sim.getPlayerHouse();
      // HPVN: server numbers only (week totals per HPVN house, the member's day and milestone bank); nothing local.
      const cup = houseCup();
      refreshHouseCup(hud).catch(() => {});
      const { alliancesHtml, prizeBannerHtml, listHtml, disciplinesHtml, noHouse, perTier, bank } =
        buildHouseCupStandingsHtml(
          playerHouse,
          cup,
          st.minigamePlays,
          extractLocalWeeklyClearedByDiscipline(st.minigameLeaderboard?.records, st.weeklyDerby, st.farmScore)
        );
      const pts = (v: number) => `${v.toLocaleString('vi-VN')} đ`;
      const row = (lead: string, name: string, value: string, pct: number | null, house = '', mine = false) => `
        <li class="hs-cup-row"${house ? ` data-house="${house}" data-mine="${mine}"` : ''}>
          ${lead || '<span></span>'}
          <span class="hs-cup-name">${name}</span>
          <span class="hs-cup-pts">${value}</span>
          ${pct === null ? '' : `<span class="hs-cup-bar"><i style="width:${pct}%"></i></span>`}
        </li>`;
      const meHtml = cup
        ? noHouse
          ? row('', 'Chưa phân Nhà trên HPVN', '0 đ', null)
          : row('', 'Hôm nay', pts(cup.memberTodayPoints), null) +
            row('', `Đợt ${cup.memberTier}`, `${bank} / ${pts(perTier)}`, Math.round((bank / perTier) * 100))
        : '';

      bodyHtml = `
        <div class="hs-cup">
          <div class="hs-cup-kicker hs-cup-kicker-row hs-glance-strip">
            <span class="hs-glance-chip">📅 ${cup?.weekKey ? `Tuần ${escapeHtml(cup.weekKey)}` : 'Đang tải…'}</span>
            ${!noHouse && cup ? `<span class="hs-glance-chip is-gold">🔥 ${pts(cup.memberTodayPoints)} hôm nay</span>` : ''}
            ${!noHouse && cup ? `<span class="hs-glance-chip">🏆 Đợt ${cup.memberTier}: ${bank}/${perTier}</span>` : ''}
            <button type="button" id="btnOpenLeaderboardFromCup" class="brass-btn hs-cup-info-btn" title="Mở Bảng Xếp Hạng chi tiết từng môn">🏆 BXH từng môn</button>
          </div>
          ${alliancesHtml}
          ${prizeBannerHtml}
          <ol class="hs-cup-list">${listHtml}</ol>
          ${disciplinesHtml}
          ${meHtml ? `<ul class="hs-cup-me">${meHtml}</ul>` : ''}
        </div>
      `;
    } else if (hud.activeAlbumTab === 'leaderboard') {
      bodyHtml = `<div id="leaderboardTabMount"></div>`;
    } else {
      const playerHouse = hud.sim.getPlayerHouse();
      const cup = houseCup();
      const noHouse = cup?.house === null;
      const crestSrc = noHouse
        ? '/game/trang-trai-hang-soc/sprites/ui_trophy_cup.webp'
        : `/game/trang-trai-hang-soc/sprites/crest-${playerHouse.toLowerCase()}.webp`;
      const houseTag = noHouse ? 'Chưa phân Nhà' : playerHouse;
      const psubBtn = (id: GameHUD['activeProfileSubTab'], label: string, badge = 0) =>
        `<button type="button" role="tab" data-psub="${id}" aria-selected="${hud.activeProfileSubTab === id}" class="lb-scope-pill ${hud.activeProfileSubTab === id ? 'active' : ''}">${label}${
          badge > 0 ? `<span class="hs-tab-badge">${badge}</span>` : ''
        }</button>`;

      let subBodyHtml = '';
      if (hud.activeProfileSubTab === 'achievements') {
        const nowAch = Date.now();
        const metricByCat: Record<AchievementCategory, number> = {
          farm: getCategoryMetricValue(st, 'farm', nowAch),
          building: getCategoryMetricValue(st, 'building', nowAch),
          puzzle: getCategoryMetricValue(st, 'puzzle', nowAch),
          language: getCategoryMetricValue(st, 'language', nowAch),
          social: getCategoryMetricValue(st, 'social', nowAch),
          collection: getCategoryMetricValue(st, 'collection', nowAch),
        };
        const catFilterPills: Array<[AchievementCategory | 'all', string]> = [
          ['all', 'Tất cả'],
          ['farm', 'Mùa vụ'],
          ['building', 'Kiến trúc'],
          ['puzzle', 'Khảo thí'],
          ['language', 'Đa ngữ'],
          ['social', 'Xã hội'],
          ['collection', 'Sưu tầm'],
        ];
        const activeCat = hud.activeAchievementFilterCat ?? 'all';
        // ready-to-claim first, otherwise registry order
        const visibleAchievements = ACHIEVEMENT_REGISTRY.filter((def) => activeCat === 'all' || def.category === activeCat)
          .slice()
          .sort((a, b) => {
            const ready = (id: string) => (ret.achievements[id]?.unlockedAt && !ret.achievements[id]?.claimedAt ? 1 : 0);
            return ready(b.id) - ready(a.id);
          });
        subBodyHtml = `
          <div class="quest-card-mini">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
              <h3 class="hs-section-title" style="margin:0;">52 Thành tựu</h3>
              <span style="font-size:12px;font-weight:700;color:var(--ink-gold);">${codex.unlocked}/${codex.total} (${codex.completionPct}%)</span>
              ${
                claimableAchCount > 0
                  ? `<button id="btnClaimAllAchievements" type="button" class="brass-btn gold-cta" style="min-height:40px;padding:0 12px;font-size:12px;">Nhận tất cả (${claimableAchCount})</button>`
                  : ''
              }
            </div>
            <progress max="${codex.total}" value="${codex.unlocked}" style="width:100%;margin-bottom:8px;"></progress>
            <div class="lb-scope-pills" role="group" aria-label="Lọc thành tựu theo nhóm">
              ${catFilterPills
                .map(
                  ([id, label]) =>
                    `<button type="button" data-ach-cat="${id}" aria-pressed="${activeCat === id}" class="lb-scope-pill ${activeCat === id ? 'active' : ''}">${label}</button>`
                )
                .join('')}
            </div>
          </div>
          <div class="aaa-codex-scroll">
            ${visibleAchievements.map((def) => {
              const entry = ret.achievements[def.id];
              const unlocked = Boolean(entry?.unlockedAt);
              const claimed = Boolean(entry?.claimedAt);
              const curVal = Math.min(def.target, Math.max(0, metricByCat[def.category] ?? 0));
              const curLabel = curVal.toLocaleString('vi-VN');
              const targetLabel = def.target.toLocaleString('vi-VN');
              return `
                <div class="aaa-ach-card" data-ach-card="${def.id}" data-unlocked="${unlocked}">
                  <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                    <div style="min-width:0;flex:1;">
                      <div class="hs-card-title">${def.titleVi}</div>
                      <div style="font-size:12px;color:var(--ink-soft);">${def.descVi} · <strong>+${def.rewardSickle} Sickle, +${def.rewardStars} 🌟</strong></div>
                      ${
                        unlocked
                          ? ''
                          : `<progress max="${def.target}" value="${curVal}" style="width:100%;max-width:220px;height:6px;margin-top:4px;"></progress>`
                      }
                    </div>
                  </div>
                  <div data-ach-cta style="flex-shrink:0;text-align:right;">
                    ${
                      claimed
                        ? `<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>`
                        : unlocked
                          ? `<button type="button" data-claim-ach="${def.id}" class="brass-btn gold-cta" style="min-height:40px;padding:0 12px;font-size:12px;">Nhận</button>`
                          : `<span style="font-size:11px;font-weight:700;color:var(--ink-soft);">${curLabel}/${targetLabel}</span>`
                    }
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      } else if (hud.activeProfileSubTab === 'friendship') {
        const period = hud.sim.getRealTimePeriod();
        const todayKey = getVietnamCalendarKey();
        subBodyHtml = `
          <div class="quest-card-mini">
            <h3 class="hs-section-title">Phim cốt truyện</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;">
              ${STORY_CUTSCENE_CHAPTERS.map((chap) => {
                const unlocked = st.level >= chap.unlockLevel || hud.sim.isHeadmasterPreview;
                return `
                  <div class="aaa-slot-card">
                    <div style="font-size:13px;font-weight:700;">${chap.titleVi}</div>
                    <div style="font-size:11px;color:var(--ink-soft);">Cấp ${chap.unlockLevel}</div>
                    <button type="button" data-play-cutscene="${chap.id}" ${unlocked ? '' : 'disabled'} class="brass-btn ${unlocked ? 'gold-cta' : ''}" style="min-height:40px;font-size:12px;padding:0 10px;">
                      ${unlocked ? 'Xem' : `Cấp ${chap.unlockLevel}`}
                    </button>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
          <div class="aaa-codex-scroll">
            ${VALLEY_VILLAGER_PROFILES.map((v) => {
              const sched = getNpcScheduleForPeriod(v.id, period);
              const f = ret.npcFriendship[v.id] ?? { villagerId: v.id, level: 1, xp: 0 };
              const nextXp = f.level * 60;
              const talkedToday = f.lastTalkedDayKey === todayKey;
              const giftedToday = f.lastGiftedDayKey === todayKey;
              const gMeta = VILLAGER_AFFECTION_GIFT_META[v.id];
              const keepsakeClaimed = Boolean(f.claimedMilestones?.includes(5));
              const canClaimKeepsake = !keepsakeClaimed && (f.level >= 5 || st.sandboxMode);
              return `
                <div class="aaa-slot-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <div>
                      <strong class="hs-card-title">${v.nameVi}</strong>
                      <span style="font-size:12px;color:var(--ink-soft);"> · ${v.titleVi}</span>
                    </div>
                    <span style="font-size:12px;font-weight:700;color:var(--berry);">Cấp ${f.level}/10 (${f.xp}/${nextXp})</span>
                  </div>
                  <div style="font-size:12px;color:var(--ink-soft);">${sched.activityVi}</div>
                  <div style="display:flex;flex-wrap:wrap;gap:6px;">
                    <button type="button" data-npc-talk="${v.id}" data-choice="0" ${talkedToday ? 'disabled' : ''} class="brass-btn" style="min-height:40px;font-size:12px;padding:0 10px;">
                      ${talkedToday ? '✓ Đã trò chuyện' : 'Trò chuyện (+35 XP)'}
                    </button>
                    ${
                      talkedToday
                        ? ''
                        : `<button type="button" data-npc-talk="${v.id}" data-choice="1" class="brass-btn" style="min-height:40px;font-size:12px;padding:0 10px;">Gợi chuyện (+25 XP)</button>`
                    }
                    ${
                      keepsakeClaimed
                        ? `<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);align-self:center;">✓ ${escapeHtml(gMeta.keepsakeNameVi)}</span>`
                        : `<button type="button" data-npc-keepsake="${v.id}" ${canClaimKeepsake ? '' : 'disabled'} class="brass-btn ${canClaimKeepsake ? 'gold-cta' : ''}" style="min-height:40px;font-size:12px;padding:0 10px;" title="${escapeHtml(gMeta.keepsakeBonusVi)}">🎁 Kỷ vật Lv.5</button>`
                    }
                  </div>
                  <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;">
                    ${
                      giftedToday && !st.sandboxMode
                        ? `<span style="font-size:11px;font-weight:700;color:var(--farm-green-text);">✓ Hôm nay đã tặng quà thân thiết</span>`
                        : gMeta.favoriteGifts
                            .map((gid) => {
                              const im = getFarmItemMeta(gid);
                              const have = hud.sim.getFarmItemCount(gid);
                              const canGift = st.sandboxMode || have >= 1;
                              return `<button type="button" data-npc-gift="${v.id}" data-gift-item="${gid}" ${canGift ? '' : 'disabled'} class="brass-btn ${canGift ? 'gold-cta' : ''}" style="min-height:34px;font-size:11px;padding:2px 8px;">💝 Tặng ${escapeHtml(im.name)} (${st.sandboxMode ? '∞' : have})</button>`;
                            })
                            .join('')
                    }
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      } else if (hud.activeProfileSubTab === 'almanac') {
        const alm = almanacSummary;
        const chaptersHtml = alm.chapters
          .map((ch) => {
            const pct = Math.min(100, Math.round((ch.discoveredCount / Math.max(1, ch.totalCount)) * 100));
            const chips = ch.sampleEntries
              .map(
                (en) =>
                  `<span class="owl-rew-pill ${en.unlocked ? 'xp' : ''}" style="opacity:${en.unlocked ? '1' : '0.45'};font-size:11px;">${en.icon} ${escapeHtml(en.nameVi)}</span>`
              )
              .join('');
            return `
              <div class="quest-card-mini" style="margin-bottom:8px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <div>
                    <div style="font-size:13px;font-weight:700;">${ch.icon} ${escapeHtml(ch.titleVi)}</div>
                    <div style="font-size:12px;color:var(--ink-soft);">${escapeHtml(ch.subtitleVi)} · ${escapeHtml(ch.rewardLabelVi)}</div>
                  </div>
                  ${
                    ch.claimed
                      ? `<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>`
                      : `<button type="button" data-claim-almanac="${ch.id}" ${ch.canClaim ? '' : 'disabled'} class="brass-btn ${ch.canClaim ? 'gold-cta' : ''}" style="font-size:12px;padding:4px 10px;">🎁 Nhận chương</button>`
                  }
                </div>
                <div class="quest-bar" style="margin:6px 0;"><div class="quest-bar-fill" style="width:${pct}%"></div></div>
                <div style="display:flex;flex-wrap:wrap;gap:4px;">${chips}</div>
              </div>
            `;
          })
          .join('');
        const grandHtml = `
          <div class="quest-card-mini" style="margin-bottom:8px;" title="Hoàn thành cả 4 Chương Bách Khoa để nhận danh hiệu Đại Học Giả vĩnh viễn">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <div>
                <div style="font-size:13px;font-weight:700;">🏆 Đại Học Giả Bách Khoa</div>
                <div class="hs-glance-strip" style="margin-top:3px;">
                  <span class="hs-glance-chip">📚 4/4 chương</span>
                  <span class="hs-glance-chip is-gold">🪙 +190</span>
                  <span class="hs-glance-chip is-gold">🌟 +2</span>
                </div>
              </div>
              ${
                alm.grandTrophyClaimed
                  ? `<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Danh hiệu vĩnh viễn</span>`
                  : `<button type="button" data-claim-almanac="grand_trophy" ${alm.allChaptersClaimed || st.sandboxMode ? '' : 'disabled'} class="brass-btn ${alm.allChaptersClaimed || st.sandboxMode ? 'gold-cta' : ''}" style="font-size:12px;padding:4px 10px;">🏆 Nhận Đại Cúp</button>`
              }
            </div>
          </div>
        `;
        const claimedDecoCount = decoBookSets.filter((s) => s.claimed).length;
        const decoBookHtml = `
          <section class="hs-deco-book-section" aria-label="Sổ Bộ Sưu Tập Trang Trí">
            <div class="hs-deco-book-head">
              <h3 class="hs-section-title" style="margin:0;">🏆 Bộ Sưu Tập Trang Trí (${claimedDecoCount}/${decoBookSets.length})</h3>
              <span class="hs-glance-chip" title="Sở hữu đủ mốc trang trí của từng bộ để mở thưởng">🎁 Đủ mốc → Nhận thưởng</span>
            </div>
            <div class="hs-deco-book-grid">
              ${decoBookSets
                .map((s) => {
                  const setPct = Math.min(100, Math.round((s.owned / Math.max(1, s.milestoneTarget)) * 100));
                  const stateCls = s.claimed ? 'is-claimed' : s.canClaim ? 'is-ready' : '';
                  return `
                    <article class="hs-deco-book-card ${stateCls}">
                      <div class="hs-deco-book-top">
                        <strong class="hs-deco-book-name">${s.emoji} ${escapeHtml(s.titleVi)}</strong>
                        <span class="hs-deco-book-count">${s.owned}/${s.total}</span>
                      </div>
                      <div class="quest-bar" style="height:6px;margin:4px 0;">
                        <div class="quest-bar-fill" style="width:${setPct}%"></div>
                      </div>
                      <div class="hs-deco-book-foot">
                        <span class="hs-deco-book-rew">${escapeHtml(s.rewardLabelVi)}</span>
                        ${
                          s.claimed
                            ? `<span class="hs-deco-status is-claimed">✓ Đã nhận</span>`
                            : s.canClaim
                              ? `<button type="button" class="brass-btn gold-cta hs-deco-claim-btn" data-claim-deco-set="${escapeHtml(s.id)}">🎁 Nhận Thưởng Bộ</button>`
                              : `<span class="hs-deco-status is-locked">${s.owned}/${s.milestoneTarget} món</span>`
                        }
                      </div>
                    </article>
                  `;
                })
                .join('')}
            </div>
          </section>
        `;
        subBodyHtml = grandHtml + chaptersHtml + decoBookHtml;
      } else {
        subBodyHtml = `
          <div class="quest-card-mini">
            <h3 class="hs-section-title">Điểm danh 7 ngày</h3>
            <div class="aaa-slot-grid">
              ${DAY_1_TO_7_REWARDS.map((d) => {
                const claimed = ret.claimedLoginDays.includes(d.day);
                const canClaim = !claimed && d.day <= maxLoginDay;
                return `
                  <div class="aaa-slot-card">
                    <div style="font-size:13px;font-weight:700;">${d.titleVi}</div>
                    <div style="font-size:12px;color:var(--ink-soft);">
                      +${d.galleons} Sickle · +${d.magicStars} 🌟${d.phoenixTalismans > 0 ? ` · +${d.phoenixTalismans} Bùa` : ''}
                    </div>
                    ${
                      claimed
                        ? `<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>`
                        : `<button type="button" data-claim-login="${d.day}" ${canClaim ? '' : 'disabled'} class="brass-btn ${canClaim ? 'gold-cta' : ''}" style="min-height:40px;font-size:12px;padding:0 10px;">
                            ${canClaim ? 'Nhận' : 'Chờ mở'}
                          </button>`
                    }
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }

      const currentRobeId: StrollRobeId = st.settings.strollRobeId ?? 'burrow_classic';
      const robePillsHtml = STROLL_ROBE_ORDER.map((rid) => {
        const meta = STROLL_ROBE_WARDROBE[rid];
        const active = rid === currentRobeId;
        return `
          <button
            type="button"
            class="hs-robe-pill ${active ? 'is-active' : ''}"
            data-stroll-robe="${rid}"
            aria-pressed="${active}"
          >
            <span class="hs-robe-swatch" style="background:${meta.scarfPrimary};border-color:${meta.scarfAccent};" aria-hidden="true"></span>
            <span>${escapeHtml(meta.labelVi)}</span>
          </button>
        `;
      }).join('');

      bodyHtml = `
        <div class="hs-profile-card" data-house="${escapeHtml(playerHouse)}">
          <img class="hs-profile-crest" src="${crestSrc}" alt="" width="36" height="36" />
          <div class="hs-profile-info">
            <div class="hs-profile-head">
              <strong class="hs-profile-name">${escapeHtml(st.parkName)}</strong>
              <span class="hs-profile-house">${escapeHtml(houseTag)}</span>
            </div>
            <div class="hs-profile-meta hs-glance-strip">
              <span class="hs-glance-chip">⭐ Lv.${st.level}</span>
              <span class="hs-glance-chip">${escapeHtml(getPlayerTitle(st.level))}</span>
              <span class="hs-glance-chip is-gold">🌟 ${(st.match3?.stars ?? 0).toLocaleString('vi-VN')}</span>
              <span class="hs-glance-chip">🏆 ${codex.unlocked}/${codex.total}</span>
            </div>
          </div>
        </div>
        <div class="hs-robe-bar" role="group" aria-label="Trang phục đi dạo Hang Sóc">
          <span class="hs-robe-bar-label">✨ Áo đi dạo:</span>
          <div class="hs-robe-pills">${robePillsHtml}</div>
        </div>
        <div class="lb-scope-pills hs-profile-subtabs" role="tablist" aria-label="Chi tiết hồ sơ">
          ${psubBtn('login7', 'Điểm danh', claimableLoginCount)}${psubBtn('achievements', 'Thành tựu', claimableAchCount)}${psubBtn('friendship', 'Dân làng')}${psubBtn('almanac', 'Bách khoa', almanacTotalBadge)}
        </div>
        ${subBodyHtml}
      `;
    }

    box.innerHTML = tabsHtml + bodyHtml;
    box.dataset.activeAlbumTabSig = nextTabSig;
    restoreModalScrollSnapshot(box, scrollSnap, Boolean(prevTabSig && prevTabSig !== nextTabSig));

    if (hud.activeAlbumTab === 'leaderboard') {
      const mount = box.querySelector('#leaderboardTabMount') as HTMLElement | null;
      if (hud.leaderboardModal) {
        hud.leaderboardModal.render(mount);
      } else {
        if (mount) mount.innerHTML = `<p class="hs-lb-note">Đang tải…</p>`;
        void hud.getLeaderboardModal().then((m) => {
          m.configure(hud.sim.getLastPlayedMinigame());
          if (hud.activeAlbumTab === 'leaderboard') {
            m.render();
            m.syncCloud();
          }
        }, () => {});
      }
    }

    box.querySelector('#btnOpenLeaderboardFromCup')?.addEventListener('click', () => {
      hud.openLeaderboardDialog();
    });
    box.querySelector('#btnOpenCupIntroFromTab')?.addEventListener('click', () => {
      (hud.root.querySelector('#albumDialog') as HTMLDialogElement | null)?.close();
      questsUiOpenHouseCupIntroDialog(hud);
    });
    bindHouseCupDisciplineButtons(box, '#albumDialog', hud);

    box.querySelectorAll<HTMLButtonElement>('[data-atab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.dataset.atab as GameHUD['activeAlbumTab'];
        hud.activeAlbumTab = nextTab;
        questsUiRenderAlbumDialog(hud);
        if (nextTab === 'leaderboard' && hud.leaderboardModal) {
          hud.leaderboardModal.syncCloud();
        }
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-psub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        hud.activeProfileSubTab = btn.dataset.psub as GameHUD['activeProfileSubTab'];
        questsUiRenderAlbumDialog(hud);
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-stroll-robe]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rid = btn.dataset.strollRobe as StrollRobeId;
        const res = hud.sim.setStrollRobe(rid);
        hud.showToast(res.msg, '✨');
        // In-place patch: keep focus & DOM intact with zero modal flicker
        box.querySelectorAll<HTMLButtonElement>('[data-stroll-robe]').forEach((p) => {
          const isAct = p.dataset.strollRobe === res.robe.id;
          p.classList.toggle('is-active', isAct);
          p.setAttribute('aria-pressed', String(isAct));
        });
      });
    });

    box.querySelector('#btnClaimAllAchievements')?.addEventListener('click', () => {
      const res = hud.sim.claimAllAchievements();
      hud.showToast(res.msg, res.ok ? '🎖️' : '⚠️');
      questsUiRenderAlbumDialog(hud);
    });

    box.querySelectorAll<HTMLButtonElement>('[data-ach-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        hud.activeAchievementFilterCat = (btn.dataset.achCat as AchievementCategory | 'all') || 'all';
        questsUiRenderAlbumDialog(hud);
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-claim-ach]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const achId = String(btn.dataset.claimAch);
        const res = hud.sim.claimAchievement(achId);
        hud.showToast(res.msg, res.ok ? '🎖️' : '⚠️');
        if (!res.ok) return;
        // In-place patch: update just the claimed achievement card & badges without rebuilding all 52 cards
        const card = box.querySelector<HTMLElement>(`[data-ach-card="${achId}"]`);
        const cta = card?.querySelector<HTMLElement>('[data-ach-cta]');
        if (card && cta) {
          cta.innerHTML = `<span style="font-size:12px;font-weight:700;color:var(--farm-green-text);">✓ Đã nhận</span>`;
          card.classList.remove('is-patched-pop');
          void card.offsetWidth;
          card.classList.add('is-patched-pop');
          const curSt = hud.sim.homeStateWhileVisiting ?? hud.sim.state;
          const curRet = ensureRetentionState(curSt);
          const remAch = ACHIEVEMENT_REGISTRY.filter((a) => {
            const e = curRet.achievements[a.id];
            return Boolean(e?.unlockedAt && !e?.claimedAt);
          }).length;
          const claimAllBtn = box.querySelector<HTMLButtonElement>('#btnClaimAllAchievements');
          if (claimAllBtn) {
            if (remAch > 0) claimAllBtn.textContent = `Nhận tất cả (${remAch})`;
            else claimAllBtn.remove();
          }
          const achSubBadge = box.querySelector('[data-psub="achievements"] .hs-tab-badge');
          if (achSubBadge) {
            if (remAch > 0) achSubBadge.textContent = String(remAch);
            else achSubBadge.remove();
          }
          const maxDay = hud.sim.getUnlockedLoginDayMax(curSt);
          const remLogin = DAY_1_TO_7_REWARDS.filter(
            (d) => d.day <= maxDay && !curRet.claimedLoginDays.includes(d.day)
          ).length;
          const profBadge = box.querySelector('[data-atab="profile"] .hs-tab-badge');
          if (profBadge) {
            if (remAch + remLogin > 0) profBadge.textContent = String(remAch + remLogin);
            else profBadge.remove();
          }
          hud.refreshHeader();
          return;
        }
        questsUiRenderAlbumDialog(hud);
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-play-cutscene]').forEach((btn) => {
      btn.addEventListener('click', () => {
        hud.playStoryCutscene(String(btn.dataset.playCutscene));
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-npc-talk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const vid = btn.dataset.npcTalk as (typeof VALLEY_VILLAGER_PROFILES)[number]['id'];
        const choice = Number(btn.dataset.choice) === 1 ? 1 : 0;
        const res = hud.sim.talkWithVillagerChoice(vid, choice);
        hud.showToast(res.msg, res.ok ? '💝' : '☕');
        questsUiRenderAlbumDialog(hud);
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-npc-gift]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const vid = btn.dataset.npcGift as (typeof VALLEY_VILLAGER_PROFILES)[number]['id'];
        const itemId = btn.dataset.giftItem as FarmItemId;
        const res = hud.sim.giftItemToVillager(vid, itemId);
        hud.showToast(res.msg, res.ok ? '💝' : '🧺');
        questsUiRenderAlbumDialog(hud);
        hud.refreshHeader();
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-npc-keepsake]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const vid = btn.dataset.npcKeepsake as (typeof VALLEY_VILLAGER_PROFILES)[number]['id'];
        const res = hud.sim.claimVillagerKeepsake(vid);
        hud.showToast(res.msg, res.ok ? '🎁' : '🔒');
        questsUiRenderAlbumDialog(hud);
        hud.refreshHeader();
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-claim-almanac]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.claimAlmanac as AlmanacChapterId | 'grand_trophy';
        const res = hud.sim.claimAlmanacChapterReward(cid);
        hud.showToast(res.msg, res.ok ? '📚' : '🔒');
        questsUiRenderAlbumDialog(hud);
        hud.refreshHeader();
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-claim-deco-set]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const setId = btn.dataset.claimDecoSet as YuleCollectionId | undefined;
        if (!setId) return;
        const res = hud.sim.claimDecoCollectionSetReward(setId);
        if (!res.ok) hud.showToast(res.msg, '🔒');
        questsUiRenderAlbumDialog(hud);
        hud.refreshHeader();
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-claim-login]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = hud.sim.claimLoginDayReward(Number(btn.dataset.claimLogin));
        hud.showToast(res.msg, res.ok ? '📅' : '🔒');
        questsUiRenderAlbumDialog(hud);
      });
    });
}

export function questsUiRenderQuestDialog(hud: GameHUD): void {
    void ensureModalCss('quest');
    const box = hud.root.querySelector('#questDialogContent') as HTMLElement | null;
    if (!box) return;
    const barn = hud.sim.ensureFarmBarn();
    const story = hud.sim.getActiveStoryQuest();
    const autoAct = hud.sim.getStoryAutoActionPreview();
    const gardenSummary = hud.sim.getGardenQuestSummary();
    const readyOwlCount = hud.sim.getReadyOwlOrdersCount();
    const readyQuestCount =
      (story?.completed ? 1 : 0) +
      gardenSummary.readyCount +
      hud.sim.state.owlQuests.filter((q) => q.completed && !q.claimed).length +
      hud.sim.state.dailyQuests.filter((q) => q.completed && !q.claimed).length;
    const derbySummary = hud.sim.getWeeklyDerbySummary();
    const readyDerbyCount =
      derbySummary.claimableMilestonesCount + (derbySummary.activeTaskReady ? 1 : 0);

    if (
      !hud.selectedOwlOrderId ||
      !barn.owlOrders.some((o) => o.id === hud.selectedOwlOrderId)
    ) {
      const firstReady = barn.owlOrders.find((o) => hud.sim.canFulfillFarmOwlOrder(o));
      hud.selectedOwlOrderId = (firstReady ?? barn.owlOrders[0])?.id ?? null;
    }

    const tabsSwitchHtml = `
      <div class="workshop-tabs" role="group" aria-label="Đơn Hàng Cú, Nhiệm Vụ &amp; Derby" style="margin-bottom:12px;">
        <button type="button" data-qtab="orders" data-active="${hud.activeQuestTab === 'orders'}" aria-pressed="${hud.activeQuestTab === 'orders'}" class="brass-btn">
          Đơn Cú <span class="nb-tab-badge">${readyOwlCount}/${barn.owlOrders.length}</span>
        </button>
        <button type="button" data-qtab="quests" data-active="${hud.activeQuestTab === 'quests'}" aria-pressed="${hud.activeQuestTab === 'quests'}" class="brass-btn">
          Nhiệm Vụ ${readyQuestCount > 0 ? `<span class="nb-tab-badge">${readyQuestCount}</span>` : ''}
        </button>
        <button type="button" data-qtab="derby" data-active="${hud.activeQuestTab === 'derby'}" aria-pressed="${hud.activeQuestTab === 'derby'}" class="brass-btn">
          🏆 Derby ${readyDerbyCount > 0 ? `<span class="nb-tab-badge">${readyDerbyCount}</span>` : ''}
        </button>
      </div>
    `;

    if (hud.activeQuestTab === 'derby') {
      const prevTab = box.dataset?.activeQuestTab;
      const prevScrollTop = typeof box.scrollTop === 'number' ? box.scrollTop : 0;
      box.innerHTML = tabsSwitchHtml + renderWeeklyDerbyTabHtml(hud);
      if (box.dataset) box.dataset.activeQuestTab = 'derby';
      if (typeof box.scrollTop === 'number') {
        box.scrollTop = prevTab === 'derby' ? prevScrollTop : 0;
      }
      box.querySelectorAll<HTMLButtonElement>('[data-qtab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          hud.activeQuestTab = btn.dataset.qtab as GameHUD['activeQuestTab'];
          questsUiRenderQuestDialog(hud);
        });
      });
      bindWeeklyDerbyTabEvents(box, hud, () => questsUiRenderQuestDialog(hud));
      return;
    }
    if (box.dataset) box.dataset.activeQuestTab = hud.activeQuestTab;

    if (hud.activeQuestTab === 'orders') {
      const nowMs = Date.now();
      hud.sim.tickTrashedOwlOrders(nowMs);
      const selectedOrder =
        barn.owlOrders.find((o) => o.id === hud.selectedOwlOrderId) ?? barn.owlOrders[0];
      const isSelectedTrashed = Boolean(
        selectedOrder?.trashedUntilAt && selectedOrder.trashedUntilAt > nowMs
      );
      const canSendSelected = selectedOrder
        ? hud.sim.canFulfillFarmOwlOrder(selectedOrder)
        : false;
      const streakMod = (barn.deliveryStreak ?? 0) % 3;

      const pinNotesHtml = barn.owlOrders
        .map((order) => {
          const isSel = selectedOrder?.id === order.id;
          const isTrashed = Boolean(order.trashedUntilAt && order.trashedUntilAt > nowMs);
          const isReady = !isTrashed && hud.sim.canFulfillFarmOwlOrder(order);
          const trashLeftSec = isTrashed
            ? Math.max(1, Math.ceil((order.trashedUntilAt! - nowMs) / 1000))
            : 0;
          const resolvedPortraitKey =
            order.portraitSprite ||
            OWL_SENDER_PORTRAIT_FALLBACK[order.senderId] ||
            (order.senderName.includes('Luna') ? 'crest-ravenclaw' : undefined);
          const safePortraitKey =
            resolvedPortraitKey && /^[a-z0-9_-]+$/i.test(resolvedPortraitKey)
              ? resolvedPortraitKey
              : null;
          const avatarHtml = safePortraitKey
            ? `<img src="/game/trang-trai-hang-soc/sprites/${safePortraitKey}.webp" alt="${escapeHtml(order.senderName)}" class="owl-note-portrait" />`
            : `<span class="owl-note-emoji">${escapeHtml(avatarGlyph(order.portraitEmoji, order.senderName))}</span>`;
          const miniIcons = isTrashed
            ? `<span style="font-size:11px;font-weight:700;opacity:0.78;">⏳ ${formatDurationCompactVi(trashLeftSec)}</span>`
            : order.requirements
                .slice(0, 3)
                .map((req) => {
                  const m = getFarmItemMeta(req.itemId);
                  return `<img src="${m.iconSrc}" alt="${escapeHtml(m.name)}" title="${req.qty} ${escapeHtml(m.name)}" class="owl-note-mini-item" />`;
                })
                .join('');

          const spBonus = hud.sim.getOwlOrderSpotlightBonus(order);
          return `
            <button
              type="button"
              class="owl-pin-note ${isSel ? 'selected' : ''} ${isReady ? 'ready' : ''}"
              style="${isTrashed ? 'opacity:0.68;' : ''}"
              data-select-owl="${escapeHtml(order.id)}"
            >
              <div class="owl-note-avatar-box">${avatarHtml}</div>
              <div class="owl-note-info">
                <div class="owl-note-sender">${isTrashed ? 'Đang gọi đơn mới' : escapeHtml(order.senderName)}</div>
                <div class="owl-note-mini-row">${miniIcons}</div>
                ${!isTrashed && order.isFeastMarquee ? '<span class="owl-feast-tag">🎪 Tiệc</span>' : ''}
                ${!isTrashed && spBonus.hasSpotlight ? '<span class="owl-spotlight-tag">🎪 +1🌿</span>' : ''}
              </div>
              ${isReady ? '<span class="owl-ready-tick" aria-label="Đủ hàng">✓</span>' : ''}
            </button>
          `;
        })
        .join('');

      const buildDetailHtml = (order: (typeof barn.owlOrders)[number] | undefined): string => {
        if (!order) return '';
        const detailNow = Date.now();
        const isTrashed = Boolean(order.trashedUntilAt && order.trashedUntilAt > detailNow);
        if (isTrashed) {
          const leftSec = Math.max(1, Math.ceil((order.trashedUntilAt! - detailNow) / 1000));
          return `
            <div class="owl-detail-sheet">
              <div class="owl-detail-head">
                <div>
                  <div class="owl-detail-title">🦉 Đơn Đang Làm Mới</div>
                  <div class="owl-detail-sub hs-glance-strip" title="Xé đơn khó miễn phí không giới hạn lượt — đơn mới tự về sau 5 phút hoặc gọi ngay bằng 1 Cát Thời Gian">
                    <span class="hs-glance-chip">⏳ ${formatDurationCountdownVi(leftSec)}</span>
                    <span class="hs-glance-chip is-ok">🧹 Miễn phí</span>
                    <span class="hs-glance-chip is-gold">⚡ 1 ⏳ gọi gấp</span>
                  </div>
                </div>
              </div>
              <button type="button" id="btnRestoreTrashedOwlOrder" class="brass-btn gold-cta" style="width:100%;margin-top:10px;padding:8px 12px;">
                ⏳ Gọi đơn mới ngay (1 Cát)
              </button>
            </div>
          `;
        }
        const selSpBonus = hud.sim.getOwlOrderSpotlightBonus(order);
        return `
          <div class="owl-detail-sheet">
            <div class="owl-detail-head">
              <div class="owl-detail-head-copy">
                <div class="owl-detail-title">${escapeHtml(order.senderName)}</div>
                <div class="owl-detail-sub hs-glance-strip">
                  <span class="hs-glance-chip">🦉 ${escapeHtml(order.owlName)}</span>
                  <span class="hs-glance-chip is-gold" title="Giao liên tiếp 3 đơn nhận thưởng chuỗi +20% Sickle và +1 Phân Ủ Thảo Dược">🔥 ${streakMod}/3 · +20%🪙 +1🌿</span>
                </div>
              </div>
              <div class="owl-detail-actions">
                <button type="button" id="btnTrashOwlOrder" class="brass-btn" title="Xé đơn miễn phí không giới hạn lượt (nhận đơn mới sau 5 phút)">
                  🧹 Xé (5p)
                </button>
                <button type="button" id="btnRefreshOwlOrder" class="brass-btn" ${hud.sim.getOwlRerollsLeft() > 0 ? `title="Đổi đơn tức thì (còn ${hud.sim.getOwlRerollsLeft()} lượt hôm nay)"` : 'disabled title="Hết lượt đổi tức thì hôm nay — vẫn có thể Xé đơn (5p) miễn phí!"'}>
                  ${hud.sim.getOwlRerollsLeft() > 0 ? `🔄 Đổi (${hud.sim.getOwlRerollsLeft()})` : 'Hết đổi ngay'}
                </button>
              </div>
            </div>

            <div class="owl-req-list">
              ${order.requirements
                .map((req, reqIdx) => {
                  const meta = getFarmItemMeta(req.itemId);
                  const have = hud.sim.getFarmItemCount(req.itemId);
                  const social = hud.sim.ensureNeighborSocial();
                  const owlHelpLeft = Math.max(
                    0,
                    MAX_DAILY_OWL_HELP_REQUESTS - social.dailyOwlHelpRequestedCount
                  );
                  const helpReq = hud.sim.getOwlRequirementHelpState(order.id, reqIdx);
                  const helpedByFriend = Boolean(helpReq?.fulfilledAt);
                  const ok = hud.sim.state.sandboxMode || helpedByFriend || have >= req.qty;
                  const coOpControlHtml = helpedByFriend
                    ? `<span class="owl-help-tag done">✓ ${escapeHtml(helpReq?.helperEmoji ?? '🦉')}</span>`
                    : helpReq
                      ? `<span class="owl-help-tag waiting">🦉 Đang gọi...</span>`
                      : !ok
                        ? `<div class="owl-req-actions">
                            <button type="button" class="brass-btn owl-ask-help-btn" data-jump-owl-item="${escapeHtml(req.itemId)}" title="Dẫn tới ruộng hoặc xưởng sản xuất món này">→ Tìm</button>
                            <button type="button" class="brass-btn owl-ask-help-btn" data-ask-owl-help="${reqIdx}" ${owlHelpLeft <= 0 ? 'disabled' : ''} title="Nhờ bạn">🤝 Nhờ (${owlHelpLeft})</button>
                          </div>`
                        : `<span class="owl-req-status">✓</span>`;
                  return `
                    <div class="owl-req-row ${ok ? 'ok' : 'lack'}">
                      <img src="${meta.iconSrc}" alt="${escapeHtml(meta.name)}" class="owl-req-img" />
                      <div class="owl-req-meta">
                        <div class="owl-req-name">${escapeHtml(meta.name)}</div>
                        <div class="owl-req-count">${helpedByFriend ? '✓' : `${hud.sim.state.sandboxMode ? '∞' : have}/${req.qty}`}</div>
                      </div>
                      ${coOpControlHtml}
                    </div>
                  `;
                })
                .join('')}
            </div>

            <div class="owl-reward-box">
              <div class="owl-reward-pills">
                <span class="owl-rew-pill gold">🪙 +${order.rewardSickle}</span>
                <span class="owl-rew-pill xp">⭐ +${order.rewardXp + (selSpBonus?.bonusXp ?? 0)}</span>
                ${
                  selSpBonus?.hasSpotlight
                    ? `<span class="owl-rew-pill plug">${iconHtml('prop_ribbon_unveil')} +${selSpBonus.bonusCompost}🌿</span>`
                    : ''
                }
                ${
                  order.rewardMugglePlug
                    ? `<span class="owl-rew-pill plug">🔌 +${order.rewardMugglePlug}</span>`
                    : ''
                }
                ${
                  (order.isFeastMarquee || (barn.ordersDelivered + 1) % 3 === 0) &&
                  hud.sim.getPhoenixTalismanCount() < MAX_PHOENIX_TALISMANS
                    ? `<span class="owl-rew-pill plug">${iconHtml('beast_phoenix')} +1</span>`
                    : ''
                }
              </div>
            </div>
          </div>
        `;
      };

      const bindOwlDetailSheetEvents = (sheetRoot: ParentNode, order: (typeof barn.owlOrders)[number] | undefined) => {
        sheetRoot.querySelector('#btnTrashOwlOrder')?.addEventListener('click', () => {
          if (order) {
            const res = hud.sim.trashFarmOwlOrder(order.id);
            hud.showToast(res.msg, res.ok ? '🧹' : '⚠️');
            questsUiRenderQuestDialog(hud);
          }
        });
        sheetRoot.querySelector('#btnRestoreTrashedOwlOrder')?.addEventListener('click', () => {
          if (order) {
            const res = hud.sim.instantRestoreTrashedOwlOrder(order.id);
            hud.showToast(res.msg, res.ok ? '🦉' : '⏳');
            questsUiRenderQuestDialog(hud);
            hud.refreshHeader();
          }
        });
        sheetRoot.querySelector('#btnRefreshOwlOrder')?.addEventListener('click', () => {
          if (order) {
            hud.sim.refreshFarmOwlOrder(order.id);
            hud.selectedOwlOrderId = null;
            questsUiRenderQuestDialog(hud);
          }
        });
        sheetRoot.querySelectorAll<HTMLButtonElement>('[data-ask-owl-help]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (!order) return;
            const reqIdx = Number(btn.dataset.askOwlHelp);
            if (!Number.isFinite(reqIdx)) return;
            const res = hud.sim.requestPlayerOwlCrateHelp(order.id, reqIdx);
            if (!res.ok) hud.showToast(res.msg, '⚠️');
            questsUiRenderQuestDialog(hud);
          });
        });
        sheetRoot.querySelectorAll<HTMLButtonElement>('[data-jump-owl-item]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const itemId = btn.dataset.jumpOwlItem as FarmItemId;
            (hud.root.querySelector('#questDialog') as HTMLDialogElement | null)?.close();
            hud.jumpToMissingFarmItem(itemId);
          });
        });
      };

      const detailHtml = buildDetailHtml(selectedOrder);

      box.innerHTML = `
        ${tabsSwitchHtml}
        <div class="owl-pinboard-shell">
          <div class="owl-pinboard-grid">
            <div class="owl-pin-notes-col">${pinNotesHtml}</div>
            ${detailHtml}
          </div>
          <div class="owl-cta-bar">
            <button
              type="button"
              id="btnSendOwlOrder"
              class="owl-green-send-btn ${canSendSelected ? 'ready' : 'not-ready'}"
            >
              ${isSelectedTrashed ? '⏳ Gọi đơn (1 Cát)' : canSendSelected ? 'Giao hàng' : 'Mở Kho'}
            </button>
          </div>
        </div>
      `;

      box.querySelectorAll<HTMLButtonElement>('[data-qtab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          hud.activeQuestTab = btn.dataset.qtab as GameHUD['activeQuestTab'];
          questsUiRenderQuestDialog(hud);
        });
      });

      box.querySelectorAll<HTMLButtonElement>('[data-select-owl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextId = btn.dataset.selectOwl ?? null;
          if (!nextId || nextId === hud.selectedOwlOrderId) return;
          hud.selectedOwlOrderId = nextId;
          // In-place patch: keep pin notes & portraits intact without rebuilding the board!
          const curBarn = hud.sim.ensureFarmBarn();
          const nextOrder = curBarn.owlOrders.find((o) => o.id === nextId);
          const curSheet = box.querySelector('.owl-detail-sheet');
          const sendBtn = box.querySelector<HTMLButtonElement>('#btnSendOwlOrder');
          if (nextOrder && curSheet && sendBtn) {
            box.querySelectorAll<HTMLButtonElement>('[data-select-owl]').forEach((pin) => {
              pin.classList.toggle('selected', pin.dataset.selectOwl === nextId);
            });
            curSheet.outerHTML = buildDetailHtml(nextOrder);
            const freshSheet = box.querySelector('.owl-detail-sheet');
            if (freshSheet) bindOwlDetailSheetEvents(freshSheet, nextOrder);
            const isNextTrashed = Boolean(nextOrder.trashedUntilAt && nextOrder.trashedUntilAt > Date.now());
            const canSendNext = !isNextTrashed && hud.sim.canFulfillFarmOwlOrder(nextOrder);
            sendBtn.classList.toggle('ready', canSendNext);
            sendBtn.classList.toggle('not-ready', !canSendNext);
            sendBtn.textContent = isNextTrashed ? '⏳ Gọi đơn (1 Cát)' : canSendNext ? 'Giao hàng' : 'Mở Kho';
            return;
          }
          questsUiRenderQuestDialog(hud);
        });
      });

      bindOwlDetailSheetEvents(box, selectedOrder);

      box.querySelector('#btnSendOwlOrder')?.addEventListener('click', () => {
        const curBarn = hud.sim.ensureFarmBarn();
        const activeOrder =
          curBarn.owlOrders.find((o) => o.id === hud.selectedOwlOrderId) ?? curBarn.owlOrders[0];
        if (!activeOrder) return;
        if (activeOrder.trashedUntilAt && activeOrder.trashedUntilAt > Date.now()) {
          const restored = hud.sim.instantRestoreTrashedOwlOrder(activeOrder.id);
          hud.showToast(restored.msg, restored.ok ? '🦉' : '⏳');
          questsUiRenderQuestDialog(hud);
          hud.refreshHeader();
          return;
        }
        if (!hud.sim.canFulfillFarmOwlOrder(activeOrder)) {
          const res = hud.sim.fulfillFarmOwlOrder(activeOrder.id);
          hud.showToast(res.msg, '🧺');
          (hud.root.querySelector('#questDialog') as HTMLDialogElement).close();
          hud.openWorkshopDialog('barn');
          return;
        }
        const sent = hud.sim.fulfillFarmOwlOrder(activeOrder.id);
        if (sent.ok) {
          triggerAmbientOwlFlyby();
          hud.showToast(sent.msg, '🦉');
        }
        hud.selectedOwlOrderId = null;
        questsUiRenderQuestDialog(hud);
      });
      return;
    }

    const nowRenderMs = Date.now();
    const renderCard = (q: NonNullable<typeof story>, tag: string, isStory = false, isGarden = false) => {
      const pct = Math.min(100, Math.round((q.progress / Math.max(1, q.targetAmount)) * 100));
      const dialogueHtml =
        isStory && q.dialogue
          ? q.dialogue.length > 72
            ? `<details class="hs-glance-details"><summary>${iconHtml('m3_piece_scroll')} Lời nhắn cốt truyện</summary><p>${escapeHtml(q.dialogue)}</p></details>`
            : `<div style="font-size:12px;color:var(--ink-soft);margin-top:4px;line-height:1.35;">${escapeHtml(q.dialogue)}</div>`
          : '';
      const rerollLeftSec =
        isGarden && !q.completed && !q.claimed && q.rerollCooldownUntil && q.rerollCooldownUntil > nowRenderMs
          ? Math.ceil((q.rerollCooldownUntil - nowRenderMs) / 1000)
          : 0;
      const gardenCapped = isGarden && gardenSummary.dailyLimitReached;
      const gardenRerollBtn =
        isGarden && !gardenCapped && !q.completed && !q.claimed
          ? `<button type="button" data-garden-reroll="${escapeHtml(q.id)}" class="brass-btn" ${rerollLeftSec > 0 ? 'disabled' : ''} style="padding:4px 9px;font-size:11px;min-height:30px;margin-top:6px;" title="Đổi sang một nhiệm vụ làm vườn khác (hồi chiêu 2 phút)">${rerollLeftSec > 0 ? `⏳ ${formatDurationCompactVi(rerollLeftSec)}` : '↻ Đổi việc'}</button>`
          : '';
      return `
        <div class="quest-card-mini" style="color:var(--ink);${gardenCapped ? 'opacity:0.78;' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <span class="hs-card-title" style="color:var(--ink);">${escapeHtml(q.giverEmoji)} ${escapeHtml(q.title)}</span>
            <span class="hs-glance-chip">${escapeHtml(tag)}</span>
          </div>
          ${dialogueHtml}
          <div class="quest-bar"><div class="quest-bar-fill" style="width:${pct}%"></div></div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px;">
            <span class="hs-glance-chip ${q.completed ? 'is-ok' : ''}">${Math.min(q.progress, q.targetAmount)}/${q.targetAmount}</span>
            <div class="hs-glance-strip">
              <span class="hs-glance-chip is-gold">🪙 +${q.rewardSickle}</span>
              <span class="hs-glance-chip">⭐ +${q.rewardXp}</span>
              ${q.rewardFarmXp && q.rewardFarmXp > 0 ? `<span class="hs-glance-chip is-ok">🌾 +${q.rewardFarmXp}</span>` : ''}
              ${q.rewardTimeSand > 0 ? `<span class="hs-glance-chip is-gold">⏳ +${q.rewardTimeSand}</span>` : ''}
            </div>
          </div>
          ${
            gardenCapped
              ? `<div style="margin-top:6px;font-size:12px;color:var(--ink-soft);font-weight:700;">⏳ Đã đủ ${gardenSummary.dailyLimit}/${gardenSummary.dailyLimit} hôm nay · Hẹn 00:00</div>`
              : q.claimed
                ? `<div style="margin-top:6px;font-size:12px;color:#15803d;font-weight:700;">✓ Đã nhận</div>`
                : q.completed
                  ? `<button type="button" data-modal-claim="${escapeHtml(q.id)}" class="brass-btn gold-cta" style="width:100%;margin-top:8px;">🎁 Nhận</button>`
                  : isStory
                    ? `<button id="btnModalStarStory" type="button" class="brass-btn gold-cta" style="width:100%;margin-top:8px;">${escapeHtml(autoAct.shortLabel)}</button>`
                    : gardenRerollBtn
          }
        </div>
      `;
    };

    const reqTrial = hud.sim.getRequiredLevelTrial();
    const wpModal = hud.sim.getWinsProgressForCurrentLevel();
    const fmtStagePill = (k: MinigameTrialKind) => {
      const inf = hud.sim.getDisciplineStageInfo(k);
      return inf.isMaxed ? `👑${inf.maxStage}` : `${inf.currentStage}/${inf.maxStage}`;
    };
    const trialBannerHtml =
      reqTrial && !hud.sim.state.sandboxMode && !hud.sim.isHeadmasterPreview
        ? `
        <div class="quest-card-mini trial-quest-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div class="hs-card-title">
              🔥 Đề Cử (${wpModal.current}/${wpModal.required}): ${reqTrial.icon} ${escapeHtml(reqTrial.shortVi)} (${fmtStagePill(reqTrial.kind)})
            </div>
            <button type="button" data-modal-open-trial="${reqTrial.kind}" class="brass-btn gold-cta" style="padding:6px 14px;font-size:13px;">▶️ Chơi</button>
          </div>
        </div>
      `
        : '';

    const storyChapterTag = story
      ? `Ch.${story.chapter ?? 1} · ${hud.sim.state.storyQuestIndex + 1}/${STORY_QUESTS.length}`
      : '';
    const yule = hud.sim.getYuleEventStatus();
    const yuleMain = yule.dayDef?.main;
    const yuleMainClaimed = yule.day > 0 && yule.claimedMainDays.includes(yule.day);
    const yuleMainProgress = yuleMain ? yuleTaskProgress(hud.sim.state, yuleMain) : 0;
    const yuleMainDone = Boolean(yuleMain && yuleMainProgress >= yuleMain.amount);
    const yuleMainPct = yuleMain ? Math.min(100, Math.round((yuleMainProgress / Math.max(1, yuleMain.amount)) * 100)) : 0;
    const yuleSideHtml = yule.dayDef?.side.map((task) => {
      const claimed = yule.claimedSideTaskIds.includes(task.id);
      const sideProg = yuleTaskProgress(hud.sim.state, task);
      const sideDone = sideProg >= task.amount;
      return `<div class="quest-card-mini" style="padding:9px;margin-top:6px;display:flex;align-items:center;justify-content:space-between;gap:8px;"><span style="font-size:12px;font-weight:700;">${escapeHtml(task.titleVi)} <span style="color:var(--ink-soft);">(${Math.min(sideProg, task.amount)}/${task.amount} • +${task.rewardSickles.toLocaleString('vi-VN')} 🪙)</span></span>${claimed ? '<span style="color:#15803d;font-weight:800;">✓</span>' : `<button type="button" class="brass-btn ${sideDone ? 'gold-cta' : ''}" data-yule-side="${escapeHtml(task.id)}" style="padding:4px 8px;font-size:11px;${sideDone ? '' : 'opacity:0.62;'}">Nhận</button>`}</div>`;
    }).join('') ?? '';
    const yuleHtml = yule.active && yuleMain ? `<div class="quest-card-mini" style="padding:12px;border:1px solid #d97706;background:linear-gradient(135deg,rgba(254,243,199,.9),rgba(219,234,254,.8));"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center;"><strong>${iconHtml('yule_blue_spruce_starlight')} Yule • Ngày ${yule.day}/36</strong><span class="hs-glance-chip">${escapeHtml(yule.dayDef?.titleVi ?? '')}</span></div><div style="font-size:13px;font-weight:800;margin-top:7px;">${escapeHtml(yuleMain.titleVi)}</div><div class="quest-bar"><div class="quest-bar-fill" style="width:${yuleMainPct}%"></div></div><div style="font-size:11px;color:var(--ink-soft);margin-top:3px;">${Math.min(yuleMainProgress, yuleMain.amount)}/${yuleMain.amount}</div>${yuleMainClaimed ? '<div style="margin-top:7px;color:#15803d;font-weight:800;">✓ Đã nhận phần thưởng ngày</div>' : `<button type="button" data-yule-main="${yule.day}" class="brass-btn gold-cta" style="width:100%;margin-top:8px;${yuleMainDone ? '' : 'opacity:0.65;'}">🎁 Nhận phần thưởng ngày</button>`}<div class="hs-glance-strip" style="margin-top:9px;"><span class="hs-glance-chip">🎄 NV phụ</span><span class="hs-glance-chip is-gold" title="Mỗi nhiệm vụ phụ thưởng tối đa 5.000 Sickle">🪙 ≤5.000/việc</span></div>${yuleSideHtml}</div>` : '';

    const claimAllBarHtml =
      readyQuestCount > 0
        ? `<button type="button" id="btnClaimAllReadyQuests" class="brass-btn gold-cta" style="width:100%;margin-bottom:10px;padding:10px 14px;font-size:14px;">🎁 Nhận Tất Cả (${readyQuestCount})</button>`
        : '';

    box.innerHTML = `
      ${tabsSwitchHtml}
      ${claimAllBarHtml}
      ${yuleHtml}
      ${trialBannerHtml}
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-top:10px;margin-bottom:6px;">
        <h3 class="hs-section-title" style="margin:0;">🌾 Làm Vườn Liên Hoàn</h3>
        <div class="hs-glance-strip">
          <span class="hs-glance-chip ${gardenSummary.dailyLimitReached ? 'is-gold' : 'is-ok'}" title="Mỗi ngày hoàn thành tối đa ${gardenSummary.dailyLimit} Nhiệm Vụ Làm Vườn (làm mới lúc 00:00 giờ VN)">🌱 Hôm nay ${hud.sim.state.sandboxMode ? '∞' : `${gardenSummary.dailyClaimed}/${gardenSummary.dailyLimit}`}</span>
          <span class="hs-glance-chip is-gold" title="Cứ hoàn thành 5 Nhiệm Vụ Làm Vườn nhận ngay +2 Sao Phép Thuật, Sương Mai, Phân Ủ &amp; Cát Thời Gian">🎁 Rương ${gardenSummary.streakToChest}/${gardenSummary.milestoneEvery} · +2🌟</span>
          ${gardenSummary.completedTotal > 0 ? `<span class="hs-glance-chip">✓ ${gardenSummary.completedTotal}</span>` : ''}
        </div>
      </div>
      ${
        gardenSummary.dailyLimitReached
          ? `<div class="quest-card-mini" style="margin-bottom:8px;padding:8px 10px;font-size:12px;font-weight:700;color:var(--ink);">⏳ Đã hoàn thành đủ ${gardenSummary.dailyLimit}/${gardenSummary.dailyLimit} Nhiệm Vụ Làm Vườn hôm nay · Làm mới sau ${formatDurationCountdownVi(secondsToVietnamMidnight())}</div>`
          : ''
      }
      <div class="grid-2col" data-garden-quests-grid="1">
        ${gardenSummary.quests.map((q) => renderCard(q, 'Làm vườn', false, true)).join('')}
      </div>

      <h3 class="hs-section-title" style="margin-top:14px;">📖 Cốt Truyện</h3>
      ${story ? renderCard(story, storyChapterTag, true) : `<div class="quest-card-mini">🎉 Đã hoàn thành!</div>`}

      ${
        hud.sim.state.owlQuests.length > 0
          ? `<h3 class="hs-section-title" style="margin-top:14px;">✉️ Thư Nhờ Cú (${hud.sim.state.owlQuests.length} việc)</h3>
      <div class="grid-2col" data-owl-quests-grid="1">
        ${hud.sim.state.owlQuests.map((q) => renderCard(q, 'Thư Cú')).join('')}
      </div>`
          : ''
      }

      <h3 class="hs-section-title" style="margin-top:14px;">📰 Hàng Ngày (${hud.sim.state.dailyQuests.length} việc)</h3>
      <div class="grid-2col">
        ${hud.sim.state.dailyQuests.map((q) => renderCard(q, `⏳ ${formatDurationCountdownVi(secondsToVietnamMidnight())}`)).join('')}
      </div>
    `;

    box.querySelector('#btnClaimAllReadyQuests')?.addEventListener('click', () => {
      const res = hud.sim.claimAllReadyQuests();
      if (res.claimedCount > 0) {
        questsUiRenderQuestDialog(hud);
        hud.refreshHeader();
      }
    });

    box.querySelectorAll<HTMLButtonElement>('[data-qtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        hud.activeQuestTab = btn.dataset.qtab as GameHUD['activeQuestTab'];
        questsUiRenderQuestDialog(hud);
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-modal-open-trial]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const kind = btn.dataset.modalOpenTrial as MinigameTrialKind | undefined;
        (hud.root.querySelector('#questDialog') as HTMLDialogElement)?.close();
        hud.openTrialMinigame(kind);
      });
    });

    box.querySelector<HTMLButtonElement>('[data-yule-main]')?.addEventListener('click', () => {
      const dayNum = Number(box.querySelector<HTMLButtonElement>('[data-yule-main]')?.dataset.yuleMain);
      const res = hud.sim.claimYuleMainDay(dayNum);
      hud.showToast(res.msg, res.ok ? '🎄' : '⚠️');
      questsUiRenderQuestDialog(hud);
    });
    box.querySelectorAll<HTMLButtonElement>('[data-yule-side]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = hud.sim.claimYuleSideTask(btn.dataset.yuleSide!);
        hud.showToast(res.msg, res.ok ? '🪙' : '⚠️');
        questsUiRenderQuestDialog(hud);
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-modal-claim]').forEach((btn) => {
      btn.addEventListener('click', () => {
        hud.sim.claimQuest(btn.dataset.modalClaim!);
        questsUiRenderQuestDialog(hud);
        hud.refreshHeader();
      });
    });
    box.querySelectorAll<HTMLButtonElement>('[data-garden-reroll]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = hud.sim.rerollGardenQuest(btn.dataset.gardenReroll!);
        hud.showToast(res.msg, res.ok ? '🌱' : '⏳');
        questsUiRenderQuestDialog(hud);
      });
    });

    box.querySelector('#btnModalStarStory')?.addEventListener('click', () => {
      const res = hud.sim.completeStoryStepWithStar();
      questsUiHandleStoryStepResult(hud, res, true);
    });
}

export function questsUiHandleStoryStepResult(
  hud: GameHUD,
  res: ReturnType<ParkSimulation['completeStoryStepWithStar']>,
  closeQuestDialog = false
): void {
  const qDlg = hud.root.querySelector('#questDialog') as HTMLDialogElement | null;
  if (res.ok) {
    if (typeof res.placedGx === 'number' && typeof res.placedGy === 'number') {
      centerCameraOnGrid(hud.cam, res.placedGx, res.placedGy);
      hud.onCameraJump?.();
    }
    if (qDlg?.open) {
      questsUiRenderQuestDialog(hud);
    }
    return;
  }

  const toastIcon =
    res.reason === 'missing_gold'
      ? '🪙'
      : res.reason === 'locked_level'
        ? '🔒'
        : res.reason === 'go_workshop'
          ? '🥧'
          : res.reason === 'go_farm'
            ? '🌾'
            : res.reason === 'go_pasture'
              ? '🐑'
              : res.reason === 'open_orders'
                ? '🦉'
                : res.reason === 'open_cargo'
                  ? '📦'
                  : res.reason === 'open_stand'
                    ? '🪙'
                    : res.reason === 'open_fishing'
                      ? '🐟'
                      : res.reason === 'open_mine'
                        ? '⛏️'
                        : res.reason === 'go_upgrade'
                          ? '⬆️'
                          : '🌟';
  hud.showToast(res.msg, toastIcon);

  const panToTarget = () => {
    if (typeof res.placedGx === 'number' && typeof res.placedGy === 'number') {
      centerCameraOnGrid(hud.cam, res.placedGx, res.placedGy);
      hud.onCameraJump?.();
    }
  };

  switch (res.reason) {
    case 'open_match3':
      if (closeQuestDialog) qDlg?.close();
      hud.openTrialMinigame();
      break;
    case 'go_workshop':
      if (closeQuestDialog) qDlg?.close();
      if (res.targetUid) {
        panToTarget();
        hud.inspectSelection = { kind: 'building', uid: res.targetUid };
        hud.renderInspector();
      } else {
        hud.openWorkshopDialog('brew');
      }
      break;
    case 'go_farm':
      if (closeQuestDialog) qDlg?.close();
      panToTarget();
      hud.openSeedTray(undefined, res.targetUid);
      break;
    case 'go_pasture':
      if (closeQuestDialog) qDlg?.close();
      panToTarget();
      hud.openPastureTray(undefined, res.targetUid);
      break;
    case 'open_orders':
      hud.activeQuestTab = 'orders';
      hud.renderQuestDialog();
      if (qDlg && !qDlg.open) {
        qDlg.showModal();
      }
      break;
    case 'open_cargo':
      if (closeQuestDialog) qDlg?.close();
      hud.openWorkshopDialog('cargo');
      break;
    case 'open_stand':
      if (closeQuestDialog) qDlg?.close();
      hud.openWorkshopDialog('stand');
      break;
    case 'open_fishing':
      if (closeQuestDialog) qDlg?.close();
      hud.openRiverFishingDialog();
      break;
    case 'open_mine':
      if (closeQuestDialog) qDlg?.close();
      hud.openWorkshopDialog('mine');
      break;
    case 'go_upgrade':
      if (closeQuestDialog) qDlg?.close();
      panToTarget();
      if (res.targetUid) {
        hud.inspectSelection = { kind: 'building', uid: res.targetUid };
        hud.renderInspector();
      }
      break;
    default:
      break;
  }
}

let activeRoadmapTab: 'zones' | 'milestones' = 'zones';
let activeRoadmapEra: RoadmapEraFilter = 'all';

export function questsUiRenderRoadmapDialog(hud: GameHUD): void {
    const box = hud.root.querySelector('#roadmapDialogContent') as HTMLElement;
    const prevRmTab = box.dataset.activeRmTab ?? '';
    const scrollSnap = captureModalScrollSnapshot(box);
    const unlockedSet = new Set(hud.sim.state.unlockedZones);
    const reqTrial = hud.sim.getRequiredLevelTrial();
    const unlockedCount = ZONES.filter((z) => unlockedSet.has(z.id) || hud.sim.state.sandboxMode).length;

    const tabsHtml = `
      <div class="hs-tabs" role="tablist" aria-label="Bản Đồ &amp; Lộ Trình">
        <button type="button" role="tab" data-rmtab="zones" aria-selected="${activeRoadmapTab === 'zones'}" class="hs-tab">Vùng đất <span class="hs-tab-badge">${unlockedCount}/${ZONES.length}</span></button>
        <button type="button" role="tab" data-rmtab="milestones" aria-selected="${activeRoadmapTab === 'milestones'}" class="hs-tab">Cột mốc <span class="hs-tab-badge">Lv.${hud.sim.state.level.toLocaleString('vi-VN')}/${MAX_LEVEL.toLocaleString('vi-VN')}</span></button>
      </div>
    `;

    const trialCardHtml =
      reqTrial && !hud.sim.state.sandboxMode && !hud.sim.isHeadmasterPreview
        ? (() => {
            const wpR = hud.sim.getWinsProgressForCurrentLevel();
            return `<div class="quest-card-mini trial-quest-card" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div class="hs-card-title">
                🔥 Đề Cử Lv.${hud.sim.state.level} (${wpR.current}/${wpR.required}): ${reqTrial.icon} ${escapeHtml(reqTrial.shortVi)}
              </div>
              <button type="button" id="btnRoadmapPlayTrial" class="brass-btn gold-cta" style="padding:6px 14px;font-size:13px;">
                ▶️ Chơi
              </button>
            </div>`;
          })()
        : '';

    let bodyHtml = '';
    if (activeRoadmapTab === 'zones') {
      const zonesHtml = ZONES.map((z) => {
        const isOpen = unlockedSet.has(z.id) || hud.sim.state.sandboxMode;
        const canOpen = !isOpen && hud.sim.state.level >= z.unlockLevel;
        const zStarCost = getZonePuzzleStarCost(z);
        return `
          <div class="quest-card-mini" style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
            <div class="hs-card-title">${isOpen ? '✅' : '🌫️'} ${z.name}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;font-weight:700;">
              <span>Lv.${z.unlockLevel} · ${zStarCost > 0 ? `🌟 ${zStarCost}` : '✓'}</span>
              <div style="display:flex;gap:5px;">
                <button type="button" data-cam-zone="${z.id}" class="brass-btn" style="padding:4px 8px;font-size:12px;">👁️ Xem</button>
                ${
                  canOpen
                    ? `<button type="button" data-unlock-zone="${z.id}" class="brass-btn gold-cta" style="padding:4px 8px;font-size:12px;">🔓 Mở</button>`
                    : ''
                }
              </div>
            </div>
          </div>
        `;
      }).join('');
      bodyHtml = `${trialCardHtml}<div class="grid-2col">${zonesHtml}</div>`;
    } else {
      const milestones = getRoadmapMilestoneLevels(hud.sim.state.level, activeRoadmapEra);
      const eraButtons: Array<{ id: RoadmapEraFilter; label: string }> = [
        { id: 'all', label: 'Tất cả mốc lớn' },
        { id: 'classic', label: 'Lv.1–100' },
        { id: 'prestige', label: 'Lv.101–1.000' },
        { id: 'legend', label: 'Lv.1.001–777.777' },
      ];
      const eraBarHtml = `
        <div class="hs-tabs" role="tablist" aria-label="Lọc chặng cấp độ" style="margin-block-end:8px;">
          ${eraButtons
            .map(
              (eb) =>
                `<button type="button" role="tab" data-rmera="${eb.id}" aria-selected="${activeRoadmapEra === eb.id}" class="hs-tab">${eb.label}</button>`
            )
            .join('')}
        </div>
      `;
      bodyHtml = `
        ${eraBarHtml}
        <div class="hs-card-list">
          ${milestones
            .map((m) => {
              const reached = hud.sim.state.level >= m.level;
              const itemNames = m.unlockedItemIds
                .map((id) => getCatalogItem(id)?.name)
                .filter(Boolean)
                .join(', ');
              const subLine = m.titleUnlock
                ? `${m.titleUnlock}${itemNames ? ` · ${itemNames}` : ''}`
                : itemNames || m.milestoneNote || '';
              return `
                <div class="quest-card-mini" style="display:flex;justify-content:space-between;align-items:center;gap:10px;opacity:${reached ? '1' : '0.78'};">
                  <div style="min-inline-size:0;">
                    <span style="font-weight:700;font-size:13px;">${reached ? '🌟' : '🔒'} Lv.${m.level.toLocaleString('vi-VN')}</span>
                    ${subLine ? `<span style="font-size:12px;margin-left:6px;">${escapeHtml(subLine)}</span>` : ''}
                  </div>
                  <span style="font-size:12px;font-weight:700;white-space:nowrap;">+🪙${m.rewardSickle.toLocaleString('vi-VN')}${m.rewardTimeSand > 0 ? ` · +⏳${m.rewardTimeSand}` : ''}</span>
                </div>
              `;
            })
            .join('')}
        </div>
      `;
    }

    box.innerHTML = tabsHtml + bodyHtml;
    box.dataset.activeRmTab = activeRoadmapTab;
    restoreModalScrollSnapshot(box, scrollSnap, Boolean(prevRmTab && prevRmTab !== activeRoadmapTab));

    box.querySelectorAll<HTMLButtonElement>('[data-rmtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeRoadmapTab = btn.dataset.rmtab === 'milestones' ? 'milestones' : 'zones';
        questsUiRenderRoadmapDialog(hud);
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-rmera]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const era = btn.dataset.rmera as RoadmapEraFilter;
        activeRoadmapEra =
          era === 'classic' || era === 'prestige' || era === 'legend' ? era : 'all';
        questsUiRenderRoadmapDialog(hud);
      });
    });

    box.querySelector('#btnRoadmapPlayTrial')?.addEventListener('click', () => {
      (hud.root.querySelector('#roadmapDialog') as HTMLDialogElement)?.close();
      hud.openTrialMinigame();
    });

    box.querySelectorAll<HTMLButtonElement>('[data-cam-zone]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const z = getZoneById(btn.dataset.camZone as ZoneId);
        centerCameraOnGrid(hud.cam, (z.x1 + z.x2) * 0.5, (z.y1 + z.y2) * 0.5);
        (hud.root.querySelector('#roadmapDialog') as HTMLDialogElement).close();
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-unlock-zone]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = hud.sim.unlockZone(btn.dataset.unlockZone as ZoneId);
        hud.showToast(res.msg, res.ok ? '✨' : '🔒');
        questsUiRenderRoadmapDialog(hud);
      });
    });
}

// HPVN (owner 15/11 «thiết kế lại, tránh AI slop»): each settings group is one labelled row whose choices are one segmented
// control (even cells, the chosen one gold, no icons) on an even grid: `cols` columns on a phone, `wide` from 980px
// («Bình minh» needs a third of a 360px card; main.css «Cài Đặt»)
function segRowHtml(label: string, attr: string, items: Array<[string, string]>, active: string, cols = items.length, wide = items.length): string {
  const cells = items
    .map(([v, l]) => `<button type="button" data-${attr}="${v}" data-active="${v === active}" aria-pressed="${v === active}">${l}</button>`)
    .join('');
  return `<div class="hs-set-row"><span class="hs-set-k">${label}</span><div class="hs-seg" role="group" aria-label="${label}" style="--hs-seg-cols:${cols};--hs-seg-wide:${wide}">${cells}</div></div>`;
}

export function questsUiRenderSettingsDialog(hud: GameHUD): void {
    const box = hud.root.querySelector('#settingsDialogContent') as HTMLElement;
    const scrollSnap = captureModalScrollSnapshot(box);
    const st = hud.sim.state;
    const toonOn = hud.sprites ? hud.sprites.isToonEnabled() : true;
    const a11y = hud.getEffectiveA11ySettings();
    const isDev =
      Boolean((import.meta as ImportMeta & { env?: { DEV?: boolean } }).env?.DEV) ||
      (typeof window !== 'undefined' && Boolean(import.meta.env.DEV));
    const volRows: Array<{ key: 'master' | 'music' | 'sfx' | 'voice'; label: string }> = [
      { key: 'master', label: 'Tổng' },
      { key: 'music', label: 'Nhạc nền' },
      { key: 'sfx', label: 'Hiệu ứng' },
      { key: 'voice', label: 'Giọng đọc' },
    ];
    const stashedCount = Object.values(st.stashedDecorInventory ?? {}).reduce((a, b) => a + b, 0);

    box.innerHTML = `
      <div class="quest-card-mini">
        <h3 class="hs-section-title">Âm thanh</h3>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label class="switch-row">
            <span>Nhạc nền</span>
            <input id="swBgm" type="checkbox" switch ${st.settings.bgmEnabled ? 'checked' : ''} />
          </label>
          <label class="switch-row">
            <span>Hiệu ứng</span>
            <input id="swSfx" type="checkbox" switch ${st.settings.soundEnabled ? 'checked' : ''} />
          </label>
          ${volRows
            .map((r) => {
              const pct = Math.round((a11y.volumes[r.key] ?? 0.85) * 100);
              return `
                <label class="aaa-slider-row" style="font-size:12px;font-weight:700;">
                  <span>${r.label}</span>
                  <input type="range" min="0" max="100" value="${pct}" data-vol-bus="${r.key}" />
                  <span data-vol-val="${r.key}">${pct}%</span>
                </label>
              `;
            })
            .join('')}
        </div>
      </div>

      <div class="quest-card-mini">
        <h3 class="hs-section-title">Hiển thị &amp; Trợ năng</h3>
        ${segRowHtml('Kiểu vẽ', 'toon', [['on', 'Viền nâu'], ['off', '2.5D']], toonOn ? 'on' : 'off')}
        ${segRowHtml('Đồ hoạ', 'renderer-mode', [['webgl2', 'WebGL2'], ['canvas', 'Cổ điển']], st.settings.rendererMode ?? 'webgl2')}
        ${segRowHtml('Giáng Sinh', 'yule-theme-mode', [['auto', 'Tự động'], ['on', 'Luôn bật'], ['off', 'Tắt']], st.settings.yuleThemeMode ?? 'auto')}
        ${segRowHtml('Chế độ màu', 'cb-mode', [['none', 'Mặc định'], ['protanopia', 'Đỏ-Lục'], ['deuteranopia', 'Lục-Đỏ'], ['tritanopia', 'Xanh-Vàng']], a11y.colorblindMode, 2, 4)}
        ${segRowHtml('Cỡ chữ', 'font-scale', [['100', '100%'], ['125', '125%'], ['150', '150%']], String(a11y.fontScale))}
        <label class="switch-row">
          <span>Tương phản cao</span>
          <input id="swHighContrast" type="checkbox" switch ${a11y.highContrast ? 'checked' : ''} />
        </label>
      </div>

      <div class="quest-card-mini">
        <h3 class="hs-section-title">Bầu trời &amp; Nhịp độ</h3>
        ${segRowHtml('Giờ', 'time', [['realtime', 'Tự động'], ['dawn', 'Bình minh'], ['day', 'Ngày'], ['dusk', 'Chiều'], ['night', 'Đêm']], st.settings.timeOverride, 3)}
        ${segRowHtml('Lễ hội', 'fest', [['auto', 'Tự động'], ['lunar_tet', 'Tết Việt'], ['mid_autumn', 'Trung Thu'], ['halloween', 'Halloween'], ['christmas', 'Giáng Sinh'], ['quidditch_cup', 'Quidditch']], st.settings.activeFestival, 3, 6)}
        ${segRowHtml('Thời tiết', 'weather', [['auto', 'Tự động'], ['clear', 'Nắng'], ['cloudy', 'Mây'], ['rain', 'Mưa'], ['storm', 'Giông'], ['snow', 'Tuyết'], ['fog', 'Sương']], st.settings.weatherOverride, 4, 7)}
      </div>

      <div class="quest-card-mini">
        <h3 class="hs-section-title">Điền trang &amp; Cẩm nang</h3>
        <div class="aaa-slot-grid" style="margin-bottom:8px;">
          ${(['layout_1', 'layout_2', 'layout_3'] as LayoutPresetId[])
            .map((pid, idx) => {
              const saved = st.layoutPresets?.[pid];
              const title = saved ? escapeHtml(saved.label) : `Bản vẽ #${idx + 1}`;
              return `
                <div class="aaa-slot-card">
                  <div style="font-size:12px;font-weight:700;">${title}</div>
                  <div style="font-size:11px;color:var(--ink-soft);">${
                    saved ? `${saved.placements.length} công trình` : 'Trống'
                  }</div>
                  <div style="display:flex;gap:5px;">
                    <button type="button" data-save-layout="${pid}" class="brass-btn" style="flex:1;padding:4px 6px;font-size:12px;">Lưu</button>
                    <button type="button" data-load-layout="${pid}" ${saved ? '' : 'disabled'} class="brass-btn ${saved ? 'gold-cta' : ''}" style="flex:1;padding:4px 6px;font-size:12px;">Dùng</button>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <button id="btnStashDecor" type="button" class="brass-btn" style="font-size:12px;">Cất trang trí</button>
          <button id="btnRestoreDecor" type="button" class="brass-btn ${stashedCount > 0 ? 'gold-cta' : ''}" ${stashedCount > 0 ? '' : 'disabled'} style="font-size:12px;">
            Bày lại (${stashedCount})
          </button>
          <button id="btnReplayTutorial" type="button" class="brass-btn gold-cta" style="font-size:12px;">
            Hướng dẫn
          </button>
          <button id="btnResetPark" type="button" class="brass-btn" style="font-size:12px;border-color:var(--aaa-danger-border);color:var(--aaa-danger-ink);">
            Chơi lại
          </button>
        </div>
        <div style="font-size:12px;color:var(--ink-soft);">Đã tự lưu trên HPVN.</div>
        ${
          isDev
            ? `<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
                <label class="switch-row" style="width:100%;">
                  <span>Sandbox (Dev)</span>
                  <input id="swSandbox" type="checkbox" switch ${st.sandboxMode ? 'checked' : ''} />
                </label>
                <button id="btnPreview100" type="button" class="brass-btn" style="font-size:12px;">${hud.sim.isHeadmasterPreview ? 'Về Save' : 'Xem Lv.777.777'}</button>
                <button id="btnTestFireworks" type="button" class="brass-btn" style="font-size:12px;">Pháo hoa</button>
                <button id="btnTestEscape" type="button" class="brass-btn" style="font-size:12px;">Thả Niffler</button>
              </div>`
            : ''
        }
      </div>
    `;
    restoreModalScrollSnapshot(box, scrollSnap);

    // Enhance newly rendered switch inputs if polyfill is active
    if (!('switch' in HTMLInputElement.prototype)) {
      import('input-switch-polyfill').catch(() => {});
    }

    box.querySelector('#swBgm')?.addEventListener('change', (e) => {
      st.settings.bgmEnabled = (e.currentTarget as HTMLInputElement).checked;
      hud.sim.audio.bgmEnabled = st.settings.bgmEnabled;
      hud.puzzleArcadeModal?.syncBonusArcadeAudio(st.settings.soundEnabled);
      hud.sim.saveToStorage();
    });

    box.querySelector('#swSfx')?.addEventListener('change', (e) => {
      st.settings.soundEnabled = (e.currentTarget as HTMLInputElement).checked;
      hud.sim.audio.enabled = st.settings.soundEnabled;
      hud.puzzleArcadeModal?.syncBonusArcadeAudio(st.settings.soundEnabled);
      hud.sim.saveToStorage();
    });

    box.querySelector('#swSandbox')?.addEventListener('change', (e) => {
      const devAllowed =
        Boolean((import.meta as ImportMeta & { env?: { DEV?: boolean } }).env?.DEV) ||
        (typeof window !== 'undefined' && Boolean(import.meta.env.DEV));
      if (!devAllowed) return;
      st.sandboxMode = (e.currentTarget as HTMLInputElement).checked;
      if (st.sandboxMode) {
        st.sandboxTainted = true;
      }
      hud.sim.saveToStorage();
      hud.refreshAll();
    });

    box.querySelectorAll<HTMLButtonElement>('[data-time]').forEach((btn) => {
      btn.addEventListener('click', () => {
        st.settings.timeOverride = btn.dataset.time as TimeOverride;
        hud.sim.saveToStorage();
        hud.refreshHeader();
        questsUiRenderSettingsDialog(hud);
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-fest]').forEach((btn) => {
      btn.addEventListener('click', () => {
        st.settings.activeFestival = btn.dataset.fest as 'auto' | FestivalType;
        hud.sim.saveToStorage();
        hud.refreshHeader();
        questsUiRenderSettingsDialog(hud);
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-weather]').forEach((btn) => {
      btn.addEventListener('click', () => {
        st.settings.weatherOverride = btn.dataset.weather as WeatherOverride;
        hud.sim.saveToStorage();
        hud.refreshHeader();
        questsUiRenderSettingsDialog(hud);
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-toon]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const on = btn.dataset.toon === 'on';
        hud.sim.state.settings.toonEnabled = on; // HPVN: kept in the save
        hud.sim.saveToStorage();
        questsUiRenderSettingsDialog(hud);
        const applyPromise = hud.sprites
          ? hud.sprites.setToonEnabledAsync(on)
          : Promise.resolve();
        void applyPromise.then(() => {
          if (hud.sim.state.settings.toonEnabled !== on) return;
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('hangsoc:toon-changed'));
          }
          hud.refreshAll();
        });
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-renderer-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rm = btn.dataset.rendererMode;
        if (rm === 'webgl2' || rm === 'canvas') {
          st.settings.rendererMode = rm;
          hud.sim.saveToStorage();
          hud.refreshAll();
          questsUiRenderSettingsDialog(hud);
        }
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-yule-theme-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.yuleThemeMode;
        if (mode === 'auto' || mode === 'on' || mode === 'off') {
          st.settings.yuleThemeMode = mode;
          if (typeof document !== 'undefined') {
            document.documentElement.dataset.yuleTheme =
              hud.sim.isYuleVisualThemeActive() || hud.sim.isWinterMainMapActive()
                ? 'true'
                : 'false';
          }
          hud.sim.saveToStorage();
          hud.refreshAll();
          questsUiRenderSettingsDialog(hud);
        }
      });
    });

    box.querySelector('#btnReplayTutorial')?.addEventListener('click', () => {
      (hud.root.querySelector('#settingsDialog') as HTMLDialogElement).close();
      hud.tutorialMinimized = false;
      hud.lastFocusedTutorialStepKey = '';
      hud.sim.restartTutorial();
      hud.panCameraToTutorialTarget();
      hud.refreshAll();
    });

    box.querySelector('#btnPreview100')?.addEventListener('click', () => {
      hud.match3Modal?.resetSession();
      hud.puzzleArcadeModal?.resetSession();
      hud.sim.toggleHeadmasterPreview(MAX_LEVEL);
      hud.refreshAll();
      questsUiRenderSettingsDialog(hud);
    });

    box.querySelector('#btnResetPark')?.addEventListener('click', () => {
      void hud
        .askConfirm('Bạn có chắc muốn khởi tạo lại Trang Trại Hang Sóc từ đầu không?')
        .then((confirmed) => {
          if (!confirmed) return;
          hud.match3Modal?.resetSession();
          hud.puzzleArcadeModal?.resetSession();
          hud.sim.resetNewGame();
          centerCameraOnGrid(hud.cam, 18.0, 24.5);
          (hud.root.querySelector('#settingsDialog') as HTMLDialogElement)?.close();
          hud.showToast('Chào mừng trở lại Trang Trại Hang Sóc bình yên!', '🏡');
        });
    });

    // Wire 4-Bus Audio Sliders, Colorblind, Font Scale, High Contrast, Layout Presets & Save Slots
    box.querySelectorAll<HTMLInputElement>('[data-vol-bus]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const bus = inp.dataset.volBus as 'master' | 'music' | 'sfx' | 'voice';
        const val = Math.max(0, Math.min(1, Number(inp.value) / 100));
        const cur = hud.getEffectiveA11ySettings();
        cur.volumes[bus] = val;
        st.a11ySettings = cur;
        const lbl = box.querySelector(`[data-vol-val="${bus}"]`);
        if (lbl) lbl.textContent = `${Math.round(val * 100)}%`;
        hud.applyStoredA11ySettings();
        hud.sim.saveToStorage();
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-cb-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cur = hud.getEffectiveA11ySettings();
        cur.colorblindMode = btn.dataset.cbMode as typeof cur.colorblindMode;
        st.a11ySettings = cur;
        hud.applyStoredA11ySettings();
        hud.sim.saveToStorage();
        questsUiRenderSettingsDialog(hud);
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-font-scale]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cur = hud.getEffectiveA11ySettings();
        cur.fontScale = Number(btn.dataset.fontScale) as 100 | 125 | 150;
        st.a11ySettings = cur;
        hud.applyStoredA11ySettings();
        hud.sim.saveToStorage();
        questsUiRenderSettingsDialog(hud);
      });
    });

    box.querySelector('#swHighContrast')?.addEventListener('change', (e) => {
      const cur = hud.getEffectiveA11ySettings();
      cur.highContrast = (e.currentTarget as HTMLInputElement).checked;
      st.a11ySettings = cur;
      hud.applyStoredA11ySettings();
      hud.sim.saveToStorage();
    });

    box.querySelectorAll<HTMLButtonElement>('[data-save-layout]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.saveLayout as LayoutPresetId;
        const entry = hud.sim.saveLayoutPreset(pid);
        hud.showToast(`📐 Đã lưu "${entry.label}" (${entry.placements.length} công trình)!`, '📐');
        questsUiRenderSettingsDialog(hud);
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-load-layout]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.loadLayout as LayoutPresetId;
        const res = hud.sim.applyLayoutPreset(pid);
        hud.showToast(res.msg, res.ok ? '📐' : '⚠️');
        hud.refreshAll();
        questsUiRenderSettingsDialog(hud);
      });
    });

    box.querySelector('#btnStashDecor')?.addEventListener('click', () => {
      const res = hud.sim.stashAllDecorItems();
      hud.showToast(res.msg, res.ok ? '📦' : '⚠️');
      hud.refreshAll();
      questsUiRenderSettingsDialog(hud);
    });

    box.querySelector('#btnRestoreDecor')?.addEventListener('click', () => {
      const res = hud.sim.restoreAllStashedDecor();
      hud.showToast(res.msg, res.ok ? '🌸' : '⚠️');
      hud.refreshAll();
      questsUiRenderSettingsDialog(hud);
    });

    box.querySelectorAll<HTMLButtonElement>('[data-save-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sid = btn.dataset.saveSlot as SaveSlotId;
        const meta = hud.sim.saveNamedProfileSlot(sid);
        hud.showToast(`💾 Đã ghi ${meta.label} (Cấp ${meta.level})!`, '💾');
        questsUiRenderSettingsDialog(hud);
      });
    });

    box.querySelectorAll<HTMLButtonElement>('[data-load-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sid = btn.dataset.loadSlot as SaveSlotId;
        const res = hud.sim.loadNamedProfileSlot(sid);
        if (res.ok) {
          hud.match3Modal?.resetSession();
          hud.puzzleArcadeModal?.resetSession();
          hud.applyStoredA11ySettings();
          hud.refreshAll();
          (hud.root.querySelector('#settingsDialog') as HTMLDialogElement).close();
        }
        hud.showToast(res.msg, res.ok ? '📂' : '⚠️');
      });
    });
}
