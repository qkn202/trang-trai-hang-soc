import { flushFarmSave, shareFarmPhoto } from '../hpvn/bridge';
import { avatarGlyph } from '../hpvn/emoji';
import {
  COOP_CRATE_MILESTONES,
  MAX_DAILY_COOP_CONTRIBUTIONS,
  POSTCARD_FRAME_THEME_META,
  setServerCoopCrateSnapshot,
} from '../sim/socialFestivalsAndAlmanac';
import {
  markCachedNeighborStandSlotSold,
  sanitizeRoadsideStandState,
} from '../sim/roadsideStandAndEvents';
import type { PostcardFrameThemeId, RoadsideStandState } from '../types/game';
// Tách tự động từ src/ui/hud.ts (P0 — tách god file theo domain).
// Pattern delegation: hàm nhận `hud` để giữ nguyên state, không đổi hành vi.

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
  getWinsRequiredForNextLevel,
  LEVELS,
  MAX_LEVEL,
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
import {
  Camera,
  centerCameraOnGrid,
  COMPASS_LABELS_VI,
  rotateCamera90,
  unrotateGridPoint,
} from '../engine/isometric';
import { SpriteRegistry } from '../engine/spriteLoader';
import {
  FARM_HARVEST_CHEST_XP,
  formatHarvestFeastRewardVi,
  getItemPriceBounds,
  getUpgradeCost,
  MAX_PHOENIX_TALISMANS,
  ParkSimulation,
  PHOENIX_FORGE_GOLD_COST,
} from '../sim/simulation';
import {
  cacheNeighborSocialExtras,
  canHelpFlooVisitRow,
  detectFreshFlooHelpersToast,
  FLOO_VISIT_UNLOCK_LEVEL,
  flooVisitOrder,
  formatFlooHelperNamesVi,
  FRIENDSHIP_CHEST_TOKEN_COST,
  getMinigameKindLabelVi,
  getPresetNoteMeta,
  HONOR_GARDENS,
  MAX_DAILY_FRIEND_HELPS,
  MAX_DAILY_MINIGAME_RESCUES,
  MAX_DAILY_OWL_HELP_REQUESTS,
  NEIGHBOR_PRESET_NOTES,
  nextFlooVisit,
  resolveHpvnAvatarSrc,
} from '../sim/neighborSocial';
import {
  BuildingCategory,
  CatalogItem,
  CraftedGoodId,
  CreatureMorphVariant,
  FarmCropId,
  FarmItemId,
  FestivalType,
  FlooVisitDirectoryRow,
  FlyRewardKind,
  HeatmapMode,
  HouseName,
  LeaderboardGameId,
  LeaderboardScope,
  MAX_RIDE_QUEUE,
  MAX_STAFF_PER_ROLE,
  MinigameRescueContext,
  MinigameTrialKind,
  NeighborPresetNoteId,
  OfflineReport,
  PastureAnimalId,
  PlacedBuilding,
  PuzzleArcadeMode,
  QuizFormatKind,
  QuizLanguageId,
  QuizProficiencyTier,
  RawIngredientId,
  RibbonUnveilCelebration,
  SuitcaseExpeditionId,
  TileOverrideData,
  TimeOverride,
  WeatherOverride,
  ZoneId,
} from '../types/game';
import onlineServices, { type AuthoritativeSnapshot, formatServerRefusalVi } from '../hpvn/social';
import {
  getOrCreateClientUserId,
  isUnplayedFreshSave,
  registerRealPlayerProfileOnline,
  setAuthenticatedUserId,
} from './cloudSave';
import {
  formatFlooShareMessage,
  renderValleyPostcardCanvas,
  postcardSpritesReady,
  type ValleyPostcardMeta,
  valleyPostcardToWebpDataUrl,
} from '../hpvn/postcard';
import { LeaderboardModalController } from './leaderboardModal';
import type { Match3ModalController } from './match3Modal';
import type { PuzzleArcadeModalController } from './puzzleArcadeModal';
import { SeedQuizModalController } from './seedQuizModal';
import {
  BUILD_HUD_CATEGORIES,
  HEATMAP_CYCLE,
  InspectSelection,
  captureModalScrollSnapshot,
  clearBuildToolModes,
  escapeHtml,
  restoreModalScrollSnapshot,
} from './hudShared';
import type { GameHUD } from './hud';

const HOUSE_LABEL_MAP: Record<HouseName, string> = {
  Gryffindor: '🦁 Gryffindor',
  Ravenclaw: '🦅 Ravenclaw',
  Hufflepuff: '🦡 Hufflepuff',
  Slytherin: '🐍 Slytherin',
};

// HPVN: a model garden's weather and time of day by the names Cài Đặt and the Floo postcard use (it showed «fireflies · dusk»)
const HONOR_SKY_VI: Record<string, string> = {
  clear: 'Nắng ấm', cloudy: 'Mây nhẹ', rain: 'Mưa phùn', storm: 'Giông phép', snow: 'Tuyết rơi', fog: 'Sương mù', fireflies: 'Đom đóm',
  dawn: 'Bình minh', day: 'Ngày', dusk: 'Chiều', night: 'Đêm',
};

const HOUSE_CREST_MAP: Record<HouseName, string> = {
  Gryffindor: '🦁',
  Ravenclaw: '🦅',
  Hufflepuff: '🦡',
  Slytherin: '🐍',
};

function getPlayerPrimaryHouse(hud: GameHUD): HouseName {
  return hud.sim.getPlayerHouse(); // HPVN: the one house (HPVN's when locked), same as the Cup and the leaderboard
}

export function buildAvatarBadgeHtml(
  avatarUrl: string | undefined,
  fallbackEmojiOrName: string,
  extraClass = ''
): string {
  const resolved = resolveHpvnAvatarSrc(avatarUrl);
  const fallback = (fallbackEmojiOrName || '🧙').trim().slice(0, 2);
  if (resolved) {
    return `<span class="floo-avatar-shell ${extraClass}"><img src="${escapeHtml(resolved)}" alt="" class="floo-avatar-img" loading="lazy" /><span class="floo-avatar-fallback hidden">${escapeHtml(fallback)}</span></span>`;
  }
  return `<span class="floo-avatar-shell ${extraClass}"><span class="floo-avatar-fallback">${escapeHtml(fallback)}</span></span>`;
}

export function wireAvatarImgFallbacks(container: ParentNode): void {
  container.querySelectorAll<HTMLImageElement>('img.floo-avatar-img').forEach((img) => {
    img.addEventListener(
      'error',
      () => {
        img.classList.add('hidden');
        const fb = img.nextElementSibling as HTMLElement | null;
        fb?.classList.remove('hidden');
      },
      { once: true }
    );
  });
}

function buildPlayerPostcardMeta(hud: GameHUD): ValleyPostcardMeta {
  const social = hud.sim.ensureNeighborSocial();
  const house = getPlayerPrimaryHouse(hud);
  const playerName =
    social.playerDisplayName?.trim() ||
    hud.sim.state.parkName?.trim() ||
    'Phù Thủy Hang Sóc';
  return {
    parkName: hud.sim.state.parkName || 'Trang Trại Hang Sóc',
    playerName,
    level: hud.sim.state.level,
    house,
    keeperTitle: getPlayerTitle(hud.sim.state.level),
    magicStars: hud.sim.state.match3?.stars ?? 0,
    buildingsCount: hud.sim.state.buildings.length,
    unlockedZonesCount: hud.sim.state.unlockedZones.length,
    weatherMode: hud.sim.state.settings.weatherOverride || 'clear',
    atmosphereMode: hud.sim.state.settings.timeOverride || 'day',
    theme: social.postcardTheme || 'classic_burrow',
  };
}

function clearHudActiveMapTools(hud: GameHUD): void {
  if (hud.flooAutoAdvanceTimer) {
    window.clearTimeout(hud.flooAutoAdvanceTimer);
    hud.flooAutoAdvanceTimer = 0;
  }
  clearBuildToolModes(hud);
  hud.inspectSelection = null;
  hud.rideCamUid = null;
  hud.closeSeedTray();
  hud.closePastureTray();
  hud.collapseBuildDock();
  hud.closeHudPopovers();
}

export function socialUiApplyAuthoritativeSnapshotIdentity(
  hud: GameHUD,
  rawSnap: unknown
): void {
  if (!rawSnap || typeof rawSnap !== 'object') return;
  const snap = rawSnap as Partial<AuthoritativeSnapshot>;
  const social = hud.sim.ensureNeighborSocial();
  let changed = false;

  if (typeof snap.uid === 'string' && snap.uid.trim()) {
    setAuthenticatedUserId(snap.uid);
  }

  const serverFriendCode =
    (typeof snap.garden?.progression?.friendCode === 'string' &&
      snap.garden.progression.friendCode.trim()) ||
    (snap.profile &&
    typeof snap.profile === 'object' &&
    typeof (snap.profile as Record<string, unknown>).friendCode === 'string'
      ? String((snap.profile as Record<string, unknown>).friendCode).trim()
      : '');
  if (serverFriendCode && social.playerFriendCode !== serverFriendCode) {
    social.playerFriendCode = serverFriendCode;
    changed = true;
  }

  // Đồng bộ số dư trực tiếp từ Ví Sickle Gringotts của HPVN (`galleons_accounts/{uid}`) ngay khi vào game & sau mỗi giao dịch
  if (
    snap.wallet &&
    typeof snap.wallet.spendable === 'number' &&
    Number.isFinite(snap.wallet.spendable)
  ) {
    const homeOrActive = hud.sim.homeStateWhileVisiting ?? hud.sim.state;
    const nextSickle = Math.max(0, Math.floor(snap.wallet.spendable));
    onlineServices.syncWalletBaseline(nextSickle);
    if (
      !homeOrActive.sandboxMode &&
      !homeOrActive.sandboxTainted &&
      !hud.sim.isHeadmasterPreview
    ) {
      const hasReceipt = Boolean(snap.receipt);
      const isFreshLocal = isUnplayedFreshSave(
        homeOrActive as unknown as Record<string, unknown>
      );
      // Chỉ ghi đè số dư cục bộ khi có biên lai giao dịch mới (`snap.receipt`), save mới tinh chưa chơi,
      // hoặc số dư trên ví diễn đàn cao hơn (tránh xóa mất Sickle vừa cày offline khi mới mở lại mạng)
      if (hasReceipt || isFreshLocal || nextSickle >= homeOrActive.galleons) {
        if (homeOrActive.galleons !== nextSickle) {
          if (nextSickle > homeOrActive.galleons) {
            hud.sim.pendingInboxSickles += nextSickle - homeOrActive.galleons;
          }
          homeOrActive.galleons = nextSickle;
          if (hud.sim.homeStateWhileVisiting) {
            hud.sim.state.galleons = nextSickle;
          }
          changed = true;
        }
      }
    }
  }

  const profile =
    snap.profile && typeof snap.profile === 'object'
      ? (snap.profile as Record<string, unknown>)
      : null;
  if (profile) {
    const serverName = typeof profile.username === 'string' ? profile.username.trim() : '';
    if (
      serverName &&
      serverName !== 'Phù Thủy Hang Sóc' &&
      serverName !== 'Trang Trại Hang Sóc' &&
      !social.playerDisplayName
    ) {
      social.playerDisplayName = serverName;
      changed = true;
    }
    const serverAvatar = typeof profile.avatarUrl === 'string' ? profile.avatarUrl.trim() : '';
    if (serverAvatar && social.playerAvatarUrl !== serverAvatar) {
      social.playerAvatarUrl = serverAvatar;
      changed = true;
    }
  }

  const daily = snap.daily && typeof snap.daily === 'object' ? snap.daily : null;
  if (daily && typeof daily.helpsLeft === 'number') {
    hud.flooHelpsLeft = Math.max(0, Math.min(MAX_DAILY_FRIEND_HELPS, Math.floor(daily.helpsLeft)));
    const serverUsed = Math.max(0, MAX_DAILY_FRIEND_HELPS - hud.flooHelpsLeft);
    if (serverUsed > (social.dailyGardenHelpsCount ?? 0)) {
      social.dailyGardenHelpsCount = serverUsed;
      changed = true;
    }
  }

  if (Array.isArray(snap.helpers) && snap.helpers.length > 0) {
    hud.flooHelpersToday = snap.helpers.map((h) => ({
      uid: String(h.uid || ''),
      name: String(h.name || 'Bạn HPVN'),
      avatarEmoji: h.avatarEmoji,
      avatarUrl: h.avatarUrl,
      at: Number(h.at || 0),
    }));
    const freshCheck = detectFreshFlooHelpersToast(
      hud.flooHelpersToday,
      social.lastSeenHelperAt ?? 0
    );
    if (freshCheck && freshCheck.textVi && freshCheck.seenAt > (social.lastSeenHelperAt ?? 0)) {
      social.lastSeenHelperAt = freshCheck.seenAt;
      changed = true;
      hud.showToast(freshCheck.textVi, '🤝');
    }
  }

  if (changed) {
    hud.sim.saveToStorage();
    hud.refreshAll();
  }
}

