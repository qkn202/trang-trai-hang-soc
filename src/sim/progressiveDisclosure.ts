import type { GameState } from '../types/game';

export type ProgressiveFeatureId =
  | 'core_farm'
  | 'house_cup_trials'
  | 'events_and_social'
  | 'derby_and_bonus'
  | 'layout_and_photo';

export interface ProgressiveMilestoneDef {
  id: ProgressiveFeatureId;
  unlockLevel: number;
  titleVi: string;
  shortHintVi: string;
  iconKey: string;
}

export interface ProgressiveHudSummary {
  level: number;
  allUnlocked: boolean;
  quietOnboardingMode: boolean;
  unlocked: Record<ProgressiveFeatureId, boolean>;
  coreFarm: boolean;
  houseCupTrials: boolean;
  eventsAndSocial: boolean;
  derbyAndBonus: boolean;
  layoutAndPhoto: boolean;
  nextUnlock: ProgressiveMilestoneDef | null;
}

export const PROGRESSIVE_FULL_UNLOCK_LEVEL = 5;

export const PROGRESSIVE_MILESTONES: readonly ProgressiveMilestoneDef[] = [
  {
    id: 'core_farm',
    unlockLevel: 1,
    titleVi: 'Nông Trại Hang Sóc',
    shortHintVi: 'Ruộng, Chăn thả, Kho Đỏ, Đơn Cú & Xây dựng',
    iconKey: 'ui_icon_seed_sack',
  },
  {
    id: 'house_cup_trials',
    unlockLevel: 1,
    titleVi: 'Cúp 4 Nhà & Khảo Thí',
    shortHintVi: 'Cúp 4 Nhà, các môn Khảo Thí & Học Viện Thần Chú',
    iconKey: 'm3_icon_star',
  },
  {
    id: 'events_and_social',
    unlockLevel: 3,
    titleVi: 'Lễ Hội, Hàng Xóm & Vali',
    shortHintVi: 'Lễ Hội & Hội Chợ, Sổ Hàng Xóm và Vali Sinh Vật',
    iconKey: 'prop_ribbon_unveil',
  },
  {
    id: 'derby_and_bonus',
    unlockLevel: 4,
    titleVi: 'Derby Tuần, Khảm Ngọc, Vườn Thủ & Bắn Bóng',
    shortHintVi: 'Derby Nông Trại Tuần cùng 3 môn Cúp Nhà Khảm Ngọc, Vườn Thủ & Bắn Bóng',
    iconKey: 'm3_farm_pinwheel',
  },
  {
    id: 'layout_and_photo',
    unlockLevel: 5,
    titleVi: 'Quy Hoạch & Chụp Ảnh',
    shortHintVi: 'Chế độ Quy hoạch toàn cảnh & Chụp ảnh Mạng Floo',
    iconKey: 'ui_icon_decor',
  },
] as const;

const MILESTONE_BY_ID: Readonly<Record<ProgressiveFeatureId, ProgressiveMilestoneDef>> = {
  core_farm: PROGRESSIVE_MILESTONES[0],
  house_cup_trials: PROGRESSIVE_MILESTONES[1],
  events_and_social: PROGRESSIVE_MILESTONES[2],
  derby_and_bonus: PROGRESSIVE_MILESTONES[3],
  layout_and_photo: PROGRESSIVE_MILESTONES[4],
};

function normalizeLevel(rawLevel: number | undefined): number {
  if (!Number.isFinite(rawLevel)) return 1;
  return Math.max(1, Math.floor(rawLevel!));
}

export function getProgressiveMilestone(
  featureId: ProgressiveFeatureId
): ProgressiveMilestoneDef {
  return MILESTONE_BY_ID[featureId];
}

export function isProgressiveFeatureUnlocked(
  state: Pick<GameState, 'level' | 'sandboxMode'>,
  featureId: ProgressiveFeatureId,
  isHeadmasterPreview = false
): boolean {
  if (state.sandboxMode || isHeadmasterPreview) {
    return true;
  }
  const lv = normalizeLevel(state.level);
  if (lv >= PROGRESSIVE_FULL_UNLOCK_LEVEL) {
    return true;
  }
  const milestone = MILESTONE_BY_ID[featureId];
  return lv >= milestone.unlockLevel;
}

export function getNewlyUnlockedFeatures(
  prevLevel: number,
  nextLevel: number
): ProgressiveMilestoneDef[] {
  const prev = normalizeLevel(prevLevel);
  const next = normalizeLevel(nextLevel);
  if (next <= prev) return [];
  return PROGRESSIVE_MILESTONES.filter(
    (m) => m.unlockLevel > prev && m.unlockLevel <= next
  );
}

export function getNextProgressiveUnlock(
  state: Pick<GameState, 'level' | 'sandboxMode'>,
  isHeadmasterPreview = false
): ProgressiveMilestoneDef | null {
  if (state.sandboxMode || isHeadmasterPreview) {
    return null;
  }
  const lv = normalizeLevel(state.level);
  for (const milestone of PROGRESSIVE_MILESTONES) {
    if (milestone.unlockLevel > lv) {
      return milestone;
    }
  }
  return null;
}

export function getProgressiveHudSummary(
  state: Pick<GameState, 'level' | 'sandboxMode'>,
  isHeadmasterPreview = false
): ProgressiveHudSummary {
  const level = normalizeLevel(state.level);
  const coreFarm = isProgressiveFeatureUnlocked(state, 'core_farm', isHeadmasterPreview);
  const houseCupTrials = isProgressiveFeatureUnlocked(
    state,
    'house_cup_trials',
    isHeadmasterPreview
  );
  const eventsAndSocial = isProgressiveFeatureUnlocked(
    state,
    'events_and_social',
    isHeadmasterPreview
  );
  const derbyAndBonus = isProgressiveFeatureUnlocked(
    state,
    'derby_and_bonus',
    isHeadmasterPreview
  );
  const layoutAndPhoto = isProgressiveFeatureUnlocked(
    state,
    'layout_and_photo',
    isHeadmasterPreview
  );
  const allUnlocked = Boolean(
    state.sandboxMode || isHeadmasterPreview || level >= PROGRESSIVE_FULL_UNLOCK_LEVEL
  );
  const quietOnboardingMode = !state.sandboxMode && !isHeadmasterPreview && level < 3;

  return {
    level,
    allUnlocked,
    quietOnboardingMode,
    unlocked: {
      core_farm: coreFarm,
      house_cup_trials: houseCupTrials,
      events_and_social: eventsAndSocial,
      derby_and_bonus: derbyAndBonus,
      layout_and_photo: layoutAndPhoto,
    },
    coreFarm,
    houseCupTrials,
    eventsAndSocial,
    derbyAndBonus,
    layoutAndPhoto,
    nextUnlock: getNextProgressiveUnlock(state, isHeadmasterPreview),
  };
}

export function formatProgressiveUnlockToastVi(
  newlyUnlocked: readonly ProgressiveMilestoneDef[],
  newLevel: number
): string | null {
  if (newlyUnlocked.length === 0) return null;
  const lv = normalizeLevel(newLevel);
  if (newlyUnlocked.length === 1) {
    return `✨ Cấp ${lv}: Đã mở khóa ${newlyUnlocked[0].shortHintVi}!`;
  }
  const joined = newlyUnlocked.map((m) => m.titleVi).join(', ');
  return `✨ Cấp ${lv}: Đã mở khóa ${joined}!`;
}
