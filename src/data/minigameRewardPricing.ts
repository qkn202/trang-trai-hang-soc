import type { BonusArcadeGameId, MinigameTrialKind } from '../types/game';
import { clampStage } from './stageCurve';

/**
 * Unified, Fair Minigame Sickle Reward System — Single Source of Truth.
 *
 * Applies identically across ALL 8 scored minigames:
 * - Đại Sảnh Khảo Thí (`sudoku`/Số Học, `blocks`/Sinh Vật)
 * - 6 Bonus Arcade (`block_blast`/Khảm Ngọc, `pvz`/Vườn Thủ, `screw_jam`/Gỡ Ấn, `spot_diff`/Tìm Điểm, `magic_coloring`/Kính Màu, `hogwarts_conquest`/Chiếm Thành)
 *
 * Fairness invariants:
 * 1. Equal baseline at every stage: 100 S (Stage 1) -> 330 S (Stage 50) -> 565 S (Stage 100)
 *    -> 800 S (Stage 150), a straight line rounded to nearest 5 S. Kept below what the fields earn
 *    even for someone clearing 40 stages a day: the farm is the main income, exams are the side dish.
 * 2. Bounded transparent modifiers on First Clear only:
 *    - Difficulty/Milestone: normal ×1.00, hard ×1.15, boss ×1.35, finale ×1.60
 *    - Exam Win Streak: +10% per streak step, capped at ×1.30 (3+ streak)
 *    - Featured Discipline (Đề Cử Cụ Dumbledore): +25%
 *    - Skill / Performance bonus (remaining moves, high combo, zero mistakes): +0%..+20%
 * 3. Anti-farming Replay policy (identical across all games):
 *    - Replaying an already-cleared stage pays 35% of unified base (min 35 S, max 280 S),
 *      rounded to nearest 5 S, with NO boss/streak/featured amplification.
 *    - The day's trial stages (dailyTrials.ts) pay the full base once, also without amplification.
 */

export type UnifiedRewardMinigameId = MinigameTrialKind | BonusArcadeGameId;

export type MinigameStageRewardTier = 'normal' | 'hard' | 'boss' | 'finale';

export const UNIFIED_MINIGAME_BASE_SICKLE_STAGE_1 = 100;
export const UNIFIED_MINIGAME_REPLAY_RATIO = 0.35;
export const UNIFIED_MINIGAME_REPLAY_MIN_SICKLE = 35;
export const UNIFIED_MINIGAME_REPLAY_MAX_SICKLE = 280;
export const UNIFIED_MINIGAME_MAX_PERFORMANCE_BONUS = 0.2;
export const UNIFIED_MINIGAME_STREAK_STEP = 0.1;
export const UNIFIED_MINIGAME_STREAK_MAX_STEPS = 3;
export const UNIFIED_MINIGAME_FEATURED_MULTIPLIER = 1.25;
export const UNIFIED_FISH_SHOOTER_SPECIALTY_BONUS_RATIO = 0.35;

export const MINIGAME_STAGE_TIER_MULTIPLIER: Record<MinigameStageRewardTier, number> = {
  normal: 1.0,
  hard: 1.15,
  boss: 1.35,
  finale: 1.6,
};

function roundToNearest5(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  return Math.max(5, Math.round(value / 5) * 5);
}

/**
 * Pure stage-only unified base Sickle reward (identical across all 8 minigames).
 * Stage 1 -> 100 S, 25 -> 215 S, 50 -> 330 S, 75 -> 450 S, 100 -> 565 S, 125 -> 685 S, 150 -> 800 S.
 */
export function getUnifiedMinigameStageBaseSickle(stage: number): number {
  const steps = clampStage(stage) - 1;
  return roundToNearest5(UNIFIED_MINIGAME_BASE_SICKLE_STAGE_1 + steps * 4.7);
}

/**
 * Unified preview/display base Sickle for a stage & difficulty tier (used in stage specs & UI).
 */
export function getUnifiedMinigameBaseSickle(
  stage: number,
  tier: MinigameStageRewardTier = 'normal'
): number {
  const stageBase = getUnifiedMinigameStageBaseSickle(stage);
  const tierMult = MINIGAME_STAGE_TIER_MULTIPLIER[tier] ?? 1.0;
  return roundToNearest5(stageBase * tierMult);
}

export interface UnifiedMinigameSickleInput {
  gameId: UnifiedRewardMinigameId;
  stage: number;
  isFirstClear: boolean;
  /** Thử thách của ngày: màn đã qua nhưng trả đủ giá màn, không nhân thêm gì. */
  isTrial?: boolean;
  tier?: MinigameStageRewardTier;
  winStreak?: number;
  featuredBonusApplied?: boolean;
  /** Optional bounded skill/performance ratio in [0, 0.20] (e.g. leftover moves, combo, big jigsaw). */
  performanceRatio?: number;
}

export interface UnifiedMinigameSickleOutcome {
  baseSickle: number;
  specialtySickleBonus: number;
  totalSickle: number;
}

/**
 * Authoritative Sickle payout calculator shared by active Puzzle Arcade modes
 * and Bonus Arcade games.
 */
export function computeUnifiedMinigameSickleReward(
  input: UnifiedMinigameSickleInput
): UnifiedMinigameSickleOutcome {
  const stageBase = getUnifiedMinigameStageBaseSickle(input.stage);
  const tier: MinigameStageRewardTier = input.tier ?? 'normal';

  let baseSickle = 0;
  if (input.isFirstClear) {
    const tierMult = MINIGAME_STAGE_TIER_MULTIPLIER[tier] ?? 1.0;
    const streakSteps = Math.max(
      0,
      Math.min(
        UNIFIED_MINIGAME_STREAK_MAX_STEPS,
        Number.isFinite(input.winStreak) ? Math.floor(input.winStreak ?? 0) : 0
      )
    );
    const streakMult = 1 + streakSteps * UNIFIED_MINIGAME_STREAK_STEP;
    const featuredMult = input.featuredBonusApplied ? UNIFIED_MINIGAME_FEATURED_MULTIPLIER : 1.0;
    const perfRatio = Math.max(
      0,
      Math.min(
        UNIFIED_MINIGAME_MAX_PERFORMANCE_BONUS,
        Number.isFinite(input.performanceRatio) ? (input.performanceRatio ?? 0) : 0
      )
    );
    const perfMult = 1 + perfRatio;
    baseSickle = roundToNearest5(stageBase * tierMult * streakMult * featuredMult * perfMult);
  } else if (input.isTrial) {
    baseSickle = stageBase;
  } else {
    baseSickle = Math.max(
      UNIFIED_MINIGAME_REPLAY_MIN_SICKLE,
      Math.min(
        UNIFIED_MINIGAME_REPLAY_MAX_SICKLE,
        roundToNearest5(stageBase * UNIFIED_MINIGAME_REPLAY_RATIO)
      )
    );
  }

  // All active minigames share identical unified Sickle payout rules (no hidden per-game multiplier).
  const specialtySickleBonus = 0;

  return {
    baseSickle,
    specialtySickleBonus,
    totalSickle: baseSickle + specialtySickleBonus,
  };
}