export async function socialUiRefreshFlooDirectory(
  hud: GameHUD,
  force = false
): Promise<void> {
  if (hud.flooLoading) return;
  const now = Date.now();
  if (!force && hud.flooLastLoadedAt > 0 && now - hud.flooLastLoadedAt < 8_000) {
    return;
  }

  hud.flooLoading = true;
  const social = hud.sim.ensureNeighborSocial();
  const house = getPlayerPrimaryHouse(hud);
  const displayName =
    social.playerDisplayName?.trim() ||
    hud.sim.state.parkName?.trim() ||
    'Phù Thủy Hang Sóc';

  try {
    const isSandboxOrPreview =
      Boolean(hud.sim.state.sandboxMode) ||
      Boolean(hud.sim.state.sandboxTainted) ||
      Boolean(hud.sim.isHeadmasterPreview);

    if (!isSandboxOrPreview) {
      void registerRealPlayerProfileOnline(
        hud.sim.state as unknown as Record<string, unknown>
      ).catch(() => {});
    }

    if (!hud.sim.isVisitingNeighbor && !isSandboxOrPreview) {
      await onlineServices.authoritativeClient
        .syncProfile({
          playerName: displayName,
          parkName: hud.sim.state.parkName || 'Trang Trại Hang Sóc',
          avatarUrl: social.playerAvatarUrl || '',
          avatarEmoji: HOUSE_CREST_MAP[house],
          house,
          level: hud.sim.state.level,
          scene: {
            weather:
              hud.sim.state.settings.weatherOverride === 'auto'
                ? 'clear'
                : hud.sim.state.settings.weatherOverride,
            atmosphere:
              hud.sim.state.settings.timeOverride === 'realtime'
                ? 'day'
                : hud.sim.state.settings.timeOverride,
            event: 'harvest_feast',
          },
        })
        .then((snap) => socialUiApplyAuthoritativeSnapshotIdentity(hud, snap))
        .catch(() => {});
    }

    const res = await onlineServices.authoritativeClient.visit({});
    if (typeof res.helpsLeft === 'number') {
      hud.flooHelpsLeft = Math.max(
        0,
        Math.min(MAX_DAILY_FRIEND_HELPS, Math.floor(res.helpsLeft))
      );
      const serverUsed = Math.max(0, MAX_DAILY_FRIEND_HELPS - hud.flooHelpsLeft);
      if (serverUsed > (social.dailyGardenHelpsCount ?? 0)) {
        social.dailyGardenHelpsCount = serverUsed;
      }
    }

    const rawVisits = Array.isArray(res.visits)
      ? (res.visits as FlooVisitDirectoryRow[])
      : [];
    const ordered = flooVisitOrder(rawVisits, Date.now());
    hud.flooDirectoryRows = ordered;
    if (hud.flooQueueRows.length === 0) {
      hud.flooQueueRows = ordered;
    }
    hud.flooLastLoadedAt = Date.now();
    hud.sim.syncFlooDirectoryMembers(ordered, getOrCreateClientUserId());
  } catch {
    // Im lặng dùng danh sách đã cache khi chơi ngoại tuyến
  } finally {
    hud.flooLoading = false;
    const nDlg = hud.root.querySelector('#neighborDialog') as HTMLDialogElement | null;
    const activeId = document.activeElement?.id ?? '';
    if (nDlg?.open && activeId !== 'inpFlooDisplayName') {
      socialUiRenderNeighborDialog(hud);
    }
    hud.renderVisitorDockBar();
  }
}

let flooShareBusy = false; // HPVN: one send in flight at a time (double tap sent twice)

export function socialUiShareValleyToFloo(hud: GameHUD): void {
  if (flooShareBusy) return;
  flooShareBusy = true;
  const buttons = hud.root.querySelectorAll<HTMLButtonElement>('#btnPostcardShareFloo, #btnFlooQuickInvite, #btnHonorShareFloo');
  buttons.forEach((b) => (b.disabled = true));
  const meta = buildPlayerPostcardMeta(hud);

  // HPVN: the postcard prefills a Floo message the member sends themself; the daily gift pays only once that worked
  void postcardSpritesReady()
    .then(() => shareFarmPhoto(renderValleyPostcardCanvas(hud.gameCanvas, meta), `Trang trại Hang Sóc của mình, cấp ${hud.sim.state.level}!`)) // HPVN: the park name is already «Trang Trại Hang Sóc»
    .then(() => {
      const bonus = hud.sim.recordFlooShareOrPostcard('shareFloo');
      hud.showToast(bonus.msg, '🔥');
    })
    .catch(() => hud.showToast('Chưa mở được Mạng Floo, thử lại nhé.', '⚠️'))
    .finally(() => {
      flooShareBusy = false;
      buttons.forEach((b) => (b.disabled = false));
      hud.refreshAll();
      if ((hud.root.querySelector('#neighborDialog') as HTMLDialogElement | null)?.open) {
        socialUiRenderNeighborDialog(hud);
      }
    });
}

