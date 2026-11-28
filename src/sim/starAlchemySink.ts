import { getVietnamCalendarKey } from './neighborSocial';
import {
  GameState,
  StarAlchemyDailyState,
  StarAlchemyRecipeId,
} from '../types/game';
import type { ParkSimulation } from './simulation';

export const STAR_ALCHEMY_UNLOCK_LEVEL = 50;
export const STAR_ALCHEMY_UNLOCK_ZONES = 10;
export const STAR_ALCHEMY_UNLOCK_STAGE = 777;
export const STAR_ALCHEMY_MAX_DEW_PHIALS = 99;
export const STAR_ALCHEMY_MAX_PHOENIX_TALISMANS = 12;

export interface StarAlchemyRecipeDef {
  id: StarAlchemyRecipeId;
  nameVi: string;
  rewardLabelVi: string;
  spriteKey: string;
  starCost: number;
  grantQty: number;
  dailyLimit: number;
  resourceCap?: number;
}

export const STAR_ALCHEMY_RECIPES: readonly StarAlchemyRecipeDef[] = [
  {
    id: 'star_to_compost',
    nameVi: 'Phân Ủ Thảo Dược',
    rewardLabelVi: '+2 Phân Ủ',
    spriteKey: 'res_herb',
    starCost: 6,
    grantQty: 2,
    dailyLimit: 10,
  },
  {
    id: 'star_to_dew',
    nameVi: 'Bình Sương Mai',
    rewardLabelVi: '+1 Sương Mai',
    spriteKey: 'ui_icon_herb_elixir',
    starCost: 8,
    grantQty: 1,
    dailyLimit: 8,
    resourceCap: STAR_ALCHEMY_MAX_DEW_PHIALS,
  },
  {
    id: 'star_to_sand',
    nameVi: 'Cát Xoay Thời Gian',
    rewardLabelVi: '+1 Cát Xoay',
    spriteKey: 'res_time_sand',
    starCost: 15,
    grantQty: 1,
    dailyLimit: 4,
  },
  {
    id: 'star_to_phoenix',
    nameVi: 'Bùa Phượng Hoàng',
    rewardLabelVi: '+1 Bùa Phượng Hoàng',
    spriteKey: 'beast_phoenix',
    starCost: 25,
    grantQty: 1,
    dailyLimit: 2,
    resourceCap: STAR_ALCHEMY_MAX_PHOENIX_TALISMANS,
  },
] as const;

const RECIPE_BY_ID: Readonly<Record<StarAlchemyRecipeId, StarAlchemyRecipeDef>> = {
  star_to_compost: STAR_ALCHEMY_RECIPES[0],
  star_to_dew: STAR_ALCHEMY_RECIPES[1],
  star_to_sand: STAR_ALCHEMY_RECIPES[2],
  star_to_phoenix: STAR_ALCHEMY_RECIPES[3],
};

const VALID_RECIPE_IDS: readonly StarAlchemyRecipeId[] = [
  'star_to_compost',
  'star_to_dew',
  'star_to_sand',
  'star_to_phoenix',
];

export interface StarAlchemyRecipeStatus {
  def: StarAlchemyRecipeDef;
  usedToday: number;
  remainingToday: number;
  atDailyCap: boolean;
  atResourceCap: boolean;
  hasEnoughStars: boolean;
  canTransmute: boolean;
  currentResourceQty: number;
  resourceCap?: number;
}

export interface StarAlchemySummary {
  unlocked: boolean;
  unlockReasonVi: string;
  progress: {
    level: number;
    zonesUnlocked: number;
    maxClearedStage: number;
  };
  starsAvailable: number;
  dayKey: string;
  totalStarsSpent: number;
  recipes: StarAlchemyRecipeStatus[];
}

export interface StarAlchemyTransmuteResult {
  ok: boolean;
  msg: string;
  recipeId?: StarAlchemyRecipeId;
  starsSpent?: number;
  grantedQty?: number;
  remainingToday?: number;
}

export function getHighestClearedDisciplineStage(state: GameState): number {
  const m3 = state.match3;
  const pa = state.puzzleArcade;
  const m3Cleared = Math.max(
    0,
    Math.floor(m3?.maxClearedLevel ?? Math.max(0, (m3?.currentLevel ?? 1) - 1))
  );
  const caroCleared = Math.max(
    0,
    Math.floor(pa?.caroCleared ?? Math.max(0, (pa?.caroStage ?? 1) - 1))
  );
  const sudokuCleared = Math.max(
    0,
    Math.floor(pa?.sudokuCleared ?? Math.max(0, (pa?.sudokuStage ?? 1) - 1))
  );
  const chessCleared = Math.max(
    0,
    Math.floor(pa?.chessCleared ?? Math.max(0, (pa?.chessStage ?? 1) - 1))
  );
  const blocksCleared = Math.max(
    0,
    Math.floor(pa?.blockCleared ?? Math.max(0, (pa?.blockStage ?? 1) - 1))
  );
  const jigsawCleared = Math.max(
    0,
    Math.floor(pa?.jigsawCleared ?? Math.max(0, (pa?.jigsawStage ?? 1) - 1))
  );
  return Math.max(
    m3Cleared,
    caroCleared,
    sudokuCleared,
    chessCleared,
    blocksCleared,
    jigsawCleared
  );
}

