import type { BonusArcadeGameId, MinigameTrialKind } from '../types/game';

/**
 * Unified, Fair Minigame Sickle Reward System — Single Source of Truth.
 *
 * Applies identically across ALL 9 scored minigames:
 * - Bùa Gặt Honeydukes (`match3`)
 * - Đại Sảnh Khảo Thí (`caro`/Dò Mìn, `sudoku`/Số Học, `chess`/Bắn Cá, `blocks`/Sinh Vật, `jigsaw`/Tranh Ghép)
 * - 3 Bonus Arcade (`block_blast`/Khảm Ngọc, `pvz`/Vườn Thủ, `bubble_shooter`/Bắn Bóng)
 *
 * Fairness invariants:
 * 1. Equal baseline at every stage: 100 S (Stage 1) -> 300 S (Stage 51) -> 400 S (Stage 101)
 *    -> 700 S (Stage 251) -> 1,100 S (Stage 777) -> 1,500 S (Stage 7,777), rounded to nearest 5 S.
 * 2. Bounded transparent modifiers on First Clear only:
 *    - Difficulty/Milestone: normal ×1.00, hard ×1.15, boss ×1.35, finale ×1.60
 *    - Exam Win Streak: +10% per streak step, capped at ×1.30 (3+ streak)
 *    - Featured Discipline (Đề Cử Cụ Dumbledore): +25%
 *    - Skill / Performance bonus (remaining moves, high combo, big jigsaw): +0%..+20%
 *    - Fish Shooter (`chess`) documented Farm Specialty perk: +35% Sickle (MINIGAME_FARM_SPECIALTIES.chess)
 * 3. Anti-farming Replay policy (identical across all 9 games):
 *    - Replaying an already-cleared stage pays 35% of unified base (min 35 S, max 350 S),
 *      rounded to nearest 5 S, with NO boss/streak/featured amplification.
 */

export type UnifiedRewardMinigameId = MinigameTrialKind | BonusArcadeGameId;

export type MinigameStageRewardTier = 'normal' | 'hard' | 'boss' | 'finale';

export const UNIFIED_MINIGAME_BASE_SICKLE_STAGE_1 = 100;
export const UNIFIED_MINIGAME_REPLAY_RATIO = 0.35;
export const UNIFIED_MINIGAME_REPLAY_MIN_SICKLE = 35;
export const UNIFIED_MINIGAME_REPLAY_MAX_SICKLE = 350;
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
 * Pure stage-only unified base Sickle reward (identical across all 9 minigames).
 *
 * Stage benchmarks:
 * - Stage 1     ->   100 S
 * - Stage 10    ->   135 S
 * - Stage 25    ->   195 S
 * - Stage 50    ->   295 S
 * - Stage 100   ->   400 S
 * - Stage 250   ->   700 S
 * - Stage 500   ->   890 S
 * - Stage 777   -> 1,100 S
 * - Stage 2000  -> 1,170 S
 * - Stage 7777  -> 1,500 S
 */
export function getUnifiedMinigameStageBaseSickle(stage: number): number {
  const s = Number.isFinite(stage) ? Math.max(1, Math.min(7777, Math.floor(stage))) : 1;
  const band1 = Math.min(s - 1, 50) * 4; // St 1..51: +200 -> 300
  const band2 = Math.min(Math.max(0, s - 51), 200) * 2; // St 52..251: +400 -> 700
  const band3 = Math.min(Math.max(0, s - 251), 526) * (400 / 526); // St 252..777: +400 -> 1,100
  const band4 = Math.min(Math.max(0, s - 777), 7000) * (400 / 7000); // St 778..7777: +400 -> 1,500
  return roundToNearest5(UNIFIED_MINIGAME_BASE_SICKLE_STAGE_1 + band1 + band2 + band3 + band4);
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
 * Authoritative Sickle payout calculator shared by Match-3, all 5 Puzzle Arcade modes,
 * and all 3 Bonus Arcade games.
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
  } else {
    baseSickle = Math.max(
      UNIFIED_MINIGAME_REPLAY_MIN_SICKLE,
      Math.min(
        UNIFIED_MINIGAME_REPLAY_MAX_SICKLE,
        roundToNearest5(stageBase * UNIFIED_MINIGAME_REPLAY_RATIO)
      )
    );
  }

  // Fish Shooter (`chess`) has documented Farm Specialty "+35% Sickle · Đồng cỏ ×2"
  const specialtySickleBonus =
    input.gameId === 'chess' && baseSickle > 0
      ? Math.max(1, Math.round(baseSickle * UNIFIED_FISH_SHOOTER_SPECIALTY_BONUS_RATIO))
      : 0;

  return {
    baseSickle,
    specialtySickleBonus,
    totalSickle: baseSickle + specialtySickleBonus,
  };
}