export function socialUiOpenNeighborDialog(
  hud: GameHUD,
  tab?: 'friends' | 'postcard' | 'chest' | 'log',
  focusNeighborId?: string
): void {
  hud.closeHudPopovers();
  if (tab) hud.activeNeighborTab = tab;
  if (focusNeighborId) hud.focusedNeighborId = focusNeighborId;

  const isFlooUnlocked =
    hud.sim.state.level >= FLOO_VISIT_UNLOCK_LEVEL ||
    hud.sim.state.sandboxMode ||
    hud.sim.isHeadmasterPreview;
  if (isFlooUnlocked) {
    void socialUiRefreshFlooDirectory(hud);
  }

  socialUiRenderNeighborDialog(hud);
  const dlg = hud.root.querySelector('#neighborDialog') as HTMLDialogElement | null;
  if (dlg && !dlg.open) {
    dlg.showModal();
  }
  if (focusNeighborId) {
    requestAnimationFrame(() => {
      const card = hud.root.querySelector(
        `[data-neighbor-card="${focusNeighborId}"]`
      ) as HTMLElement | null;
      card?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  }
}

export function socialUiOpenMinigameRescue(hud: GameHUD, ctx: MinigameRescueContext): void {
  hud.closeHudPopovers();
  const nDlg = hud.root.querySelector('#neighborDialog') as HTMLDialogElement | null;
  if (nDlg?.open) nDlg.close();
  if (ctx.kind === 'match3') {
    void hud.getMatch3Modal().then((m) => m.openRescue(ctx));
  } else {
    void hud.getPuzzleArcadeModal().then((m) => m.openRescue(ctx));
  }
}

export function socialUiEnterHonorTourFromHud(hud: GameHUD, tourId: string): void {
  clearHudActiveMapTools(hud);
  const nDlg = hud.root.querySelector('#neighborDialog') as HTMLDialogElement | null;
  if (nDlg?.open) nDlg.close();

  const res = hud.sim.enterHonorGardenTour(tourId);
  if (res.ok && typeof res.focusGx === 'number' && typeof res.focusGy === 'number') {
    hud.onCameraJump?.();
    centerCameraOnGrid(hud.cam, res.focusGx, res.focusGy);
  } else if (!res.ok) {
    hud.showToast(res.msg, '⚠️');
  }
  hud.refreshAll();
}

export function socialUiEnterFlooMemberVisitFromHud(
  hud: GameHUD,
  hostUid: string,
  queue?: FlooVisitDirectoryRow[]
): void {
  const cleanUid = String(hostUid || '').trim();
  if (!cleanUid) return;
  if (cleanUid.startsWith('tour_')) {
    socialUiEnterHonorTourFromHud(hud, cleanUid);
    return;
  }
  if (queue && queue.length > 0) {
    hud.flooQueueRows = [...queue];
  } else if (hud.flooQueueRows.length === 0 && hud.flooDirectoryRows.length > 0) {
    hud.flooQueueRows = [...hud.flooDirectoryRows];
  }

  clearHudActiveMapTools(hud);
  const nDlg = hud.root.querySelector('#neighborDialog') as HTMLDialogElement | null;
  if (nDlg?.open) nDlg.close();

  const neighborId = cleanUid.startsWith('player_') ? cleanUid : `player_${cleanUid}`;
  const rawUid = cleanUid.startsWith('player_') ? cleanUid.slice(7) : cleanUid;

  void (async () => {
    try {
      const res = await onlineServices.authoritativeClient.visit({ hostUid: rawUid });
      if (typeof res.helpsLeft === 'number') {
        hud.flooHelpsLeft = Math.max(
          0,
          Math.min(MAX_DAILY_FRIEND_HELPS, Math.floor(res.helpsLeft))
        );
      }
      const v =
        res.visit && typeof res.visit === 'object'
          ? (res.visit as Record<string, unknown>)
          : null;
      if (v) {
        const prog =
          v.progression && typeof v.progression === 'object'
            ? (v.progression as { timers?: Array<{ readyAt?: number }> })
            : undefined;
        const nowMs = Date.now();
        const growingCount = Array.isArray(prog?.timers)
          ? prog.timers.filter((t) => Number(t.readyAt || 0) > nowMs).length
          : 0;
        const dec =
          v.decorations && typeof v.decorations === 'object'
            ? (v.decorations as { scene?: { weather: string; atmosphere: string; event: string } })
            : undefined;
        const row: FlooVisitDirectoryRow = {
          uid: String(v.uid || rawUid),
          friendCode: typeof v.friendCode === 'string' ? v.friendCode : undefined,
          username: String(v.username || 'Thành Viên HPVN'),
          parkName: String(v.parkName || 'Thung Lũng Phép Thuật'),
          house:
            typeof v.house === 'string' && v.house in HOUSE_LABEL_MAP
              ? (v.house as HouseName)
              : 'Gryffindor',
          avatarEmoji: typeof v.avatarEmoji === 'string' ? v.avatarEmoji : undefined,
          avatarUrl: typeof v.avatarUrl === 'string' ? v.avatarUrl : undefined,
          level: Math.max(1, Number(v.level || 1)),
          growing: growingCount,
          helped: Boolean(v.helped),
          hostHelpsLeft: typeof v.hostHelpsLeft === 'number' ? v.hostHelpsLeft : 10,
          fire:
            v.fire && typeof v.fire === 'object'
              ? (v.fire as { mode: string; since: number; until: number })
              : null,
          scene: dec?.scene,
        };
        const synced = hud.sim.syncFlooDirectoryMembers([row], getOrCreateClientUserId());
        const rawSave =
          v.rawClientSave && typeof v.rawClientSave === 'object'
            ? (v.rawClientSave as Record<string, unknown>)
            : null;
        if (synced[0] && rawSave) {
          if (Array.isArray(rawSave.buildings) && rawSave.buildings.length > 0) {
            const validB = (rawSave.buildings as PlacedBuilding[]).filter(
              (b) => b && typeof b.itemId === 'string' && Boolean(getCatalogItem(b.itemId))
            );
            if (validB.length > 0) synced[0].valleyBuildings = validB;
          }
          if (rawSave.tileOverrides && typeof rawSave.tileOverrides === 'object') {
            synced[0].valleyTileOverrides = rawSave.tileOverrides as Record<
              string,
              TileOverrideData
            >;
          }
          if (Array.isArray(rawSave.unlockedZones) && rawSave.unlockedZones.length > 0) {
            synced[0].valleyUnlockedZones = rawSave.unlockedZones as ZoneId[];
          }
          const rawStand =
            rawSave.roadsideStand && typeof rawSave.roadsideStand === 'object'
              ? sanitizeRoadsideStandState(rawSave.roadsideStand as Partial<RoadsideStandState>)
              : undefined;
          const rawNeighborSocial =
            rawSave.neighborSocial && typeof rawSave.neighborSocial === 'object'
              ? (rawSave.neighborSocial as Record<string, unknown>)
              : null;
          const rawCrate =
            rawNeighborSocial?.coopSupplyCrate &&
            typeof rawNeighborSocial.coopSupplyCrate === 'object'
              ? (rawNeighborSocial.coopSupplyCrate as {
                  weekKey?: unknown;
                  contributedPoints?: unknown;
                })
              : null;
          cacheNeighborSocialExtras(synced[0], {
            roadsideStand: rawStand,
            coopWeekKey: typeof rawCrate?.weekKey === 'string' ? rawCrate.weekKey : undefined,
            coopPoints:
              typeof rawCrate?.contributedPoints === 'number'
                ? rawCrate.contributedPoints
                : undefined,
          });
        }
      }
    } catch {
      // Fallback sang hồ sơ cục bộ nếu đang ngoại tuyến
    }

    const enterRes = hud.sim.enterNeighborVisit(neighborId);
    if (
      enterRes.ok &&
      typeof enterRes.focusGx === 'number' &&
      typeof enterRes.focusGy === 'number'
    ) {
      hud.onCameraJump?.();
      centerCameraOnGrid(hud.cam, enterRes.focusGx, enterRes.focusGy);
    } else if (!enterRes.ok) {
      hud.showToast(enterRes.msg, '⚠️');
    }
    hud.refreshAll();
  })();
}

export function socialUiEnterVisitFromHud(hud: GameHUD, neighborId: string): void {
  if (neighborId.startsWith('tour_')) {
    socialUiEnterHonorTourFromHud(hud, neighborId);
    return;
  }
  clearHudActiveMapTools(hud);

  const nDlg = hud.root.querySelector('#neighborDialog') as HTMLDialogElement | null;
  if (nDlg?.open) nDlg.close();

  const res = hud.sim.enterNeighborVisit(neighborId);
  if (res.ok && typeof res.focusGx === 'number' && typeof res.focusGy === 'number') {
    hud.onCameraJump?.();
    centerCameraOnGrid(hud.cam, res.focusGx, res.focusGy);
  } else if (!res.ok) {
    hud.showToast(res.msg, '⚠️');
  }
  hud.refreshAll();
}

export function socialUiExitVisitFromHud(hud: GameHUD): void {
  if (hud.flooAutoAdvanceTimer) {
    window.clearTimeout(hud.flooAutoAdvanceTimer);
    hud.flooAutoAdvanceTimer = 0;
  }
  const res = hud.sim.exitNeighborVisit(false);
  if (res.ok) {
    hud.inspectSelection = null;
    hud.rideCamUid = null;
    hud.onCameraJump?.();
    centerCameraOnGrid(hud.cam, res.focusGx, res.focusGy);
    if (typeof window !== 'undefined' && window.location?.search) {
      const p = new URLSearchParams(window.location.search);
      if (p.has('visit') || p.has('tour')) {
        p.delete('visit');
        p.delete('tour');
        const nextQuery = p.toString();
        window.history.replaceState(
          null,
          '',
          `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ''}${window.location.hash}`
        );
      }
    }
  }
  hud.refreshAll();
}

export function socialUiSyncLiveNeighborSocialUI(hud: GameHUD): void {
  const social = hud.sim.ensureNeighborSocial();
  const fulfilledOwlCount = social.playerOwlHelpRequests.filter((r) => Boolean(r.fulfilledAt))
    .length;
  const sosRescuedAt = social.playerMinigameSos?.rescuedAt ?? 0;
  const sosClaimed = Boolean(social.playerMinigameSos?.claimed);
  const sig = `${social.lastSocialResetKey}|${social.friendshipTokens}|${fulfilledOwlCount}|${sosRescuedAt}|${sosClaimed}|${social.homeLanternMarks.length}|${social.dailyRescuesGivenIds.length}|${social.dailyGardenHelpsCount ?? 0}`;
  if (sig === hud.lastSocialLiveSig) return;
  hud.lastSocialLiveSig = sig;

  socialUiRefreshNeighborBadges(hud);
  const qDlg = hud.root.querySelector('#questDialog') as HTMLDialogElement | null;
  if (qDlg?.open && hud.activeQuestTab === 'orders') {
    hud.renderQuestDialog();
  }
  const nDlg = hud.root.querySelector('#neighborDialog') as HTMLDialogElement | null;
  const activeId = document.activeElement?.id ?? '';
  if (nDlg?.open && activeId !== 'inpFlooDisplayName') {
    socialUiRenderNeighborDialog(hud);
  }
}

export function socialUiRefreshNeighborBadges(hud: GameHUD): void {
  const social = hud.sim.ensureNeighborSocial();
  const chestsReady = Math.floor(social.friendshipTokens / FRIENDSHIP_CHEST_TOKEN_COST);
  const sosReady =
    social.playerMinigameSos &&
    !social.playerMinigameSos.claimed &&
    Boolean(social.playerMinigameSos.rescuedAt)
      ? 1
      : 0;
  const homeLanterns = social.homeLanternMarks.length;
  const urgentReady = chestsReady + sosReady + homeLanterns;

  const rescuesLeftToday = Math.max(
    0,
    MAX_DAILY_MINIGAME_RESCUES - social.dailyRescuesGivenIds.length
  );
  const openFriendSosCount =
    rescuesLeftToday > 0
      ? social.neighbors.filter(
          (n) =>
            n.minigameSos &&
            !n.minigameSos.rescuedToday &&
            !social.dailyRescuesGivenIds.includes(n.id)
        ).length
      : 0;
  const helpableFlooCount =
    hud.sim.state.level >= FLOO_VISIT_UNLOCK_LEVEL &&
    (social.dailyGardenHelpsCount ?? 0) < MAX_DAILY_FRIEND_HELPS
      ? hud.flooDirectoryRows.filter((r) => canHelpFlooVisitRow(r)).length
      : 0;

  const badge = hud.root.querySelector('#badgeNeighborCount') as HTMLElement | null;
  if (badge) {
    const shown =
      urgentReady > 0
        ? urgentReady
        : openFriendSosCount > 0
          ? openFriendSosCount
          : helpableFlooCount;
    if (shown > 0) {
      badge.textContent = String(shown);
      badge.classList.toggle('is-ready-green', urgentReady > 0);
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }

  const manageBadge = hud.root.querySelector('#badgeManageNeighborCount') as HTMLElement | null;
  if (manageBadge) {
    if (urgentReady > 0) {
      manageBadge.textContent = String(urgentReady);
      manageBadge.classList.remove('hidden');
    } else {
      manageBadge.classList.add('hidden');
    }
  }
}

export function socialUiRenderVisitorDockBar(hud: GameHUD): void {
  const bar = hud.root.querySelector('#visitorDockBar') as HTMLElement | null;
  if (!bar) return;

  if (hud.photoModeActive) {
    bar.classList.add('hidden');
    bar.innerHTML = '';
    return;
  }

  // Chế độ 1: Đang tham quan Vườn Mẫu Danh Dự Hogwarts (mở ngay từ Cấp 1)
  const honorTour = hud.sim.getActiveHonorGardenTour();
  if (honorTour) {
    bar.classList.remove('hidden');
    bar.innerHTML = `
      <div class="visitor-dock-head">
        <span class="visitor-avatar-pill" aria-hidden="true">${escapeHtml(avatarGlyph(honorTour.avatarEmoji, honorTour.titleVi))}</span>
        <div class="visitor-meta-col">
          <div class="visitor-title-row">
            <strong>${escapeHtml(honorTour.titleVi)}</strong>
            <span class="visitor-lv-tag">🏛️ Vườn Mẫu · Lv.${honorTour.level}</span>
          </div>
          <div class="visitor-sub-row">
            <span><span class="hs-raw">${escapeHtml(honorTour.ownerName)}</span> · ${escapeHtml(HOUSE_LABEL_MAP[honorTour.house])}</span>
          </div>
        </div>
      </div>
      <div class="visitor-dock-actions">
        <button id="btnHonorPrev" type="button" class="brass-btn" title="Vườn mẫu trước">‹</button>
        <button id="btnHonorNext" type="button" class="brass-btn gold-cta" title="Sang Vườn Mẫu kế tiếp">🏛️ Vườn mẫu tiếp ›</button>
        <button id="btnHonorShareFloo" type="button" class="brass-btn" title="Khoe vườn trên Mạng Floo">🔥 Khoe Floo</button>
        <button id="btnVisitorReturnHome" type="button" class="brass-btn visitor-home-cta" title="Về vườn nhà">🏡 Về vườn</button>
      </div>
    `;

    bar.querySelector('#btnHonorPrev')?.addEventListener('click', () => {
      const res = hud.sim.cycleHonorGardenTour(-1);
      if (res.ok && typeof res.focusGx === 'number' && typeof res.focusGy === 'number') {
        hud.onCameraJump?.();
        centerCameraOnGrid(hud.cam, res.focusGx, res.focusGy);
      }
      hud.refreshAll();
    });
    bar.querySelector('#btnHonorNext')?.addEventListener('click', () => {
      const res = hud.sim.cycleHonorGardenTour(1);
      if (res.ok && typeof res.focusGx === 'number' && typeof res.focusGy === 'number') {
        hud.onCameraJump?.();
        centerCameraOnGrid(hud.cam, res.focusGx, res.focusGy);
      }
      hud.refreshAll();
    });
    bar.querySelector('#btnHonorShareFloo')?.addEventListener('click', () => {
      socialUiShareValleyToFloo(hud);
    });
    bar.querySelector('#btnVisitorReturnHome')?.addEventListener('click', () => {
      socialUiExitVisitFromHud(hud);
    });
    return;
  }

  // Chế độ 2: Đang bay Floo thăm thung lũng thành viên cộng đồng HPVN
  const nb = hud.sim.getActiveVisitingNeighbor();
  if (!nb) {
    bar.classList.add('hidden');
    bar.innerHTML = '';
    return;
  }

  const social = hud.sim.ensureNeighborSocial();
  const nowMs = Date.now();
  const helpsDone = Math.min(
    MAX_DAILY_FRIEND_HELPS,
    Math.max(
      social.dailyGardenHelpsCount ?? 0,
      nb.helpedViaFlooToday ? 1 : nb.helpedMarksToday.length
    )
  );
  const helpsLeft = Math.max(0, MAX_DAILY_FRIEND_HELPS - helpsDone);
  const alreadyHelpedThisHost = Boolean(nb.helpedViaFlooToday || nb.helpedMarksToday.length > 0);
  const hostCapReached = (nb.hostHelpsLeft ?? 10) <= 0;
  const isBurning = Boolean(nb.fireUntilMs && nb.fireUntilMs > nowMs);
  const canFlooHelp = !alreadyHelpedThisHost && helpsLeft > 0 && !hostCapReached;

  const likedToday = social.dailyLikedNeighborIds.includes(nb.id);
  const mysteryClaimedToday = social.dailyMysteryClaimedIds.includes(nb.id);
  const openCrates = nb.owlHelpCrates.filter((c) => !c.fulfilledByPlayerToday).length;
  const canRescue = hud.sim.canRescueNeighborMinigame(nb.id).ok;
  const coOpPendingCount = openCrates + (canRescue ? 1 : 0);

  const queueRows =
    hud.flooQueueRows.length > 0 ? hud.flooQueueRows : hud.flooDirectoryRows;
  const activeHostUid = nb.remoteUserId || nb.id.replace(/^player_/, '');

  const stripHtml =
    queueRows.length > 1
      ? `
        <div class="floo-visit-strip" role="list" aria-label="Hàng đợi Cổng Bay Floo">
          ${queueRows
            .slice(0, 12)
            .map((r) => {
              const isCurrent = r.uid === activeHostUid;
              const needHelp = canHelpFlooVisitRow(r, nowMs);
              const burn = Boolean(r.fire && r.fire.until > nowMs);
              return `
                <button
                  type="button"
                  class="floo-strip-dot ${isCurrent ? 'is-current' : ''} ${needHelp ? 'is-helpable' : ''} ${burn ? 'is-fire' : ''}"
                  data-floo-jump="${escapeHtml(r.uid)}"
                  title="${escapeHtml(r.username)} (Lv.${r.level})"
                >
                  ${buildAvatarBadgeHtml(r.avatarUrl, avatarGlyph(r.avatarEmoji, r.username), 'floo-strip-avatar')}
                  ${burn ? '<span class="floo-mini-fire" aria-hidden="true">🔥</span>' : ''}
                </button>
              `;
            })
            .join('')}
        </div>
      `
      : '';

  const helpBtnLabel = alreadyHelpedThisHost
    ? '✓ Đã giúp (-15p)'
    : helpsLeft <= 0
      ? 'Hết lượt (5/5)'
      : hostCapReached
        ? 'Đủ lượt nhận'
        : '🔥 Chăm giúp (-15p)';

  bar.classList.remove('hidden');
  bar.innerHTML = `
    ${stripHtml}
    <div class="visitor-dock-main-row">
      <div class="visitor-dock-head">
        ${buildAvatarBadgeHtml(nb.avatarUrl, avatarGlyph(nb.avatarEmoji, nb.name), 'visitor-avatar-pill')}
        <div class="visitor-meta-col">
          <div class="visitor-title-row">
            <strong class="hs-raw">${escapeHtml(nb.name)}</strong>
            <span class="visitor-lv-tag">Lv.${nb.level}</span>
            ${isBurning ? '<span class="floo-fire-tag">🔥 Đang cháy</span>' : ''}
          </div>
          <div class="visitor-sub-row">
            <span>🔥 Còn <strong>${helpsLeft}/${MAX_DAILY_FRIEND_HELPS}</strong> lượt</span>
            <span>•</span>
            <span>Rương Tình Bạn <strong>${social.friendshipTokens}/${FRIENDSHIP_CHEST_TOKEN_COST}</strong></span>
          </div>
        </div>
      </div>
      <div class="visitor-dock-actions">
        ${
          queueRows.length > 1
            ? `<button id="btnVisitorPrevFriend" type="button" class="brass-btn" title="Vườn trước">‹</button>`
            : ''
        }
        <button id="btnVisitorFlooHelp" type="button" class="brass-btn ${canFlooHelp ? 'gold-cta' : ''}" ${!canFlooHelp ? 'disabled' : ''} title="Chăm giúp toàn thung lũng (-15 phút chờ)">
          ${helpBtnLabel}
        </button>
        ${
          isBurning
            ? `<button id="btnVisitorExtinguish" type="button" class="brass-btn gold-cta" title="Dập lửa giúp hàng xóm">🧯 Dập lửa</button>`
            : ''
        }
        <button id="btnVisitorLike" type="button" class="brass-btn" ${likedToday ? 'disabled' : ''} title="Thả tim khen vườn">
          ${likedToday ? '✓ Tim' : '❤️ +1🍀'}
        </button>
        <button id="btnVisitorLocateGift" type="button" class="brass-btn" ${mysteryClaimedToday ? 'disabled' : ''} title="Tìm Giỏ Quà Bí Ẩn">
          ${mysteryClaimedToday ? '✓ Quà' : '🎁 Quà'}
        </button>
        <button id="btnVisitorLeaveGift" type="button" class="brass-btn" ${(social.dailyMysterySentIds ?? []).includes(nb.id) ? 'disabled' : ''} title="Giấu Rương Quà Bất Ngờ tặng chủ vườn (+2 🍀)">
          ${(social.dailyMysterySentIds ?? []).includes(nb.id) ? '✓ Đã tặng' : '🎁 Giấu quà'}
        </button>
        ${(() => {
          const standBought = Boolean(
            (hud.sim.homeStateWhileVisiting ?? hud.sim.state).roadsideStand?.dailyFriendBoughtIds?.includes(
              nb.id
            )
          );
          const standOffer = hud.sim.getNeighborRoadsideOffer(nb);
          const standMeta = getFarmItemMeta(standOffer.itemId);
          const standTitle = standOffer.isRealFriendListing
            ? `Sạp thật của ${nb.name}: ${standOffer.qty} ${standMeta.name} (${standOffer.totalSickle} Sickle)`
            : `Mua ${standOffer.qty} ${standMeta.name} ưu đãi từ Sạp Đầu Ngõ (${standOffer.totalSickle} Sickle)`;
          return `<button id="btnVisitorBuyStand" type="button" class="brass-btn ${!standBought && standOffer.isRealFriendListing ? 'gold-cta' : ''}" ${standBought ? 'disabled' : ''} title="${escapeHtml(standTitle)}">
          ${standBought ? '✓ Sạp' : standOffer.isRealFriendListing ? `🧺 Sạp (${standOffer.qty})` : '🧺 Sạp'}
        </button>`;
        })()}
        ${
          coOpPendingCount > 0
            ? `<button id="btnVisitorCoopBook" type="button" class="brass-btn gold-cta" title="Đóng Đơn Cú & Giải Cứu Màn Khó">📦 (${coOpPendingCount})</button>`
            : ''
        }
        <button id="btnVisitorNextFriend" type="button" class="brass-btn" title="Sang thung lũng tiếp theo">
          Vườn tiếp ›
        </button>
        <button id="btnVisitorReturnHome" type="button" class="brass-btn visitor-home-cta" title="Trở về vườn nhà">
          🏡 Về vườn
        </button>
      </div>
    </div>
  `;

  wireAvatarImgFallbacks(bar);

  bar.querySelectorAll<HTMLButtonElement>('[data-floo-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetUid = btn.dataset.flooJump;
      if (targetUid && targetUid !== activeHostUid) {
        socialUiEnterFlooMemberVisitFromHud(hud, targetUid, queueRows);
      }
    });
  });

  const helpLockKey = `${nb.id}:help`;
  bar.querySelector('#btnVisitorFlooHelp')?.addEventListener('click', async () => {
    if (bar.dataset.flooBusy === helpLockKey) return;
    bar.dataset.flooBusy = helpLockKey;
    const helpBtn = bar.querySelector('#btnVisitorFlooHelp') as HTMLButtonElement | null;
    if (helpBtn) helpBtn.disabled = true;

    try {
      let serverHelpsLeft: number | undefined;
      if (nb.remoteUserId) {
        try {
          const note = getPresetNoteMeta(social.selectedPresetNoteId);
          const rpcRes = await onlineServices.authoritativeClient.visit({
            hostUid: nb.remoteUserId,
            help: true,
            kind: 'water_crop',
            noteText: note.textVi,
          });
          if (typeof rpcRes.helpsLeft === 'number') {
            serverHelpsLeft = rpcRes.helpsLeft;
            hud.flooHelpsLeft = rpcRes.helpsLeft;
          }
        } catch (err) {
          // HPVN: a member's farm is helped only when the server counted it (no offline reward)
          const refusal = formatServerRefusalVi(err);
          hud.showToast(`${refusal.icon} ${refusal.text}`, refusal.icon);
          void socialUiRefreshFlooDirectory(hud, true);
          hud.refreshAll();
          return;
        }
      }

      if (hud.sim.getActiveVisitingNeighbor()?.id !== nb.id) {
        const markRowHelped = (rows: FlooVisitDirectoryRow[]) =>
          rows.map((r) => (r.uid === activeHostUid ? { ...r, helped: true } : r));
        hud.flooDirectoryRows = markRowHelped(hud.flooDirectoryRows);
        hud.flooQueueRows = markRowHelped(hud.flooQueueRows);
        hud.refreshAll();
        return;
      }

      const res = hud.sim.helpVisitedFlooMemberWholeGarden({ serverHelpsLeft });
      if (!res.ok) {
        hud.showToast(res.msg, '🤝');
        hud.refreshAll();
        return;
      }

      const markRowHelped = (rows: FlooVisitDirectoryRow[]) =>
        rows.map((r) => (r.uid === activeHostUid ? { ...r, helped: true } : r));
      hud.flooDirectoryRows = markRowHelped(hud.flooDirectoryRows);
      hud.flooQueueRows = markRowHelped(hud.flooQueueRows);
      hud.refreshAll();

      // Tự động chuyển sang vườn cần chăm kế tiếp sau 1.6s (chuẩn UX Bay Floo Hagrid's Garden)
      if (res.helpsLeft > 0 && hud.flooQueueRows.length > 1) {
        const nextRow = nextFlooVisit(hud.flooQueueRows, activeHostUid, 1);
        if (nextRow && nextRow.uid !== activeHostUid && canHelpFlooVisitRow(nextRow)) {
          if (hud.flooAutoAdvanceTimer) window.clearTimeout(hud.flooAutoAdvanceTimer);
          hud.flooAutoAdvanceTimer = window.setTimeout(() => {
            hud.flooAutoAdvanceTimer = 0;
            if (hud.sim.getActiveVisitingNeighbor()?.id === nb.id) {
              socialUiEnterFlooMemberVisitFromHud(hud, nextRow.uid, hud.flooQueueRows);
            }
          }, 1600);
        }
      }
    } finally {
      if (bar.dataset.flooBusy === helpLockKey) delete bar.dataset.flooBusy;
    }
  });

  const fireLockKey = `${nb.id}:fire`;
  bar.querySelector('#btnVisitorExtinguish')?.addEventListener('click', async () => {
    if (bar.dataset.flooBusy === fireLockKey) return;
    bar.dataset.flooBusy = fireLockKey;
    const extBtn = bar.querySelector('#btnVisitorExtinguish') as HTMLButtonElement | null;
    if (extBtn) extBtn.disabled = true;
    try {
      let paidSickle = 0;
      if (nb.remoteUserId) {
        const fireRes = await onlineServices.authoritativeClient.fireOut({
          hostUid: nb.remoteUserId,
        });
        paidSickle = Math.max(0, Math.floor(Number(fireRes?.price || 0)));
      }
      if (paidSickle > 0) {
        const homeOrActive = hud.sim.homeStateWhileVisiting ?? hud.sim.state;
        homeOrActive.galleons = Math.max(0, homeOrActive.galleons - paidSickle);
        if (hud.sim.homeStateWhileVisiting) {
          hud.sim.state.galleons = homeOrActive.galleons;
        }
      }
      nb.fireUntilMs = 0;
      const clearFire = (rows: FlooVisitDirectoryRow[]) =>
        rows.map((r) => (r.uid === activeHostUid ? { ...r, fire: null } : r));
      hud.flooDirectoryRows = clearFire(hud.flooDirectoryRows);
      hud.flooQueueRows = clearFire(hud.flooQueueRows);
      hud.showToast(
        paidSickle > 0
          ? `🧯 Đã dập tắt đám cháy giúp thung lũng ${nb.name} (-${paidSickle} Sickle)!`
          : `🧯 Đã dập tắt đám cháy giúp thung lũng ${nb.name}!`,
        '🧯'
      );
      hud.sim.saveToStorage();
      hud.refreshAll();
    } catch (err) {
      const refusal = formatServerRefusalVi(err);
      hud.showToast(`${refusal.icon} ${refusal.text}`, refusal.icon);
      if (extBtn) extBtn.disabled = false;
    } finally {
      if (bar.dataset.flooBusy === fireLockKey) delete bar.dataset.flooBusy;
    }
  });

  bar.querySelector('#btnVisitorLike')?.addEventListener('click', () => {
    const res = hud.sim.likeVisitedNeighborFarm();
    if (!res.ok) hud.showToast(res.msg, '❤️');
    hud.refreshAll();
  });

  bar.querySelector('#btnVisitorLocateGift')?.addEventListener('click', () => {
    if (mysteryClaimedToday) return;
    hud.rideCamUid = null;
    hud.onCameraJump?.();
    centerCameraOnGrid(hud.cam, nb.mysteryGiftGx + 0.5, nb.mysteryGiftGy + 0.5);
    hud.showToast(
      '🎁 Giỏ Quà Bí Ẩn đang lấp lánh tại đây — nhấp trực tiếp vào hộp quà để nhận +1 🍀!',
      '🎁'
    );
  });

  bar.querySelector('#btnVisitorCoopBook')?.addEventListener('click', () => {
    socialUiOpenNeighborDialog(hud, 'friends', nb.id);
  });

  bar.querySelector('#btnVisitorPrevFriend')?.addEventListener('click', () => {
    const prevRow = nextFlooVisit(queueRows, activeHostUid, -1);
    if (prevRow && prevRow.uid !== activeHostUid) {
      socialUiEnterFlooMemberVisitFromHud(hud, prevRow.uid, queueRows);
    }
  });

  bar.querySelector('#btnVisitorNextFriend')?.addEventListener('click', () => {
    if (queueRows.length > 1) {
      const nextRow = nextFlooVisit(queueRows, activeHostUid, 1);
      if (nextRow && nextRow.uid !== activeHostUid) {
        socialUiEnterFlooMemberVisitFromHud(hud, nextRow.uid, queueRows);
        return;
      }
    }
    const res = hud.sim.cycleNextNeighborVisit();
    if (res.ok && typeof res.focusGx === 'number' && typeof res.focusGy === 'number') {
      hud.rideCamUid = null;
      hud.onCameraJump?.();
      centerCameraOnGrid(hud.cam, res.focusGx, res.focusGy);
    }
    hud.refreshAll();
  });

  bar.querySelector('#btnVisitorReturnHome')?.addEventListener('click', () => {
    socialUiExitVisitFromHud(hud);
  });
  const standLockKey = `${nb.id}:stand`;
  bar.querySelector('#btnVisitorBuyStand')?.addEventListener('click', () => {
    if (bar.dataset.flooBusy === standLockKey) return;
    const buyBtn = bar.querySelector('#btnVisitorBuyStand') as HTMLButtonElement | null;
    const offer = hud.sim.getNeighborRoadsideOffer(nb);
    if (nb.remoteUserId && offer.isRealFriendListing && typeof offer.slotIndex === 'number') {
      const home = hud.sim.homeStateWhileVisiting ?? hud.sim.state;
      if (!home.sandboxMode && home.galleons < offer.totalSickle) {
        hud.showToast(`Cần ${offer.totalSickle.toLocaleString('vi-VN')} Sickle để mua Quầy Ven Đường này!`, '🧺');
        return;
      }
      const barnUsed = hud.sim.getBarnTotalUsed();
      const barnCap = home.farmBarn?.capacity ?? 60;
      if (barnUsed + offer.qty > barnCap) {
        hud.showToast(`Kho Đỏ cần còn trống ít nhất ${offer.qty} ô trước khi mua!`, '🧺');
        return;
      }
      const slotIdx = offer.slotIndex;
      bar.dataset.flooBusy = standLockKey;
      if (buyBtn) buyBtn.disabled = true;
      const reqId = `stand_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      void onlineServices.authoritativeClient
        .buyRoadsideStand({
          hostUid: nb.remoteUserId,
          slotIndex: slotIdx,
          itemId: offer.itemId,
          qty: offer.qty,
          totalSickle: offer.totalSickle,
          requestId: reqId,
        })
        .then((rpc) => {
          if (rpc.status === 'refused') {
            markCachedNeighborStandSlotSold(nb, slotIdx, 'Bạn HPVN');
            hud.showToast(`🧺 ${rpc.msg}`, '🧺');
            hud.refreshAll();
            return;
          }
          if (rpc.status !== 'ok') {
            hud.showToast('🧺 Không thể kết nối máy chủ HPVN để xác thực giao dịch Quầy Ven Đường!', '🧺');
            hud.refreshAll();
            return;
          }
          if (hud.sim.getActiveVisitingNeighbor()?.id !== nb.id) {
            markCachedNeighborStandSlotSold(nb, slotIdx, 'Bạn HPVN');
            hud.refreshAll();
            return;
          }
          const res = hud.sim.buyVisitedNeighborRoadsideOffer({
            atomicServerVerified: true,
            expectedSlotIndex: slotIdx,
          });
          if (!res.ok) hud.showToast(res.msg, '🧺');
          else void flushFarmSave();
          hud.refreshAll();
        })
        .finally(() => {
          if (bar.dataset.flooBusy === standLockKey) delete bar.dataset.flooBusy;
        });
      return;
    }
    const res = hud.sim.buyVisitedNeighborRoadsideOffer();
    if (!res.ok) hud.showToast(res.msg, '🧺');
    hud.refreshAll();
  });
  bar.querySelector('#btnVisitorLeaveGift')?.addEventListener('click', () => {
    const res = hud.sim.leaveMysteryGiftForNeighbor();
    if (!res.ok) hud.showToast(res.msg, '🎁');
    hud.refreshAll();
  });
}

export function socialUiRenderNeighborDialog(hud: GameHUD): void {
  const box = hud.root.querySelector('#neighborDialogContent') as HTMLElement | null;
  if (!box) return;
  const prevNbTab = box.dataset.activeNbTab ?? '';
  const scrollSnap = captureModalScrollSnapshot(box);

  const social = hud.sim.ensureNeighborSocial();
  const visitingNb = hud.sim.getActiveVisitingNeighbor();
  const activeHonorTour = hud.sim.getActiveHonorGardenTour();
  const nowMs = Date.now();
  const playerHouse = getPlayerPrimaryHouse(hud);
  const playerDisplayName =
    social.playerDisplayName?.trim() ||
    hud.sim.state.parkName?.trim() ||
    'Phù Thủy Hang Sóc';

  const helpsUsedToday = Math.min(
    MAX_DAILY_FRIEND_HELPS,
    Math.max(0, social.dailyGardenHelpsCount ?? 0)
  );
  const helpsLeftToday = Math.max(0, MAX_DAILY_FRIEND_HELPS - helpsUsedToday);
  const rescuesGivenLeft = Math.max(
    0,
    MAX_DAILY_MINIGAME_RESCUES - social.dailyRescuesGivenIds.length
  );
  const rescuesReceivedLeft = Math.max(
    0,
    MAX_DAILY_MINIGAME_RESCUES - social.dailyRescuesReceivedCount
  );
  const owlHelpLeft = Math.max(
    0,
    MAX_DAILY_OWL_HELP_REQUESTS - social.dailyOwlHelpRequestedCount
  );
  const chestReady = social.friendshipTokens >= FRIENDSHIP_CHEST_TOKEN_COST;
  const chestPct = Math.min(
    100,
    Math.round((social.friendshipTokens / FRIENDSHIP_CHEST_TOKEN_COST) * 100)
  );
  const mySos =
    social.playerMinigameSos && !social.playerMinigameSos.claimed
      ? social.playerMinigameSos
      : null;

  const isFlooUnlocked =
    hud.sim.state.level >= FLOO_VISIT_UNLOCK_LEVEL ||
    hud.sim.state.sandboxMode ||
    hud.sim.isHeadmasterPreview;

  const tabsHtml = `
    <div class="workshop-tabs nb-tabs" role="group" aria-label="Cổng Floo">
      <button type="button" data-nbtab="friends" data-active="${hud.activeNeighborTab === 'friends'}" aria-pressed="${hud.activeNeighborTab === 'friends'}" class="brass-btn">
        <span class="hs-long">Cổng Floo</span><span class="hs-short">Floo</span>
      </button>
      <button type="button" data-nbtab="postcard" data-active="${hud.activeNeighborTab === 'postcard'}" aria-pressed="${hud.activeNeighborTab === 'postcard'}" class="brass-btn">
        Bưu Thiếp ${!social.dailyFlooShareClaimed ? '<span class="nb-tab-badge" aria-label="có quà">!</span>' : ''}
      </button>
      <button type="button" data-nbtab="chest" data-active="${hud.activeNeighborTab === 'chest'}" aria-pressed="${hud.activeNeighborTab === 'chest'}" class="brass-btn">
        <span class="hs-long">Rương &amp; SOS</span><span class="hs-short">Rương</span> ${chestReady || mySos?.rescuedAt ? '<span class="nb-tab-badge" aria-label="có quà">!</span>' : ''}
      </button>
      <button type="button" data-nbtab="log" data-active="${hud.activeNeighborTab === 'log'}" aria-pressed="${hud.activeNeighborTab === 'log'}" class="brass-btn">
        Lưu Bút ${social.activityLog.length ? `<span class="nb-tab-badge">${social.activityLog.length}</span>` : ''}
      </button>
    </div>
  `;

  let bodyHtml = '';

  if (hud.activeNeighborTab === 'friends') {
    const quickAlertBanners: string[] = [];
    if ((social.homeVisitorGifts?.length ?? 0) > 0) {
      quickAlertBanners.push(`
        <div class="nb-alert-banner ready">
          <span>🎁 <strong>${social.homeVisitorGifts!.length} Rương Quà Bạn Bè</strong> tại sân</span>
          <button id="btnNbClaimVisitorGift" type="button" class="brass-btn gold-cta nb-mini-cta">Mở quà</button>
        </div>
      `);
    }
    if (social.homeLanternMarks.length > 0) {
      quickAlertBanners.push(`
        <div class="nb-alert-banner ready">
          <span>🏮 <strong>${social.homeLanternMarks.length} Đèn Lồng</strong> tại vườn</span>
          <button id="btnNbClaimAllLanterns" type="button" class="brass-btn gold-cta nb-mini-cta">Nhận +${social.homeLanternMarks.length} 🍀</button>
        </div>
      `);
    }

    const identityCardHtml = `
      <section class="floo-identity-card">
        <div class="floo-identity-main">
          ${buildAvatarBadgeHtml(social.playerAvatarUrl, HOUSE_CREST_MAP[playerHouse], 'floo-identity-avatar')}
          <div class="floo-identity-fields">
            <strong class="hs-card-title hs-raw">${escapeHtml(playerDisplayName)}</strong>
            <div class="floo-identity-badges">
              <span class="nb-badge-pill">Lv.${hud.sim.state.level}</span>
              <span class="nb-badge-pill house">${HOUSE_LABEL_MAP[playerHouse]}</span>
              <span class="floo-verified-tag">HPVN</span>
            </div>
          </div>
        </div>
      </section>
    `;

    let flooHearthHtml = '';
    if (!isFlooUnlocked) {
      const lvPct = Math.min(
        100,
        Math.round((hud.sim.state.level / FLOO_VISIT_UNLOCK_LEVEL) * 100)
      );
      flooHearthHtml = `
        <section class="floo-hearth-hero is-locked">
          <div class="floo-hearth-head">
            <div class="floo-hearth-flame" aria-hidden="true">🔥</div>
            <div class="floo-hearth-copy">
              <h3 class="floo-hearth-title">Cổng Floo Cộng Đồng · Mở Cấp ${FLOO_VISIT_UNLOCK_LEVEL}</h3>
              <div class="floo-hearth-sub">
                Cấp ${hud.sim.state.level}/${FLOO_VISIT_UNLOCK_LEVEL} · Tự kết nối vườn thành viên HPVN
              </div>
              <div class="quest-bar floo-lv-bar">
                <div class="quest-bar-fill" style="width:${lvPct}%"></div>
              </div>
            </div>
          </div>
        </section>
      `;
    } else {
      const orderedRows = flooVisitOrder(hud.flooDirectoryRows, nowMs);
      const helpableCount = orderedRows.filter((r) => canHelpFlooVisitRow(r, nowMs)).length;

      const helpersCombined = [
        ...hud.flooHelpersToday,
        ...social.homeLanternMarks.map((m) => ({
          uid: m.helperId,
          name: m.helperName,
          avatarEmoji: m.helperEmoji,
          avatarUrl: m.helperAvatarUrl,
          at: m.createdAt,
        })),
      ];
      const uniqueHelpers = Array.from(
        new Map(helpersCombined.map((h) => [h.uid || h.name, h])).values()
      );
      const helpersStripHtml =
        uniqueHelpers.length > 0
          ? `
            <div class="floo-helpers-strip">
              <div class="floo-helpers-avatars">
                ${uniqueHelpers
                  .slice(0, 6)
                  .map((h) =>
                    buildAvatarBadgeHtml(h.avatarUrl, avatarGlyph(h.avatarEmoji, h.name), 'floo-helper-chip')
                  )
                  .join('')}
              </div>
              <div class="floo-helpers-text">
                <strong>${escapeHtml(formatFlooHelperNamesVi(uniqueHelpers))}</strong> đã giúp · −${uniqueHelpers.length * 15} phút
              </div>
            </div>
          `
          : '';

      const portalsGridHtml =
        orderedRows.length > 0
          ? `
            <div class="floo-portal-grid" role="list">
              ${orderedRows
                .map((row) => {
                  const isBurn = Boolean(row.fire && row.fire.until > nowMs);
                  const needHelp = canHelpFlooVisitRow(row, nowMs);
                  const isCurrentVisit =
                    visitingNb?.remoteUserId === row.uid ||
                    visitingNb?.id === `player_${row.uid}`;
                  const statusLabel = isBurn
                    ? '🔥 Đang cháy'
                    : row.helped
                      ? '✓ Đã giúp'
                      : row.growing > 0
                        ? `🌱 ${row.growing} mẻ`
                        : '🌿 Yên bình';
                  return `
                    <button
                      type="button"
                      role="listitem"
                      class="floo-portal-tile ${isBurn ? 'is-fire' : ''} ${needHelp ? 'is-helpable' : ''} ${row.helped ? 'is-helped' : ''} ${isCurrentVisit ? 'is-visiting' : ''}"
                      data-floo-portal="${escapeHtml(row.uid)}"
                    >
                      <div class="floo-portal-ring">
                        ${buildAvatarBadgeHtml(row.avatarUrl, avatarGlyph(row.avatarEmoji, row.username), 'floo-portal-avatar')}
                        ${isBurn ? '<span class="floo-portal-fire-badge" aria-hidden="true">🔥</span>' : ''}
                        <span class="floo-portal-lv">Lv.${row.level}</span>
                      </div>
                      <strong class="floo-portal-name hs-raw">${escapeHtml(row.username)}</strong>
                      <span class="floo-portal-park">${escapeHtml((row.house ? HOUSE_CREST_MAP[row.house] : '') || '🪄')} ${escapeHtml(row.parkName || '')}</span>
                      <span class="floo-portal-status">${statusLabel}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          `
          : `
            <div class="nb-panel-card">
              ${hud.flooLoading ? 'Đang kết nối Cổng Floo…' : 'Chưa có vườn trực tuyến.'}
            </div>
          `;

      const coopNeighbors = social.neighbors.filter(
        (nb) =>
          nb.owlHelpCrates.some((c) => !c.fulfilledByPlayerToday) ||
          Boolean(nb.minigameSos && !nb.minigameSos.rescuedToday)
      );
      const coopSectionHtml =
        coopNeighbors.length > 0
          ? `
            <section class="floo-coop-board">
              <h3 class="nb-section-title">Tương trợ</h3>
              <div class="nb-friends-list">
                ${coopNeighbors
                  .slice(0, 6)
                  .map((nb) => {
                    const rescueCheck = hud.sim.canRescueNeighborMinigame(nb.id);
                    const sos = nb.minigameSos;
                    const sosMeta = sos ? getMinigameKindLabelVi(sos.kind) : null;
                    const alreadyRescued = Boolean(
                      sos && (sos.rescuedToday || social.dailyRescuesGivenIds.includes(nb.id))
                    );
                    const cratesHtml = nb.owlHelpCrates
                      .filter((c) => !c.fulfilledByPlayerToday)
                      .map((crate) => {
                        const meta = getFarmItemMeta(crate.itemId);
                        const have = hud.sim.getFarmItemCount(crate.itemId);
                        const enough = hud.sim.state.sandboxMode || have >= crate.qty;
                        return `
                          <div class="nb-crate-item">
                            <img src="${meta.iconSrc}" alt="${escapeHtml(meta.name)}" class="nb-crate-icon" />
                            <div class="nb-crate-info">
                              <div class="nb-crate-title">${crate.qty} ${escapeHtml(meta.name)} <span class="nb-crate-stock">(${hud.sim.state.sandboxMode ? '∞' : have}/${crate.qty})</span></div>
                              <div class="nb-crate-rew">+${crate.rewardTokens} 🍀 · +${crate.rewardSickle} Sickle</div>
                            </div>
                            <button type="button" class="brass-btn ${enough ? 'gold-cta' : ''} nb-mini-cta" data-nb-crate="${escapeHtml(nb.id)}|${escapeHtml(crate.id)}" ${!enough ? 'disabled' : ''}>Đóng giúp</button>
                          </div>
                        `;
                      })
                      .join('');

                    const sosHtml =
                      sos && sosMeta && !alreadyRescued
                        ? `
                          <div class="nb-coop-section sos">
                            <div class="nb-sos-row">
                              <div class="nb-sos-info">
                                <div class="nb-sos-title">${sosMeta.icon} ${escapeHtml(sosMeta.nameVi)} · <strong>Màn ${sos.stage}</strong></div>
                              </div>
                              <button type="button" class="brass-btn gold-cta nb-mini-cta" data-nb-rescue="${escapeHtml(nb.id)}" ${!rescueCheck.ok ? 'disabled' : ''}>Cứu hộ</button>
                            </div>
                          </div>
                        `
                        : '';

                    return `
                      <article class="nb-friend-card ${hud.focusedNeighborId === nb.id ? 'focused' : ''}" data-neighbor-card="${escapeHtml(nb.id)}">
                        <div class="nb-card-head">
                          ${buildAvatarBadgeHtml(nb.avatarUrl, avatarGlyph(nb.avatarEmoji, nb.name), 'nb-avatar-circle')}
                          <div class="nb-head-info">
                            <div class="nb-name-row">
                              <strong class="nb-friend-name hs-raw">${escapeHtml(nb.name)}</strong>
                              <span class="nb-badge-pill">Lv.${nb.level}</span>
                              <span class="nb-badge-pill house">${HOUSE_LABEL_MAP[nb.house] ?? escapeHtml(String(nb.house ?? 'Hogwarts'))}</span>
                            </div>
                          </div>
                          <button type="button" class="brass-btn nb-mini-cta" data-nb-visit="${escapeHtml(nb.id)}">Bay tới</button>
                        </div>
                        ${cratesHtml ? `<div class="nb-coop-section"><div class="nb-crate-list">${cratesHtml}</div></div>` : ''}
                        ${sosHtml}
                      </article>
                    `;
                  })
                  .join('')}
              </div>
            </section>
          `
          : '';

      flooHearthHtml = `
        <section class="floo-hearth-hero">
          <div class="floo-hearth-head">
            <div class="floo-hearth-flame" aria-hidden="true">🔥</div>
            <div class="floo-hearth-copy">
              <h3 class="floo-hearth-title">Cổng Floo Cộng Đồng</h3>
              <div class="floo-hearth-sub">
                Giúp vườn: ${helpsLeftToday}/${MAX_DAILY_FRIEND_HELPS} · ${helpableCount} vườn chờ (−15p)
              </div>
            </div>
            <div class="floo-hearth-actions">
              <button id="btnFlooRefreshDir" type="button" class="brass-btn nb-mini-cta" aria-label="Làm mới" ${hud.flooLoading ? 'disabled' : ''}>
                ${hud.flooLoading ? '…' : 'Làm mới'}
              </button>
              <button id="btnFlooQuickJump" type="button" class="brass-btn gold-cta" ${orderedRows.length === 0 ? 'disabled' : ''}>
                Bay Floo
              </button>
            </div>
          </div>
          ${helpersStripHtml}
        </section>
        ${portalsGridHtml}
        ${coopSectionHtml}
      `;
    }

    const honorGardensHtml = `
      <section class="honor-gardens-section">
        <div class="honor-gardens-header">
          <h3 class="nb-section-title">Vườn mẫu</h3>
          <span class="honor-daily-pill">
            ${!social.dailyHonorTourClaimed ? '+8 Sickle · +15 XP/ngày' : '✓ Đã nhận hôm nay'}
          </span>
        </div>
        <div class="honor-gardens-grid">
          ${HONOR_GARDENS.map((g) => {
            const isCurrentTour = activeHonorTour?.id === g.id;
            return `
              <article class="honor-garden-card ${isCurrentTour ? 'visiting' : ''}">
                <div class="honor-garden-top">
                  <span class="honor-garden-emoji" aria-hidden="true">${escapeHtml(avatarGlyph(g.avatarEmoji, g.ownerName))}</span>
                  <div class="honor-garden-meta">
                    <strong class="honor-garden-title">${escapeHtml(g.titleVi)}</strong>
                    <span class="honor-garden-owner"><span class="hs-raw">${escapeHtml(g.ownerName)}</span> · Lv.${g.level} · ${HOUSE_LABEL_MAP[g.house]}</span>
                  </div>
                </div>
                <div class="honor-garden-foot">
                  <span class="nb-badge-pill">${escapeHtml(HONOR_SKY_VI[g.weather] ?? g.weather)} · ${escapeHtml(HONOR_SKY_VI[g.atmosphere] ?? g.atmosphere)}</span>
                  ${
                    isCurrentTour
                      ? `<button type="button" id="btnNbExitCurrentVisit" class="brass-btn visitor-home-cta nb-mini-cta">Về vườn</button>`
                      : `<button type="button" class="brass-btn gold-cta nb-mini-cta" data-honor-tour="${escapeHtml(g.id)}">Tham quan</button>`
                  }
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </section>
    `;

    bodyHtml = `
      ${quickAlertBanners.join('')}
      ${identityCardHtml}
      ${
        isFlooUnlocked
          ? `${flooHearthHtml}${honorGardensHtml}`
          : `${honorGardensHtml}${flooHearthHtml}`
      }
    `;
  } else if (hud.activeNeighborTab === 'postcard') {
    const meta = buildPlayerPostcardMeta(hud);
    const previewMsg = formatFlooShareMessage(meta);
    const activeTheme: PostcardFrameThemeId = social.postcardTheme || 'classic_burrow';
    const themeBtnsHtml = (Object.keys(POSTCARD_FRAME_THEME_META) as PostcardFrameThemeId[])
      .map((tid) => {
        const tm = POSTCARD_FRAME_THEME_META[tid];
        const isAct = tid === activeTheme;
        return `<button type="button" data-postcard-theme="${tid}" data-active="${isAct}" aria-pressed="${isAct}" class="brass-btn ${isAct ? 'gold-cta' : ''}" style="font-size:12px;padding:4px 10px;">${tm.badgeVi} · ${escapeHtml(tm.labelVi)}</button>`;
      })
      .join('');
    bodyHtml = `
      <section class="nb-panel-card highlight floo-postcard-wrap">
        <div class="honor-gardens-header">
          <h3 class="nb-section-title">Bưu thiếp</h3>
          <span class="honor-daily-pill">
            ${!social.dailyFlooShareClaimed ? '+10 Sickle · +1 🍀' : '✓ Đã nhận hôm nay'}
          </span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;" role="group" aria-label="Chủ đề khung bưu thiếp">
          ${themeBtnsHtml}
        </div>
        <div class="floo-postcard-stage">
          <canvas id="flooPostcardCanvas" width="640" height="380" class="floo-postcard-canvas"></canvas>
        </div>
        <div class="floo-postcard-caption">${escapeHtml(previewMsg)}</div>
        <div class="floo-postcard-actions">
          <button id="btnPostcardShareFloo" type="button" class="brass-btn gold-cta">
            Chia sẻ lên Floo
          </button>
        </div>
      </section>
    `;
  } else if (hud.activeNeighborTab === 'chest') {
    const owlReqsHtml =
      social.playerOwlHelpRequests.length > 0
        ? social.playerOwlHelpRequests
            .map((r) => {
              const meta = getFarmItemMeta(r.itemId);
              return `
                <div class="nb-crate-item ${r.fulfilledAt ? 'done' : ''}">
                  <img src="${meta.iconSrc}" alt="${escapeHtml(meta.name)}" class="nb-crate-icon" />
                  <div class="nb-crate-info">
                    <div class="nb-crate-title">${r.qty} ${escapeHtml(meta.name)}</div>
                    <div class="nb-crate-rew">${
                      r.fulfilledAt
                        ? `✓ ${escapeHtml(r.helperEmoji ?? '🦉')} <span class="hs-raw">${escapeHtml(r.helperName ?? 'Bạn HPVN')}</span>`
                        : 'Đang chờ bạn giúp'
                    }</div>
                  </div>
                </div>
              `;
            })
            .join('')
        : `<div class="floo-muted-note">Chưa có đơn nhờ giúp.</div>`;

    bodyHtml = `
      <div class="nb-chest-grid">
        <section class="nb-panel-card highlight">
          <h3 class="nb-section-title">Rương Tình Bạn (${social.friendshipTokens}/${FRIENDSHIP_CHEST_TOKEN_COST})</h3>
          <div class="quest-bar floo-lv-bar">
            <div class="quest-bar-fill" style="width:${chestPct}%"></div>
          </div>
          <div class="nb-chest-rewards">
            <span class="owl-rew-pill gold">🌟 +2</span>
            <span class="owl-rew-pill plug"><img class="hs-ico" src="/game/trang-trai-hang-soc/sprites/beast_phoenix.webp" alt="" aria-hidden="true" draggable="false"> +1 Bùa</span>
            <span class="owl-rew-pill xp">🌱 +2</span>
            <span class="owl-rew-pill gold">🪙 +150 Sickle</span>
          </div>
          <div class="floo-chest-foot">
            <span class="floo-chest-count">Đã mở: ${social.chestsOpened}</span>
            <button id="btnNbOpenFriendshipChest" type="button" class="brass-btn gold-cta" ${!chestReady ? 'disabled' : ''}>
              Mở rương (🍀 ${FRIENDSHIP_CHEST_TOKEN_COST})
            </button>
          </div>
        </section>

        <section class="nb-panel-card">
          ${(() => {
            const coop = hud.sim.ensureCoopSupplyCrate();
            const coopSummary = hud.sim.getNeighborhoodCoopSummary();
            const coopPct = Math.min(100, Math.round((coopSummary.totalPoints / 500) * 100));
            const contribCandidates: FarmItemId[] = [
              'ottery_wheat',
              'honey_carrot',
              'garden_pumpkin',
              'burrow_apple',
              'cinnamon_apple_pie',
              'farm_egg_wool',
            ];
            const contribBtns = contribCandidates
              .map((iid) => {
                const have = hud.sim.getFarmItemCount(iid);
                const canSend =
                  (hud.sim.state.sandboxMode || have >= 2) &&
                  (hud.sim.state.sandboxMode || coop.playerContributedToday < MAX_DAILY_COOP_CONTRIBUTIONS);
                const meta = getFarmItemMeta(iid);
                return `<button type="button" data-coop-contrib="${iid}" ${canSend ? '' : 'disabled'} class="brass-btn ${canSend ? 'gold-cta' : ''}" style="font-size:12px;padding:4px 8px;">Góp 2 ${escapeHtml(meta.name)} (${hud.sim.state.sandboxMode ? '∞' : have})</button>`;
              })
              .join('');
            const msBtns = COOP_CRATE_MILESTONES.map((ms) => {
              const claimed = coop.claimedMilestones.includes(ms.step);
              const canClaim = !claimed && (hud.sim.state.sandboxMode || coopSummary.totalPoints >= ms.target);
              return `<button type="button" data-coop-milestone="${ms.step}" ${canClaim ? '' : 'disabled'} class="brass-btn ${canClaim ? 'gold-cta' : ''}" style="font-size:12px;padding:4px 8px;">${claimed ? `✓ Mốc ${ms.step}` : `🎁 Mốc ${ms.step} (${ms.target}đ)`}</button>`;
            }).join('');
            const syncedRosterHtml =
              coopSummary.syncedContributors.length > 0
                ? `<div class="hs-coop-roster">
                    <span class="hs-coop-roster-label">${
                      coopSummary.isServerAuthoritative
                        ? `✨ Quỹ Liên Minh HPVN (+${coopSummary.syncedFriendPoints}đ):`
                        : `🔥 Bạn Floo tuần này (+${coopSummary.syncedFriendPoints}đ):`
                    }</span>
                    ${coopSummary.syncedContributors
                      .slice(0, 6)
                      .map(
                        (c) =>
                          `<span class="hs-coop-chip">${escapeHtml(avatarGlyph(c.avatarEmoji || '🦉', c.displayName))} <span class="hs-raw">${escapeHtml(c.displayName)}</span> +${c.points}đ</span>`
                      )
                      .join('')}
                  </div>`
                : `<div class="hs-coop-roster is-empty">Ghé thăm vườn bạn qua Cổng Floo để cộng dồn điểm Kiện Hàng tuần này cùng xóm!</div>`;
            return `
              <h3 class="nb-section-title">Kiện Hàng Tương Trợ Chung (${coopSummary.totalPoints}/500)</h3>
              <div class="quest-bar floo-lv-bar">
                <div class="quest-bar-fill" style="width:${coopPct}%"></div>
              </div>
              <div style="font-size:12px;color:var(--ink-soft);margin:4px 0 6px;">
                Đã góp hôm nay: ${coop.playerContributedToday}/${MAX_DAILY_COOP_CONTRIBUTIONS} lượt · Vườn nhà ${coopSummary.localPoints}đ${coopSummary.syncedFriendPoints > 0 ? ` + Bạn Floo ${coopSummary.syncedFriendPoints}đ` : ''}
              </div>
              ${syncedRosterHtml}
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">${msBtns}</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">${contribBtns}</div>
            `;
          })()}
        </section>

        <section class="nb-panel-card">
          <h3 class="nb-section-title">SOS &amp; Đơn Cú</h3>
          <div class="floo-sos-wrap">
            ${
              mySos
                ? `
                  <div class="nb-alert-banner ${mySos.rescuedAt ? 'ready' : ''}">
                    <span>${
                      mySos.rescuedAt
                        ? `<strong>${escapeHtml(mySos.rescuerEmoji ?? '🦉')} ${escapeHtml(mySos.rescuerName ?? 'Bạn HPVN')}</strong> đã cứu <strong>Màn ${mySos.stage}</strong>`
                        : `Đang gọi cứu <strong>Màn ${mySos.stage}</strong>`
                    }</span>
                    ${
                      mySos.rescuedAt
                        ? `<button id="btnNbClaimMySos" type="button" class="brass-btn gold-cta nb-mini-cta">Nhận</button>`
                        : ''
                    }
                  </div>
                `
                : `<div class="floo-muted-note">Cứu hộ: ${rescuesGivenLeft}/${MAX_DAILY_MINIGAME_RESCUES} · Nhận cứu: ${rescuesReceivedLeft}/${MAX_DAILY_MINIGAME_RESCUES}</div>`
            }
          </div>
          <div>
            <div class="floo-sub-heading">Đơn Cú nhờ bạn (${owlHelpLeft}/${MAX_DAILY_OWL_HELP_REQUESTS})</div>
            <div class="nb-crate-list">${owlReqsHtml}</div>
          </div>
        </section>

        <section class="nb-panel-card">
          <h3 class="nb-section-title">Lời nhắn thăm vườn</h3>
          <div class="nb-preset-notes">
            ${NEIGHBOR_PRESET_NOTES.map((n) => {
              const active = n.id === social.selectedPresetNoteId;
              return `
                <button type="button" data-nb-note="${n.id}" data-active="${active}" aria-pressed="${active}" class="brass-btn nb-note-btn">
                  ${n.emoji} ${escapeHtml(n.shortVi)}
                </button>
              `;
            }).join('')}
          </div>
        </section>
      </div>
    `;
  } else {
    const logItemsHtml =
      social.activityLog.length > 0
        ? social.activityLog
            .map((entry) => {
              const d = new Date(entry.timestamp);
              const hh = String(d.getHours()).padStart(2, '0');
              const mm = String(d.getMinutes()).padStart(2, '0');
              return `
                <div class="nb-log-row">
                  <span class="nb-log-icon" aria-hidden="true">${escapeHtml(entry.icon)}</span>
                  <span class="nb-log-msg">${escapeHtml(entry.textVi)}</span>
                  <span class="nb-log-time">${hh}:${mm}</span>
                </div>
              `;
            })
            .join('')
        : `<div class="nb-panel-card">Chưa có lưu bút.</div>`;

    bodyHtml = `<div class="nb-log-list">${logItemsHtml}</div>`;
  }

  box.innerHTML = `
    ${tabsHtml}
    ${bodyHtml}
  `;
  box.dataset.activeNbTab = hud.activeNeighborTab;
  restoreModalScrollSnapshot(box, scrollSnap, Boolean(prevNbTab && prevNbTab !== hud.activeNeighborTab));

  wireAvatarImgFallbacks(box);

  // Vẽ canvas Bưu Thiếp ngay khi đang ở tab Bưu Thiếp
  const postcardCanvas = box.querySelector('#flooPostcardCanvas') as HTMLCanvasElement | null;
  if (postcardCanvas) {
    const meta = buildPlayerPostcardMeta(hud);
    void postcardSpritesReady().then(() => renderValleyPostcardCanvas(hud.gameCanvas, meta, postcardCanvas)); // HPVN: crests, star first
  }

  box.querySelectorAll<HTMLButtonElement>('[data-nbtab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      hud.activeNeighborTab = btn.dataset.nbtab as 'friends' | 'postcard' | 'chest' | 'log';
      socialUiRenderNeighborDialog(hud);
    });
  });

  box.querySelector('#btnFlooOpenPostcardTab')?.addEventListener('click', () => {
    hud.activeNeighborTab = 'postcard';
    socialUiRenderNeighborDialog(hud);
  });

  box.querySelector('#btnFlooQuickInvite')?.addEventListener('click', () => {
    socialUiShareValleyToFloo(hud);
    socialUiRenderNeighborDialog(hud);
  });

  box.querySelector('#btnPostcardShareFloo')?.addEventListener('click', () => {
    socialUiShareValleyToFloo(hud);
    socialUiRenderNeighborDialog(hud);
  });

  box.querySelectorAll<HTMLButtonElement>('[data-postcard-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const th = btn.dataset.postcardTheme as PostcardFrameThemeId;
      hud.sim.setPostcardFrameTheme(th);
      socialUiRenderNeighborDialog(hud);
    });
  });

  box.querySelector('#btnNbClaimVisitorGift')?.addEventListener('click', () => {
    const res = hud.sim.claimHomeVisitorMysteryGift();
    if (!res.ok) hud.showToast(res.msg, '🎁');
    hud.refreshAll();
    socialUiRenderNeighborDialog(hud);
  });

  if (hud.activeNeighborTab === 'chest') {
    const coopWeekKey = hud.sim.ensureCoopSupplyCrate().weekKey;
    const lastSyncAt = Number(box.dataset.coopSyncedAt ?? 0);
    if (Date.now() - lastSyncAt > 30_000) {
      box.dataset.coopSyncedAt = String(Date.now());
      void onlineServices.authoritativeClient.fetchCoopCrate({ weekKey: coopWeekKey }).then((rpc) => {
        if (rpc.status !== 'ok') return;
        setServerCoopCrateSnapshot({
          weekKey: rpc.weekKey,
          totalPoints: rpc.totalPoints,
          contributors: rpc.contributors,
          syncedAt: Date.now(),
        });
        const dlg = hud.root.querySelector('#neighborDialog') as HTMLDialogElement | null;
        if (dlg?.open && hud.activeNeighborTab === 'chest') {
          socialUiRenderNeighborDialog(hud);
        }
      });
    }
  }

  box.querySelectorAll<HTMLButtonElement>('[data-coop-contrib]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const iid = btn.dataset.coopContrib as FarmItemId;
      const res = hud.sim.contributeToCoopSupplyCrate(iid, 2);
      hud.showToast(res.msg, res.ok ? '📦' : '🧺');
      if (res.ok && res.addedPoints > 0) {
        const weekKey = hud.sim.ensureCoopSupplyCrate().weekKey;
        const reqId = `coop_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
        void onlineServices.authoritativeClient
          .contributeCoopCrate({
            weekKey,
            itemId: iid,
            qty: 2,
            points: res.addedPoints,
            requestId: reqId,
          })
          .then((rpc) => {
            if (rpc.status !== 'ok') return;
            setServerCoopCrateSnapshot({
              weekKey: rpc.weekKey,
              totalPoints: rpc.totalPoints,
              contributors: rpc.contributors,
              syncedAt: Date.now(),
            });
            const dlg = hud.root.querySelector('#neighborDialog') as HTMLDialogElement | null;
            if (dlg?.open && hud.activeNeighborTab === 'chest') {
              socialUiRenderNeighborDialog(hud);
            }
          });
      }
      hud.refreshAll();
      socialUiRenderNeighborDialog(hud);
    });
  });

  box.querySelectorAll<HTMLButtonElement>('[data-coop-milestone]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const step = Number(btn.dataset.coopMilestone) as 1 | 2 | 3;
      const res = hud.sim.claimCoopCrateMilestone(step);
      hud.showToast(res.msg, res.ok ? '🎁' : '📦');
      hud.refreshAll();
      socialUiRenderNeighborDialog(hud);
    });
  });

  const idForm = box.querySelector('#frmFlooIdentityName') as HTMLFormElement | null;
  idForm?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const inp = box.querySelector('#inpFlooDisplayName') as HTMLInputElement | null;
    const val = (inp?.value ?? '').trim().slice(0, 32);
    if (!val) return;
    social.playerDisplayName = val;
    hud.sim.saveToStorage();
    void socialUiRefreshFlooDirectory(hud, true);
    hud.showToast(`🔥 Đã cập nhật biệt danh Cổng Floo: "${val}"!`, '🔥');
    socialUiRenderNeighborDialog(hud);
  });

  box.querySelector('#btnFlooRefreshDir')?.addEventListener('click', () => {
    void socialUiRefreshFlooDirectory(hud, true);
  });

  box.querySelector('#btnFlooQuickJump')?.addEventListener('click', () => {
    const ordered = flooVisitOrder(hud.flooDirectoryRows, Date.now());
    if (ordered.length > 0) {
      socialUiEnterFlooMemberVisitFromHud(hud, ordered[0].uid, ordered);
    }
  });

  box.querySelectorAll<HTMLButtonElement>('[data-floo-portal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const uid = btn.dataset.flooPortal;
      if (!uid) return;
      const ordered = flooVisitOrder(hud.flooDirectoryRows, Date.now());
      socialUiEnterFlooMemberVisitFromHud(hud, uid, ordered);
    });
  });

  box.querySelectorAll<HTMLButtonElement>('[data-honor-tour]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tid = btn.dataset.honorTour;
      if (tid) socialUiEnterHonorTourFromHud(hud, tid);
    });
  });

  const handleOpenChest = () => {
    const res = hud.sim.openFriendshipChest();
    if (!res.ok) {
      hud.showToast(res.msg, '🍀');
    }
    hud.refreshAll();
    socialUiRenderNeighborDialog(hud);
  };
  box.querySelector('#btnNbQuickOpenChest')?.addEventListener('click', handleOpenChest);
  box.querySelector('#btnNbOpenFriendshipChest')?.addEventListener('click', handleOpenChest);
  // the BXH chip sits in the static dialog header, so assign (not add) its handler on every render
  const bxhBtn = hud.root.querySelector('#btnNbOpenFriendsLeaderboard') as HTMLButtonElement | null;
  if (bxhBtn) {
    bxhBtn.onclick = () => {
      hud.sim.audio.playClick();
      hud.openLeaderboardDialog(undefined, 'overall');
    };
  }

  box.querySelectorAll<HTMLButtonElement>('#btnNbClaimMySos').forEach((btn) => {
    btn.addEventListener('click', () => {
      const res = hud.sim.claimPlayerMinigameSosRescue();
      if (!res.ok) {
        hud.showToast(res.msg, '⚠️');
      }
      hud.refreshAll();
      socialUiRenderNeighborDialog(hud);
    });
  });

  box.querySelector('#btnNbClaimAllLanterns')?.addEventListener('click', () => {
    const marks = [...hud.sim.ensureNeighborSocial().homeLanternMarks];
    for (const mk of marks) {
      hud.sim.claimHomeLanternMark(mk.id);
    }
    hud.refreshAll();
    socialUiRenderNeighborDialog(hud);
  });

  box.querySelectorAll<HTMLButtonElement>('[data-nb-visit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nid = btn.dataset.nbVisit;
      if (nid) socialUiEnterVisitFromHud(hud, nid);
    });
  });

  box.querySelector('#btnNbExitCurrentVisit')?.addEventListener('click', () => {
    const dlg = hud.root.querySelector('#neighborDialog') as HTMLDialogElement | null;
    dlg?.close();
    socialUiExitVisitFromHud(hud);
  });

  box.querySelectorAll<HTMLButtonElement>('[data-nb-crate]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const raw = btn.dataset.nbCrate ?? '';
      const [nid, cid] = raw.split('|');
      if (!nid || !cid) return;
      const res = hud.sim.fulfillNeighborOwlCrate(nid, cid);
      if (!res.ok) {
        hud.showToast(res.msg, '🧺');
      }
      hud.refreshAll();
      socialUiRenderNeighborDialog(hud);
    });
  });

  box.querySelectorAll<HTMLButtonElement>('[data-nb-rescue]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nid = btn.dataset.nbRescue;
      if (!nid) return;
      const check = hud.sim.canRescueNeighborMinigame(nid);
      if (!check.ok || !check.neighbor || !check.sos) {
        hud.showToast(check.reason ?? 'Không thể giải cứu màn này lúc này!', '🦉');
        return;
      }
      socialUiOpenMinigameRescue(hud, {
        neighborId: check.neighbor.id,
        neighborName: check.neighbor.name,
        neighborEmoji: check.neighbor.avatarEmoji,
        kind: check.sos.kind,
        stage: check.sos.stage,
      });
    });
  });

  box.querySelectorAll<HTMLButtonElement>('[data-nb-note]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const noteId = btn.dataset.nbNote as NeighborPresetNoteId | undefined;
      if (!noteId) return;
      hud.sim.setNeighborPresetNote(noteId);
      hud.showToast('Đã cập nhật lời chúc treo Đèn Lồng Cú Đưa Thư!', '🏮');
      socialUiRenderNeighborDialog(hud);
    });
  });
}