export function isStarAlchemyUnlocked(state: GameState): boolean {
  const zonesCount = Array.isArray(state.unlockedZones) ? state.unlockedZones.length : 0;
  const level = Math.max(1, Math.floor(state.level ?? 1));
  const maxClearedStage = getHighestClearedDisciplineStage(state);
  return (
    zonesCount >= STAR_ALCHEMY_UNLOCK_ZONES ||
    level >= STAR_ALCHEMY_UNLOCK_LEVEL ||
    maxClearedStage >= STAR_ALCHEMY_UNLOCK_STAGE
  );
}

export function sanitizeStarAlchemyDailyState(
  raw: unknown
): StarAlchemyDailyState | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const obj = raw as {
    dayKey?: unknown;
    counts?: Record<string, unknown>;
    totalStarsSpent?: unknown;
  };
  if (typeof obj.dayKey !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(obj.dayKey)) {
    return undefined;
  }
  const counts: Partial<Record<StarAlchemyRecipeId, number>> = {};
  if (obj.counts && typeof obj.counts === 'object') {
    for (const rid of VALID_RECIPE_IDS) {
      const n = Number(obj.counts[rid]);
      if (Number.isFinite(n) && n > 0) {
        const cap = RECIPE_BY_ID[rid].dailyLimit;
        counts[rid] = Math.min(cap, Math.max(0, Math.floor(n)));
      }
    }
  }
  const rawSpent = Number(obj.totalStarsSpent);
  const totalStarsSpent =
    Number.isFinite(rawSpent) && rawSpent > 0
      ? Math.min(999_999_999, Math.floor(rawSpent))
      : 0;
  return {
    dayKey: obj.dayKey,
    counts,
    ...(totalStarsSpent > 0 ? { totalStarsSpent } : {}),
  };
}

export function ensureStarAlchemyDailyState(
  state: GameState,
  nowMs = Date.now()
): StarAlchemyDailyState {
  const todayKey = getVietnamCalendarKey(nowMs);
  const cur = state.starAlchemyDaily;
  if (cur && cur.dayKey === todayKey && cur.counts && typeof cur.counts === 'object') {
    return cur;
  }
  const carriedSpent = Math.max(0, Math.floor(cur?.totalStarsSpent ?? 0));
  const fresh: StarAlchemyDailyState = {
    dayKey: todayKey,
    counts: {},
    ...(carriedSpent > 0 ? { totalStarsSpent: carriedSpent } : {}),
  };
  state.starAlchemyDaily = fresh;
  return fresh;
}

function getRecipeCurrentResourceQty(
  state: GameState,
  recipeId: StarAlchemyRecipeId
): number {
  switch (recipeId) {
    case 'star_to_compost':
      return Math.max(0, Math.floor(state.herbalCompost ?? 0));
    case 'star_to_dew':
      return Math.max(0, Math.floor(state.morningDewPhials ?? 0));
    case 'star_to_sand':
      return Math.max(0, Math.floor(state.timeSand ?? 0));
    case 'star_to_phoenix':
      return Math.max(0, Math.floor(state.phoenixTalismans ?? 0));
  }
}

export function getStarAlchemySummary(
  sim: ParkSimulation,
  nowMs = Date.now()
): StarAlchemySummary {
  const st = sim.state;
  const dayKey = getVietnamCalendarKey(nowMs);
  const daily = st.starAlchemyDaily?.dayKey === dayKey ? st.starAlchemyDaily : undefined;
  const unlocked = isStarAlchemyUnlocked(st);
  const level = Math.max(1, Math.floor(st.level ?? 1));
  const zonesUnlocked = Array.isArray(st.unlockedZones) ? st.unlockedZones.length : 0;
  const maxClearedStage = getHighestClearedDisciplineStage(st);
  const starsAvailable = Math.max(0, Math.floor(st.match3?.stars ?? 0));
  const sandbox = Boolean(st.sandboxMode);

  let unlockReasonVi =
    'Mở khi đạt Cấp 50, mở đủ 10 vùng đất, hoặc vượt Màn 777 ở 1 môn bất kỳ';
  if (unlocked) {
    if (zonesUnlocked >= STAR_ALCHEMY_UNLOCK_ZONES) {
      unlockReasonVi = 'Đã mở khóa (đủ 10 vùng đất)';
    } else if (level >= STAR_ALCHEMY_UNLOCK_LEVEL) {
      unlockReasonVi = `Đã mở khóa (Cấp ${level})`;
    } else {
      unlockReasonVi = `Đã mở khóa (Màn ${maxClearedStage})`;
    }
  }

  const recipes: StarAlchemyRecipeStatus[] = STAR_ALCHEMY_RECIPES.map((def) => {
    const usedToday = Math.max(0, Math.floor(daily?.counts?.[def.id] ?? 0));
    const remainingToday = Math.max(0, def.dailyLimit - usedToday);
    const atDailyCap = remainingToday <= 0;
    const currentResourceQty = getRecipeCurrentResourceQty(st, def.id);
    const atResourceCap =
      def.resourceCap !== undefined && currentResourceQty >= def.resourceCap;
    const hasEnoughStars = sandbox || starsAvailable >= def.starCost;
    const canTransmute =
      unlocked &&
      !sim.isVisitingNeighbor &&
      !atDailyCap &&
      !atResourceCap &&
      hasEnoughStars;
    return {
      def,
      usedToday,
      remainingToday,
      atDailyCap,
      atResourceCap,
      hasEnoughStars,
      canTransmute,
      currentResourceQty,
      resourceCap: def.resourceCap,
    };
  });

  return {
    unlocked,
    unlockReasonVi,
    progress: {
      level,
      zonesUnlocked,
      maxClearedStage,
    },
    starsAvailable,
    dayKey,
    totalStarsSpent: Math.max(0, Math.floor(st.starAlchemyDaily?.totalStarsSpent ?? 0)),
    recipes,
  };
}

