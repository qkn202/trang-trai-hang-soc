/**
 * Thử thách ngày của minigame: mỗi trò chỉ định vài màn đã qua, chơi lại với bàn mới và nhận đủ thưởng một lần.
 *
 * - Từ 10 màn đã qua: một thử thách mỗi trò mỗi ngày.
 * - Đã qua cả 150 màn: ba thử thách mỗi trò mỗi ngày, để người chơi lâu năm vẫn có tiến độ.
 *
 * Màn được bốc theo ngày Việt Nam trong nửa trên các màn đã qua, rồi ghi vào bản lưu: qua thêm màn mới trong ngày
 * không làm đổi thử thách đang có.
 */

import { hashText, STAGE_COUNT } from '../data/stageCurve';
import type { DailyTrialsState, GameState, MilestoneDisciplineId } from '../types/game';
import { gameDayKey } from './gameClock';

export const DAILY_TRIAL_MIN_CLEARED = 10;
export const DAILY_TRIALS_WHEN_MAXED = 3;

const GAME_IDS: readonly MilestoneDisciplineId[] = [
  'sudoku',
  'blocks',
  'block_blast',
  'pvz',
  'screw_jam',
  'spot_diff',
  'magic_coloring',
  'hogwarts_conquest',
];

export interface DailyTrial {
  stage: number;
  done: boolean;
}

export function getClearedStageCount(state: GameState, gameId: MilestoneDisciplineId): number {
  const raw =
    gameId === 'sudoku'
      ? state.puzzleArcade?.sudokuCleared
      : gameId === 'blocks'
        ? state.puzzleArcade?.blockCleared
        : (state.bonusArcade?.[gameId]?.highestVerifiedStage ?? state.bonusArcade?.[gameId]?.clearedStages);
  return Math.max(0, Math.min(STAGE_COUNT, Math.floor(Number(raw) || 0)));
}

/** Các màn thử thách khác nhau, rải đều trên nửa trên của phần đã qua. */
export function pickTrialStages(gameId: MilestoneDisciplineId, cleared: number, dayKey: string): number[] {
  if (cleared < DAILY_TRIAL_MIN_CLEARED) return [];
  const count = cleared >= STAGE_COUNT ? DAILY_TRIALS_WHEN_MAXED : 1;
  const lowest = Math.ceil(cleared / 2);
  const span = (cleared - lowest + 1) / count;
  return Array.from({ length: count }, (_, i) => {
    const first = lowest + Math.floor(span * i);
    const next = lowest + Math.floor(span * (i + 1));
    return first + (hashText(`${dayKey}:${gameId}:trial:${i}`) % (next - first));
  });
}

function todaysTrials(state: GameState): DailyTrialsState {
  const dayKey = gameDayKey();
  if (state.dailyTrials?.dayKey !== dayKey) state.dailyTrials = { dayKey, stages: {}, done: {} };
  return state.dailyTrials!;
}

export function getDailyTrials(state: GameState, gameId: MilestoneDisciplineId): DailyTrial[] {
  const today = todaysTrials(state);
  const stages = (today.stages[gameId] ??= pickTrialStages(gameId, getClearedStageCount(state, gameId), today.dayKey));
  // Chưa đủ màn thì chưa chốt gì: qua thêm màn trong ngày là có thử thách ngay.
  if (stages.length === 0) delete today.stages[gameId];
  const done = today.done[gameId] ?? [];
  return stages.map((stage) => ({ stage, done: done.includes(stage) }));
}

/** Gọi khi thắng lại một màn đã qua; trả về true đúng một lần cho mỗi thử thách. */
export function claimDailyTrial(state: GameState, gameId: MilestoneDisciplineId, stage: number): boolean {
  if (!getDailyTrials(state, gameId).some((t) => t.stage === stage && !t.done)) return false;
  const today = todaysTrials(state);
  today.done[gameId] = [...(today.done[gameId] ?? []), stage];
  return true;
}

export function countOpenTrials(state: GameState): number {
  return GAME_IDS.reduce((sum, id) => sum + getDailyTrials(state, id).filter((t) => !t.done).length, 0);
}

function sanitizeStageMap(raw: unknown): Partial<Record<MilestoneDisciplineId, number[]>> {
  const out: Partial<Record<MilestoneDisciplineId, number[]>> = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const id of GAME_IDS) {
    const list = (raw as Record<string, unknown>)[id];
    if (!Array.isArray(list)) continue;
    const stages = [...new Set(list.map(Number))].filter((s) => Number.isInteger(s) && s >= 1 && s <= STAGE_COUNT);
    if (stages.length > 0) out[id] = stages.slice(0, DAILY_TRIALS_WHEN_MAXED);
  }
  return out;
}

export function sanitizeDailyTrialsState(raw: unknown): DailyTrialsState | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const { dayKey, stages, done } = raw as Record<string, unknown>;
  if (typeof dayKey !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dayKey)) return undefined;
  return { dayKey, stages: sanitizeStageMap(stages), done: sanitizeStageMap(done) };
}

/**
 * Kỷ lục của tháp 7.777 màn cũ. Trần màn nay là 150 nên tiến độ được đưa về 150, còn số màn cũ giữ lại làm kỷ lục.
 */
export function collectLegacyStageRecords(parsed: {
  legacyStageRecords?: unknown;
  puzzleArcade?: unknown;
  bonusArcade?: unknown;
}): GameState['legacyStageRecords'] {
  const kept = (parsed.legacyStageRecords ?? {}) as Record<string, unknown>;
  const core = (parsed.puzzleArcade ?? {}) as Record<string, unknown>;
  const bonus = (parsed.bonusArcade ?? {}) as Record<string, Record<string, unknown> | undefined>;
  const out: Partial<Record<MilestoneDisciplineId, number>> = {};
  for (const id of GAME_IDS) {
    const live =
      id === 'sudoku' ? core.sudokuCleared : id === 'blocks' ? core.blockCleared : bonus[id]?.highestVerifiedStage;
    const best = Math.min(9999, Math.floor(Math.max(Number(kept[id]) || 0, Number(live) || 0)));
    if (best > STAGE_COUNT) out[id] = best;
  }
  return Object.keys(out).length > 0 ? out : undefined;
}