export function socialUiPanCameraToTutorialTarget(hud: GameHUD): void {
    const worldTarget = hud.sim.getTutorialWorldTarget();
    if (!worldTarget) return;
    if (hud.cam.zoom < 0.85) {
      hud.cam.zoom = 0.98;
    }
    const bottomSheetBusy =
      hud.seedTrayOpen ||
      hud.pastureTrayOpen ||
      hud.buildSheetOpen ||
      Boolean(hud.activeCategory);
    const gridBias = bottomSheetBusy ? -0.35 : hud.tutorialMinimized ? 0 : 0.95;
    centerCameraOnGrid(
      hud.cam,
      worldTarget.gx + worldTarget.bw * 0.5 + gridBias,
      worldTarget.gy + worldTarget.bh * 0.5 + gridBias
    );
    hud.onCameraJump?.();
}

export function socialUiResolveTutorialHudTarget(hud: GameHUD): { el: HTMLElement | null; label: string } {
    const step = hud.sim.getCurrentTutorialStep();
    if (!step) return { el: null, label: '' };

    if (step.id === 'harvest_wheat') {
      const hasPlot = Boolean(hud.sim.getTutorialWorldTarget());
      if (!hasPlot) {
        return {
          el: hud.root.querySelector('#btnOpenSeedSilo') as HTMLElement | null,
          label: '👇 Đặt ruộng',
        };
      }
      return { el: null, label: '' };
    }

    if (step.id === 'sow_and_merge_plot') {
      if (hud.activeSeedCropId) {
        return { el: null, label: '' };
      }
      if (hud.seedTrayOpen) {
        const roseCard =
          (hud.root.querySelector('[data-seed-brush="english_rose"]:not([disabled])') as HTMLElement | null) ??
          (hud.root.querySelector('[data-seed-brush]:not([disabled])') as HTMLElement | null);
        return { el: roseCard, label: '🌸 Chọn Hoa' };
      }
      return {
        el: hud.root.querySelector('#btnOpenSeedSilo') as HTMLElement | null,
        label: '🌱 Kho Hạt',
      };
    }

    if (step.id === 'pasture_harvest_and_stock') {
      const now = Date.now();
      const readyPasture = hud.sim.state.buildings.some(
        (b) =>
          getCatalogItem(b.itemId)?.isAnimalPasturePlot &&
          b.pastureAnimalId &&
          b.pastureReadyAt &&
          now >= b.pastureReadyAt
      );
      if (readyPasture && !hud.sim.state.tutorial?.pastureHarvestedInStep3) {
        return { el: null, label: '' };
      }
      if (hud.activePastureAnimalId) {
        return { el: null, label: '' };
      }
      if (hud.pastureTrayOpen) {
        const sheepOrHen =
          (hud.root.querySelector('[data-pasture-brush="ottery_sheep"]:not([disabled])') as HTMLElement | null) ??
          (hud.root.querySelector('[data-pasture-brush="burrow_hen"]:not([disabled])') as HTMLElement | null);
        return { el: sheepOrHen, label: '🐾 Chọn thú' };
      }
      return {
        el: hud.root.querySelector('#btnOpenPastureTray') as HTMLElement | null,
        label: '🐾 Chăn Thả',
      };
    }

    if (step.id === 'seed_quiz_or_buy') {
      if (hud.seedTrayOpen) {
        return {
          el: hud.root.querySelector('#btnSeedTrayOpenQuiz') as HTMLElement | null,
          label: '🪄 Nhận 0 Sickle',
        };
      }
      return {
        el: hud.root.querySelector('#btnTutorialPrimaryCta') as HTMLElement | null,
        label: '🪄 Thần Chú',
      };
    }

    if (step.id === 'earn_magic_star') {
      return {
        el: hud.root.querySelector('#btnCornerPlayPuzzle') as HTMLElement | null,
        label: '🍓 Chơi!',
      };
    }

    if (step.id === 'build_and_owl_order') {
      if (hud.selectedCatalogItem) {
        return { el: null, label: '' };
      }
      if (hud.buildSheetOpen || hud.activeCategory) {
        const houseOrBakery =
          (hud.root.querySelector('[data-item-id="burrow_house_canon"]') as HTMLElement | null) ??
          (hud.root.querySelector('[data-item-id="molly_apple_bakery"]') as HTMLElement | null);
        if (houseOrBakery) {
          return { el: houseOrBakery, label: '✨ Chọn dựng!' };
        }
      }
      if (hud.sim.getReadyOwlOrdersCount() > 0) {
        return {
          el: hud.root.querySelector('#btnOpenQuests') as HTMLElement | null,
          label: '🦉 Giao Đơn!',
        };
      }
      return {
        el: hud.root.querySelector('#btnToggleBuildDock') as HTMLElement | null,
        label: '🔨 Xây Dựng',
      };
    }

    return { el: null, label: '' };
}