export function transmuteMagicStars(
  sim: ParkSimulation,
  recipeId: StarAlchemyRecipeId,
  nowMs = Date.now()
): StarAlchemyTransmuteResult {
  if (sim.isVisitingNeighbor) {
    return {
      ok: false,
      msg: 'Hãy quay về Trang Trại Hang Sóc để dùng Đài Tinh Luyện Sao!',
    };
  }
  const def = RECIPE_BY_ID[recipeId];
  if (!def) {
    return { ok: false, msg: 'Công thức tinh luyện không hợp lệ.' };
  }
  const st = sim.state;
  if (!isStarAlchemyUnlocked(st)) {
    return {
      ok: false,
      msg: 'Đài Tinh Luyện Sao mở khi đạt Cấp 50, mở đủ 10 vùng đất, hoặc vượt Màn 777 ở 1 môn bất kỳ!',
    };
  }

  const daily = ensureStarAlchemyDailyState(st, nowMs);
  const usedToday = Math.max(0, Math.floor(daily.counts[recipeId] ?? 0));
  if (usedToday >= def.dailyLimit) {
    return {
      ok: false,
      msg: `Đã hết lượt tinh luyện ${def.nameVi} hôm nay (${usedToday}/${def.dailyLimit}) — mở lại lúc 00:00!`,
    };
  }

  const currentQty = getRecipeCurrentResourceQty(st, recipeId);
  if (def.resourceCap !== undefined && currentQty >= def.resourceCap) {
    return {
      ok: false,
      msg: `${def.nameVi} đã đạt giới hạn tối đa (${def.resourceCap})!`,
    };
  }

  const sandbox = Boolean(st.sandboxMode);
  const currentStars = Math.max(0, Math.floor(st.match3?.stars ?? 0));
  if (!sandbox && currentStars < def.starCost) {
    return {
      ok: false,
      msg: `Cần ${def.starCost} Sao Phép Thuật để tinh luyện ${def.nameVi} (hiện có ${currentStars}).`,
    };
  }

  if (!sandbox && st.match3) {
    st.match3.stars = Math.max(0, currentStars - def.starCost);
  }

  let grantedQty = def.grantQty;
  switch (recipeId) {
    case 'star_to_compost':
      st.herbalCompost = Math.max(0, Math.floor(st.herbalCompost ?? 0)) + def.grantQty;
      break;
    case 'star_to_dew': {
      const next = Math.min(STAR_ALCHEMY_MAX_DEW_PHIALS, currentQty + def.grantQty);
      grantedQty = Math.max(0, next - currentQty);
      st.morningDewPhials = next;
      break;
    }
    case 'star_to_sand':
      st.timeSand = Math.max(0, Math.floor(st.timeSand ?? 0)) + def.grantQty;
      break;
    case 'star_to_phoenix': {
      const next = Math.min(STAR_ALCHEMY_MAX_PHOENIX_TALISMANS, currentQty + def.grantQty);
      grantedQty = Math.max(0, next - currentQty);
      st.phoenixTalismans = next;
      break;
    }
  }

  const nextUsed = usedToday + 1;
  daily.counts[recipeId] = nextUsed;
  daily.totalStarsSpent = Math.max(0, Math.floor(daily.totalStarsSpent ?? 0)) + (sandbox ? 0 : def.starCost);

  sim.audio.playSpell();
  sim.saveToStorage();
  sim.onUiChange?.();

  return {
    ok: true,
    msg: `Đã tinh luyện ${def.starCost} Sao → +${grantedQty} ${def.nameVi} (${def.dailyLimit - nextUsed}/${def.dailyLimit} lượt hôm nay)!`,
    recipeId,
    starsSpent: sandbox ? 0 : def.starCost,
    grantedQty,
    remainingToday: Math.max(0, def.dailyLimit - nextUsed),
  };
}