export function socialUiUpdateTutorialHudSpotlight(hud: GameHUD): void {
    const spot = hud.root.querySelector('#tutorialHudSpotlight') as HTMLElement | null;
    const spotLbl = hud.root.querySelector('#tutorialHudSpotlightLabel') as HTMLElement | null;
    hud.root
      .querySelectorAll<HTMLElement>('[data-tutorial-anchor="true"]')
      .forEach((el) => el.removeAttribute('data-tutorial-anchor'));
    if (!spot) return;

    const anyModalOpen = Boolean(document.querySelector('dialog[open]'));
    if (hud.photoModeActive || anyModalOpen || !hud.sim.isTutorialActive()) {
      spot.classList.add('hidden');
      return;
    }

    const { el, label } = socialUiResolveTutorialHudTarget(hud);
    if (!el || el.id === 'btnTutorialPrimaryCta') {
      spot.classList.add('hidden');
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.width < 8 || rect.height < 8) {
      spot.classList.add('hidden');
      return;
    }

    const isInsideTransformedTray = Boolean(
      el.closest('#seedBrushTray, #pastureBrushTray, #visitorDockBar')
    );
    if (!isInsideTransformedTray) {
      el.setAttribute('data-tutorial-anchor', 'true');
    }
    spot.classList.toggle('use-css-anchor', !isInsideTransformedTray);
    const pad = 6;
    spot.style.setProperty('--spot-left', `${Math.round(rect.left - pad)}px`);
    spot.style.setProperty('--spot-top', `${Math.round(rect.top - pad)}px`);
    spot.style.setProperty('--spot-w', `${Math.round(rect.width + pad * 2)}px`);
    spot.style.setProperty('--spot-h', `${Math.round(rect.height + pad * 2)}px`);
    spot.classList.toggle('pill-below', rect.top < 110);
    if (spotLbl) {
      spotLbl.textContent = label || '👇 Bấm';
    }
    spot.classList.remove('hidden');
}

export function hasNativePopoverSupport(): boolean {
  return (
    typeof HTMLElement !== 'undefined' &&
    Object.prototype.hasOwnProperty.call(HTMLElement.prototype, 'popover') &&
    typeof (HTMLElement.prototype as HTMLElement & { showPopover?: unknown }).showPopover ===
      'function'
  );
}

export function socialUiHideTutorialPopover(_hud: GameHUD, card: HTMLElement): void {
  if (hasNativePopoverSupport()) {
    try {
      if (card.matches(':popover-open')) {
        (card as HTMLElement & { hidePopover: () => void }).hidePopover();
      }
    } catch {
      // Ignore if not currently open
    }
  }
  card.classList.remove('is-legacy-open');
}

export function socialUiShowTutorialPopover(_hud: GameHUD, card: HTMLElement): void {
  if (hasNativePopoverSupport()) {
    try {
      if (!card.matches(':popover-open')) {
        (card as HTMLElement & { showPopover: () => void }).showPopover();
      }
      return;
    } catch {
      // Fall through to legacy fixed class fallback
    }
  }
  card.classList.add('is-legacy-open');
}

export function socialUiRenderTutorialCoach(hud: GameHUD): void {
    const card = hud.root.querySelector('#tutorialCoachCard') as HTMLElement | null;
    if (!card) return;

    const anyModalOpen = Boolean(document.querySelector('dialog[open]'));
    const anyTopPopoverOpen = hud.manageMenuOpen || hud.weatherPopoverOpen;
    const step = hud.sim.getCurrentTutorialStep();
    if (hud.photoModeActive || anyModalOpen || anyTopPopoverOpen || !step) {
      socialUiHideTutorialPopover(hud, card);
      socialUiUpdateTutorialHudSpotlight(hud);
      return;
    }

    if (hud.sim.state.tutorial && typeof hud.sim.state.tutorial.minimized === 'boolean') {
      hud.tutorialMinimized = hud.sim.state.tutorial.minimized;
    }

    const bottomSheetBusy =
      hud.seedTrayOpen ||
      hud.pastureTrayOpen ||
      hud.buildSheetOpen ||
      Boolean(hud.activeCategory) ||
      Boolean(hud.selectedCatalogItem);
    card.classList.toggle('docked-top', bottomSheetBusy);
    card.classList.toggle('is-minimized', hud.tutorialMinimized);

    const deliverableOwlCount = hud.sim.getReadyOwlOrdersCount();
    const renderSig = `${step.index}:${step.id}:${hud.tutorialMinimized ? 1 : 0}:${bottomSheetBusy ? 1 : 0}:${deliverableOwlCount}`;

    if (hud.lastRenderedTutorialSig !== renderSig) {
      hud.lastRenderedTutorialSig = renderSig;
      const dotsHtml = TUTORIAL_STEPS.map((s) => {
        const stateCls =
          s.index < step.index ? 'done' : s.index === step.index ? 'current' : 'upcoming';
        return `<span class="tutorial-step-dot ${stateCls}" aria-hidden="true"></span>`;
      }).join('');

      if (hud.tutorialMinimized) {
        card.innerHTML = `
          <div class="tutorial-mini-bar">
            <img src="/game/trang-trai-hang-soc/sprites/${step.pose}.webp" alt="" class="tutorial-mini-avatar" />
            <div class="tutorial-mini-info">
              <h2 id="tutorialCoachTitle" class="tutorial-mini-title">${escapeHtml(step.title)}</h2>
            </div>
            <button id="btnTutorialExpand" type="button" data-tutorial-focus class="brass-btn gold-cta">Mở</button>
            <button
              id="btnTutorialSkipMini"
              type="button"
              popovertarget="tutorialCoachCard"
              popovertargetaction="hide"
              class="brass-btn tutorial-skip-btn"
              aria-label="Bỏ qua hướng dẫn"
            >✕</button>
          </div>
        `;
      } else {
        const extraActionBtn =
          step.id === 'earn_magic_star'
            ? `<button id="btnTutorialSecondaryCta" type="button" class="brass-btn">5 Môn</button>`
            : step.id === 'build_and_owl_order'
              ? `<button id="btnTutorialSecondaryCta" type="button" class="brass-btn">${
                  deliverableOwlCount > 0 ? 'Xây' : 'Đơn Cú'
                }</button>`
              : '';

        const primaryLabel =
          step.id === 'build_and_owl_order'
            ? deliverableOwlCount > 0
              ? 'Giao đơn'
              : 'Xây dựng'
            : step.ctaLabel;

        card.innerHTML = `
          <div class="tutorial-portrait-col">
            <img src="/game/trang-trai-hang-soc/sprites/${step.pose}.webp" alt="" class="tutorial-molly-img" />
            <div
              class="tutorial-step-dots"
              role="progressbar"
              aria-valuemin="1"
              aria-valuemax="${TUTORIAL_STEPS.length}"
              aria-valuenow="${step.index + 1}"
              aria-label="Tiến độ hướng dẫn Hang Sóc"
            >
              ${dotsHtml}
            </div>
          </div>
          <div class="tutorial-body-col">
            <div class="tutorial-top-row">
              <div class="tutorial-speaker-pill">${escapeHtml(step.speakerName)}</div>
              <div class="tutorial-top-controls">
                <button
                  id="btnTutorialMinimize"
                  type="button"
                  class="tutorial-ghost-btn"
                  aria-label="Thu gọn bảng hướng dẫn"
                >▾</button>
                <button
                  id="btnTutorialSkip"
                  type="button"
                  popovertarget="tutorialCoachCard"
                  popovertargetaction="hide"
                  class="tutorial-ghost-btn tutorial-skip-btn"
                  aria-label="Bỏ qua hướng dẫn"
                >✕</button>
              </div>
            </div>
            <h2 id="tutorialCoachTitle" class="tutorial-coach-title">${escapeHtml(step.title)}</h2>
            <div class="tutorial-hint-strip">${escapeHtml(step.hintVi)}</div>
            <div class="tutorial-footer-row">
              <span class="tutorial-reward-pill">Thưởng: ${escapeHtml(step.rewardLabel)}</span>
              <div class="tutorial-cta-group">
                ${extraActionBtn}
                <button
                  id="btnTutorialPrimaryCta"
                  type="button"
                  data-tutorial-focus
                  class="brass-btn gold-cta tutorial-primary-cta"
                >${escapeHtml(primaryLabel)}</button>
              </div>
            </div>
          </div>
        `;
      }

      card.querySelector('#btnTutorialExpand')?.addEventListener('click', () => {
        hud.tutorialMinimized = false;
        hud.sim.ensureTutorialState().minimized = false;
        hud.sim.saveToStorage();
        socialUiRenderTutorialCoach(hud);
      });
      card.querySelector('#btnTutorialMinimize')?.addEventListener('click', () => {
        hud.tutorialMinimized = true;
        hud.sim.ensureTutorialState().minimized = true;
        hud.sim.saveToStorage();
        socialUiRenderTutorialCoach(hud);
      });
      card.querySelector('#btnTutorialSkip')?.addEventListener('click', () => {
        hud.sim.skipTutorial();
      });
      card.querySelector('#btnTutorialSkipMini')?.addEventListener('click', () => {
        hud.sim.skipTutorial();
      });
      card.querySelector('#btnTutorialPrimaryCta')?.addEventListener('click', () => {
        socialUiHandleTutorialPrimaryAction(hud, step.id);
      });
      card.querySelector('#btnTutorialSecondaryCta')?.addEventListener('click', () => {
        if (step.id === 'earn_magic_star') {
          hud.openPuzzleArcadeDialog();
        } else if (step.id === 'build_and_owl_order') {
          if (deliverableOwlCount > 0) {
            hud.closeSeedTray();
            hud.closePastureTray();
            hud.buildSheetOpen = true;
            hud.activeCategory = 'shop';
            hud.refreshAll();
          } else {
            hud.activeQuestTab = 'orders';
            hud.renderQuestDialog();
            (hud.root.querySelector('#questDialog') as HTMLDialogElement).showModal();
          }
        }
      });
    }

    socialUiShowTutorialPopover(hud, card);

    const stepFocusKey = `${step.index}:${step.id}`;
    if (hud.lastFocusedTutorialStepKey !== stepFocusKey) {
      hud.lastFocusedTutorialStepKey = stepFocusKey;
      requestAnimationFrame(() => {
        card
          .querySelector<HTMLElement>('[data-tutorial-focus]')
          ?.focus({ preventScroll: true });
      });
    }

    socialUiUpdateTutorialHudSpotlight(hud);
}

export function socialUiHandleTutorialPrimaryAction(hud: GameHUD, stepId: string): void {
    if (stepId === 'harvest_wheat') {
      const target = hud.sim.getTutorialWorldTarget();
      if (target) {
        hud.tutorialMinimized = true;
        hud.sim.ensureTutorialState().minimized = true;
        hud.sim.saveToStorage();
        hud.cam.zoom = Math.max(hud.cam.zoom, 1.1);
        socialUiPanCameraToTutorialTarget(hud);
        hud.sim.onBuildingTactile?.(target.uid);
        socialUiRenderTutorialCoach(hud);
        hud.showToast('Chạm vào ô Lúa Mì chín vàng để gặt!', '🌾');
      } else {
        const plotItem = getCatalogItem('farmland_plot');
        if (plotItem) {
          hud.selectedCatalogItem = plotItem;
          hud.refreshAll();
        }
      }
      return;
    }

    if (stepId === 'sow_and_merge_plot') {
      socialUiPanCameraToTutorialTarget(hud);
      hud.seedFilterMode = 'flowers';
      hud.openSeedTray('english_rose');
      return;
    }

    if (stepId === 'pasture_harvest_and_stock') {
      const now = Date.now();
      const hasReadyPasture = hud.sim.state.buildings.some(
        (b) =>
          getCatalogItem(b.itemId)?.isAnimalPasturePlot &&
          b.pastureAnimalId &&
          b.pastureReadyAt &&
          now >= b.pastureReadyAt
      );
      if (hasReadyPasture && !hud.sim.state.tutorial?.pastureHarvestedInStep3) {
        const target = hud.sim.getTutorialWorldTarget();
        hud.tutorialMinimized = true;
        hud.sim.ensureTutorialState().minimized = true;
        hud.sim.saveToStorage();
        hud.cam.zoom = Math.max(hud.cam.zoom, 1.1);
        socialUiPanCameraToTutorialTarget(hud);
        if (target) hud.sim.onBuildingTactile?.(target.uid);
        socialUiRenderTutorialCoach(hud);
        hud.showToast('Chạm vào ô Đồng Cỏ có trứng để thu hoạch!', '🥚');
      } else {
        socialUiPanCameraToTutorialTarget(hud);
        hud.openPastureTray('ottery_sheep');
      }
      return;
    }

    if (stepId === 'seed_quiz_or_buy') {
      hud.openSeedQuizDialog('meadow_daisy', null);
      return;
    }

    if (stepId === 'earn_magic_star') {
      hud.openMatch3Dialog();
      return;
    }

    if (stepId === 'build_and_owl_order') {
      if (hud.sim.getReadyOwlOrdersCount() > 0) {
        hud.activeQuestTab = 'orders';
        hud.renderQuestDialog();
        (hud.root.querySelector('#questDialog') as HTMLDialogElement).showModal();
      } else {
        hud.closeSeedTray();
        hud.closePastureTray();
        hud.buildSheetOpen = true;
        hud.activeCategory = 'shop';
        hud.refreshAll();
      }
    }
}
