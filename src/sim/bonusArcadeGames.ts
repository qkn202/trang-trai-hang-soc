import { FARM_GOODS, formatDurationCompactVi, getCatalogItem, getFarmItemMeta } from '../data/catalog';
import { getMaxStageForDiscipline, MAX_BONUS_ARCADE_STAGE } from '../data/match3Levels';
import {
  computeUnifiedMinigameSickleReward,
  MinigameStageRewardTier,
} from '../data/minigameRewardPricing';
import type {
  BonusArcadeGameId,
  BonusArcadeGameRecord,
  BonusArcadeState,
  FarmItemId,
  GameState,
  LeaderboardRankChange,
} from '../types/game';
import {
  recordMinigameSessionResult,
  submitPlayerCloudLeaderboardEntry,
} from './minigameLeaderboard';
import type { ParkSimulation } from './simulation';
import { recordWeeklyDerbyProgress } from './weeklyDerbyEngine';

export type BonusArcadeMollyBoostKind = 'clear_rescue' | 'sun_surge' | 'orb_arsenal';

export const BONUS_ARCADE_ORDER: readonly BonusArcadeGameId[] = [
  'block_blast',
  'pvz',
  'bubble_shooter',
];

export interface BonusArcadeGameMeta {
  id: BonusArcadeGameId;
  titleVi: string;
  shortTabVi: string;
  icon: string;
  spriteIcon: string;
  embedFile: string;
  specialtyTagVi: string;
  specialtyDescVi: string;
  mollyBoostKind: BonusArcadeMollyBoostKind;
  mollyBoostTitleVi: string;
  mollyBoostDescVi: string;
  primarySupplyItemId: FarmItemId;
  fallbackSupplyItemId: FarmItemId;
  fallbackQty: number;
}

export const BONUS_ARCADE_META: Record<BonusArcadeGameId, BonusArcadeGameMeta> = {
  block_blast: {
    id: 'block_blast',
    titleVi: 'Khảm Ngọc Hang Sóc',
    shortTabVi: 'Khảm Ngọc',
    icon: '🧱',
    spriteIcon: '/game/trang-trai-hang-soc/sprites/res_brick.webp',
    embedFile: 'block-blast.html',
    specialtyTagVi: 'Ủ xưởng −25% · +🔌 mỗi 3 màn',
    specialtyDescVi:
      'Thắng Khảm Ngọc rút −25% (ít nhất −5p) xưởng đang chế biến hoặc tặng +1 Bột Mì; mỗi 3 chiến thắng nhận thêm +1 🔌 Phích Cắm.',
    mollyBoostKind: 'clear_rescue',
    mollyBoostTitleVi: 'Bánh Nổ Cứu Bàn',
    mollyBoostDescVi: 'Xoá 1 hàng/cột đang đầy & đổi 3 khối mới!',
    primarySupplyItemId: 'cinnamon_apple_pie',
    fallbackSupplyItemId: 'ottery_wheat',
    fallbackQty: 3,
  },
  pvz: {
    id: 'pvz',
    titleVi: 'Vườn Thủ Hang Sóc',
    shortTabVi: 'Vườn Thủ',
    icon: '🌱',
    spriteIcon: '/game/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp',
    embedFile: 'pvz.html',
    specialtyTagVi: 'Tưới toàn ruộng · +1 Sương Mai',
    specialtyDescVi:
      'Thắng Vườn Thủ tự tưới Aguamenti (−30% giờ chín) cho toàn bộ ruộng đang trồng & kết tinh +1 🧪 Bình Sương Mai.',
    mollyBoostKind: 'sun_surge',
    mollyBoostTitleVi: 'Súp Ánh Dương (+250)',
    mollyBoostDescVi: 'Cộng ngay +250 Ánh Dương & hồi mọi hạt giống cây!',
    primarySupplyItemId: 'cream_mushroom_soup',
    fallbackSupplyItemId: 'ottery_wheat',
    fallbackQty: 3,
  },
  bubble_shooter: {
    id: 'bubble_shooter',
    titleVi: 'Bắn Bóng Độc Dược',
    shortTabVi: 'Bắn Bóng',
    icon: '🫧',
    spriteIcon: '/game/trang-trai-hang-soc/paintings/bubble-shooter/orb_rainbow.webp',
    embedFile: 'bubble-shooter.html',
    specialtyTagVi: '+1 🌿 Phân Ủ · Chuồng −25%',
    specialtyDescVi:
      'Thắng Bắn Bóng chưng cất +1 🌿 Phân Ủ Thảo Dược & đẩy nhanh −25% một Đồng Cỏ đang nuôi; mỗi 3 chiến thắng nhận thêm +1 🧪 Bình Sương Mai.',
    mollyBoostKind: 'orb_arsenal',
    mollyBoostTitleVi: 'Bánh Táo Độc Dược',
    mollyBoostDescVi: 'Cộng +5 viên bóng, +1 Cầu Vồng & +1 Cầu Lửa Phượng Hoàng!',
    primarySupplyItemId: 'cinnamon_apple_pie',
    fallbackSupplyItemId: 'ottery_wheat',
    fallbackQty: 3,
  },
};

export interface BonusArcadeVictoryOutcome {
  ok: boolean;
  gameId: BonusArcadeGameId;
  isFirstClear?: boolean;
  starsEarned: number;
  sickleEarned: number;
  xpEarned: number;
  buildReducedSec: number;
  specialtySummaryVi: string;
  msg: string;
  record: BonusArcadeGameRecord;
  stage?: number;
  score?: number;
  combo?: number;
  runId?: string;
  elapsedMs?: number;
  proofDigest?: string;
  leaderboardRankUp?: LeaderboardRankChange;
}

export type BonusArcadeRunProofRejectReason =
  | 'invalid-game'
  | 'invalid-format'
  | 'invalid-run-id'
  | 'bounds-exceeded'
  | 'impossible-duration'
  | 'replayed-run'
  | 'digest-mismatch';

export interface BonusArcadeRunProofVerifyParams {
  gameId: string;
  stage: number;
  score: number;
  combo: number;
  runId: string;
  proofDigest: string;
  elapsedMs?: number;
  seenRunIds?: ReadonlySet<string> | ReadonlyArray<string>;
}

export interface BonusArcadeRunProofVerifyResult {
  ok: boolean;
  reason?: BonusArcadeRunProofRejectReason;
  expectedDigest?: string;
}

export interface BonusArcadeOverallSubmission {
  gameId: BonusArcadeGameId;
  stage: number;
  score: number;
  combo: number;
  bestScore: number;
  unlockedStage: number;
  winsCount: number;
  runId: string;
  proofDigest: string;
  elapsedMs?: number;
  houseCupEligible: boolean;
}

export interface ResolvedBonusMollySupply {
  ready: boolean;
  itemId: FarmItemId;
  itemNameVi: string;
  itemEmoji: string;
  qtyNeeded: number;
  haveQty: number;
  isPrimary: boolean;
  boostKind: BonusArcadeMollyBoostKind;
  titleVi: string;
  descVi: string;
}

export const BONUS_ARCADE_MAX_SINGLE_RUN_SCORE = 500_000;
export const BONUS_ARCADE_MAX_SINGLE_RUN_COMBO = 999;
export const BONUS_ARCADE_MAX_STAGE_JUMP = 2;
export const BONUS_ARCADE_MAX_STAGE = 9999;
export const BONUS_ARCADE_MIN_RUN_ELAPSED_MS = 1500;

const BONUS_ARCADE_PROOF_FORMAT_RE = /^ba1:[0-9a-f]{8}-[0-9a-f]{8}$/;
const MAX_SEEN_VICTORY_RUN_IDS = 64;
const seenVictoryRunIds = new Set<string>();

function clampInt(raw: unknown, min: number, max: number, fallback: number): number {
  const n = Number(raw);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.floor(n)));
}

function isIntInRange(raw: unknown, min: number, max: number): raw is number {
  return typeof raw === 'number' && Number.isFinite(raw) && Number.isInteger(raw) && raw >= min && raw <= max;
}

function constantTimeAsciiEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function fnv1a32Ascii(seed: number, text: string): number {
  let h = seed >>> 0;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i) & 0xff;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

/**
 * Deterministic dual-lane FNV-1a proof digest (`ba1:<hex8>-<hex8>`) over a sanitized Bonus Arcade run.
 * Used for anti-cheat verification on leaderboard & House Cup sync.
 */
export function buildBonusArcadeRunProof(
  gameId: BonusArcadeGameId,
  stage: number,
  score: number,
  combo: number,
  runId = ''
): string {
  const safeStage = clampInt(stage, 1, BONUS_ARCADE_MAX_STAGE, 1);
  const safeScore = clampInt(score, 0, BONUS_ARCADE_MAX_SINGLE_RUN_SCORE, 0);
  const safeCombo = clampInt(combo, 0, BONUS_ARCADE_MAX_SINGLE_RUN_COMBO, 0);
  const safeRunId = typeof runId === 'string' ? runId.trim().slice(0, 120) : '';
  const forward = `ba:v1|${gameId}|${safeStage}|${safeScore}|${safeCombo}|${safeRunId}`;
  const reverse = `${safeRunId}|${safeCombo}|${safeScore}|${safeStage}|${gameId}|ba:v1`;
  const h1 = fnv1a32Ascii(0x811c9dc5, forward);
  const h2 = fnv1a32Ascii(0x9e3779b1, reverse);
  return `ba1:${h1.toString(16).padStart(8, '0')}-${h2.toString(16).padStart(8, '0')}`;
}

export function isBonusArcadeGameId(val: unknown): val is BonusArcadeGameId {
  return val === 'block_blast' || val === 'pvz' || val === 'bubble_shooter';
}

/**
 * Pure server/bridge-ready verifier for a Bonus Arcade run's `proofDigest`.
 * Rejects non-bonus game IDs, empty/invalid runId, invalid `ba1:<8hex>-<8hex>` format,
 * out-of-range raw stage/score/combo, impossible run duration (< 1500 ms), replayed runIds,
 * and digest mismatches against `buildBonusArcadeRunProof(...)`.
 */
export function verifyBonusArcadeRunProof(
  params: BonusArcadeRunProofVerifyParams
): BonusArcadeRunProofVerifyResult {
  if (!params || typeof params !== 'object') {
    return { ok: false, reason: 'invalid-format' };
  }
  if (!isBonusArcadeGameId(params.gameId)) {
    return { ok: false, reason: 'invalid-game' };
  }

  const rawRunId = typeof params.runId === 'string' ? params.runId.trim() : '';
  if (!rawRunId || rawRunId.length > 120 || /[\x00-\x1f\x7f]/.test(rawRunId)) {
    return { ok: false, reason: 'invalid-run-id' };
  }

  if (
    typeof params.proofDigest !== 'string' ||
    !BONUS_ARCADE_PROOF_FORMAT_RE.test(params.proofDigest)
  ) {
    return { ok: false, reason: 'invalid-format' };
  }

  if (
    !isIntInRange(params.stage, 1, BONUS_ARCADE_MAX_STAGE) ||
    !isIntInRange(params.score, 0, BONUS_ARCADE_MAX_SINGLE_RUN_SCORE) ||
    !isIntInRange(params.combo, 0, BONUS_ARCADE_MAX_SINGLE_RUN_COMBO)
  ) {
    return { ok: false, reason: 'bounds-exceeded' };
  }

  if (params.elapsedMs !== undefined) {
    if (
      typeof params.elapsedMs !== 'number' ||
      !Number.isFinite(params.elapsedMs) ||
      params.elapsedMs < BONUS_ARCADE_MIN_RUN_ELAPSED_MS
    ) {
      return { ok: false, reason: 'impossible-duration' };
    }
  }

  if (params.seenRunIds) {
    const namespacedKey = `${params.gameId}:${rawRunId}`;
    let isReplayed = false;
    if (Array.isArray(params.seenRunIds)) {
      isReplayed =
        params.seenRunIds.includes(rawRunId) || params.seenRunIds.includes(namespacedKey);
    } else if (typeof (params.seenRunIds as ReadonlySet<string>).has === 'function') {
      const seenSet = params.seenRunIds as ReadonlySet<string>;
      isReplayed = seenSet.has(rawRunId) || seenSet.has(namespacedKey);
    }
    if (isReplayed) {
      return { ok: false, reason: 'replayed-run' };
    }
  }

  const expectedDigest = buildBonusArcadeRunProof(
    params.gameId,
    params.stage,
    params.score,
    params.combo,
    rawRunId
  );
  if (!constantTimeAsciiEqual(params.proofDigest, expectedDigest)) {
    return { ok: false, reason: 'digest-mismatch', expectedDigest };
  }

  return { ok: true, expectedDigest };
}

function createDefaultRecord(): BonusArcadeGameRecord {
  return {
    unlockedStage: 1,
    clearedStages: 0,
    bestScore: 0,
    bestCombo: 0,
    winsCount: 0,
  };
}

function sanitizeRecord(raw: unknown, gameId?: BonusArcadeGameId): BonusArcadeGameRecord {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return createDefaultRecord();
  }
  const r = raw as Record<string, unknown>;
  const maxStage = gameId ? getMaxStageForDiscipline(gameId) : MAX_BONUS_ARCADE_STAGE;
  const highestVerifiedStage =
    typeof r.highestVerifiedStage === 'number' && Number.isFinite(r.highestVerifiedStage)
      ? clampInt(r.highestVerifiedStage, 0, maxStage, 0)
      : undefined;
  const lastPlayedAt =
    typeof r.lastPlayedAt === 'number' && Number.isFinite(r.lastPlayedAt) && r.lastPlayedAt > 0
      ? Math.floor(r.lastPlayedAt)
      : undefined;
  return {
    unlockedStage: clampInt(r.unlockedStage, 1, maxStage, 1),
    clearedStages: clampInt(r.clearedStages, 0, 99999, 0),
    ...(highestVerifiedStage !== undefined ? { highestVerifiedStage } : {}),
    bestScore: clampInt(r.bestScore, 0, BONUS_ARCADE_MAX_SINGLE_RUN_SCORE, 0),
    bestCombo: clampInt(r.bestCombo, 0, BONUS_ARCADE_MAX_SINGLE_RUN_COMBO, 0),
    winsCount: clampInt(r.winsCount, 0, 99999, 0),
    ...(lastPlayedAt !== undefined ? { lastPlayedAt } : {}),
  };
}

export function createDefaultBonusArcadeState(): BonusArcadeState {
  return {
    block_blast: createDefaultRecord(),
    pvz: createDefaultRecord(),
    bubble_shooter: createDefaultRecord(),
  };
}

export function sanitizeBonusArcadeState(raw: unknown): BonusArcadeState | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return undefined;
  }
  const src = raw as Record<string, unknown>;
  return {
    block_blast: sanitizeRecord(src.block_blast, 'block_blast'),
    pvz: sanitizeRecord(src.pvz, 'pvz'),
    bubble_shooter: sanitizeRecord(src.bubble_shooter, 'bubble_shooter'),
  };
}

export function ensureBonusArcadeState(state: GameState): BonusArcadeState {
  if (!state.bonusArcade || typeof state.bonusArcade !== 'object' || Array.isArray(state.bonusArcade)) {
    state.bonusArcade = createDefaultBonusArcadeState();
    return state.bonusArcade;
  }
  const rawMap = state.bonusArcade as unknown as Record<string, unknown>;
  if ('suika' in rawMap) {
    delete rawMap.suika;
  }
  for (const id of BONUS_ARCADE_ORDER) {
    state.bonusArcade[id] = sanitizeRecord(state.bonusArcade[id], id);
  }
  return state.bonusArcade;
}

export function recordBonusArcadeScore(
  sim: ParkSimulation,
  gameId: BonusArcadeGameId,
  payload: { bestScore?: number; bestCombo?: number; unlockedStage?: number }
): BonusArcadeGameRecord {
  const bonus = ensureBonusArcadeState(sim.state);
  const rec = bonus[gameId];
  const prevUnlocked = rec.unlockedStage;
  let changed = false;

  if (payload.bestScore !== undefined) {
    const nextScore = clampInt(payload.bestScore, 0, BONUS_ARCADE_MAX_SINGLE_RUN_SCORE, 0);
    if (nextScore > rec.bestScore) {
      rec.bestScore = nextScore;
      changed = true;
    }
  }
  if (payload.bestCombo !== undefined) {
    const nextCombo = clampInt(payload.bestCombo, 0, BONUS_ARCADE_MAX_SINGLE_RUN_COMBO, 0);
    if (nextCombo > rec.bestCombo) {
      rec.bestCombo = nextCombo;
      changed = true;
    }
  }
  if (payload.unlockedStage !== undefined) {
    const gameMaxStage = getMaxStageForDiscipline(gameId);
    const maxAllowedUnlocked = Math.min(
      gameMaxStage,
      prevUnlocked + BONUS_ARCADE_MAX_STAGE_JUMP
    );
    const nextStage = clampInt(payload.unlockedStage, 1, maxAllowedUnlocked, prevUnlocked);
    if (nextStage > rec.unlockedStage) {
      rec.unlockedStage = nextStage;
      changed = true;
    }
  }

  rec.lastPlayedAt = Date.now();
  if (changed && !sim.isVisitingNeighbor && !sim.isHeadmasterPreview) {
    sim.saveToStorage();
    sim.onUiChange?.();
  }
  return rec;
}

function rememberVictoryRunId(dedupeKey: string): void {
  seenVictoryRunIds.add(dedupeKey);
  if (seenVictoryRunIds.size > MAX_SEEN_VICTORY_RUN_IDS) {
    const oldest = seenVictoryRunIds.values().next().value;
    if (oldest !== undefined) {
      seenVictoryRunIds.delete(oldest);
    }
  }
}

function applyBonusArcadeFarmSpecialty(
  sim: ParkSimulation,
  gameId: BonusArcadeGameId,
  winsCount: number,
  now: number
): string {
  const parts: string[] = [];

  if (gameId === 'block_blast') {
    let workshopsAccelerated = 0;
    let maxShavedSec = 0;
    for (const b of sim.state.buildings) {
      if (now < b.constructEndsAt) continue;
      if (!b.workshopQueue || b.workshopQueue.length === 0) continue;
      const head = b.workshopQueue[0];
      const leftMs = Math.max(0, head.endsAt - now);
      if (leftMs <= 0) continue;
      const shaveMs = Math.min(leftMs, Math.max(5 * 60 * 1000, Math.round(leftMs * 0.25)));
      if (shaveMs <= 0) continue;
      for (const slot of b.workshopQueue) {
        slot.startedAt = Math.min(slot.startedAt, Math.max(0, slot.startedAt - shaveMs));
        slot.endsAt = Math.max(now, slot.endsAt - shaveMs);
      }
      workshopsAccelerated += 1;
      maxShavedSec = Math.max(maxShavedSec, Math.max(1, Math.round(shaveMs / 1000)));
    }
    if (workshopsAccelerated > 0) {
      parts.push(`🔥 Ủ ${workshopsAccelerated} xưởng −${formatDurationCompactVi(maxShavedSec)}`);
    } else {
      const addedFlour = sim.addFarmItemToBarn('fine_wheat_flour', 1);
      if (addedFlour > 0) {
        parts.push(`${FARM_GOODS.fine_wheat_flour.emoji} +1 Bột Mì`);
      } else {
        sim.state.herbalCompost = Math.min(99999, Math.max(0, Math.floor(sim.state.herbalCompost ?? 0)) + 1);
        parts.push('🌿 +1 Phân Ủ');
      }
    }
    if (winsCount > 0 && winsCount % 3 === 0) {
      const barn = sim.ensureFarmBarn();
      barn.goods.muggle_plug_kit = Math.max(0, Math.floor(barn.goods.muggle_plug_kit ?? 0)) + 1;
      parts.push('🔌 +1 Phích Cắm');
    }
    return parts.join(' · ');
  }

  if (gameId === 'bubble_shooter') {
    sim.state.herbalCompost = Math.min(
      99999,
      Math.max(0, Math.floor(sim.state.herbalCompost ?? 0)) + 1
    );
    parts.push('🌿 +1 Phân Ủ');
    const growingPasture = sim.state.buildings.find((b) => {
      if (now < b.constructEndsAt) return false;
      const it = getCatalogItem(b.itemId);
      return Boolean(
        it?.isAnimalPasturePlot &&
          b.pastureAnimalId &&
          b.pastureReadyAt &&
          now < b.pastureReadyAt
      );
    });
    if (growingPasture && growingPasture.pastureReadyAt) {
      const leftMs = growingPasture.pastureReadyAt - now;
      const shaveMs = Math.min(leftMs, Math.max(2 * 60 * 1000, Math.round(leftMs * 0.25)));
      growingPasture.pastureReadyAt = Math.max(now + 1000, growingPasture.pastureReadyAt - shaveMs);
      parts.push(`🐾 Chuồng −${formatDurationCompactVi(Math.max(1, Math.round(shaveMs / 1000)))}`);
    }
    if (winsCount > 0 && winsCount % 3 === 0) {
      sim.state.morningDewPhials = Math.min(
        99,
        Math.max(0, Math.floor(sim.state.morningDewPhials ?? 0)) + 1
      );
      parts.push('🧪 +1 Sương Mai');
    }
    return parts.join(' · ');
  }

  // pvz: water all growing unwatered farmland plots (-30% remaining time) + +1 Morning Dew
  let watered = 0;
  for (const b of sim.state.buildings) {
    if (now < b.constructEndsAt) continue;
    const it = getCatalogItem(b.itemId);
    if (!it?.isFarmlandPlot || !b.cropId || !b.cropReadyAt || now >= b.cropReadyAt || b.cropWateredBoost) {
      continue;
    }
    const leftMs = b.cropReadyAt - now;
    const savedMs = Math.max(3000, Math.round(leftMs * 0.3));
    b.cropReadyAt = Math.max(now + 1000, b.cropReadyAt - savedMs);
    b.cropWateredBoost = true;
    watered += 1;
  }
  if (watered > 0) {
    parts.push(`💧 Tưới ${watered} ruộng −30%`);
  }
  sim.state.morningDewPhials = Math.min(
    99,
    Math.max(0, Math.floor(sim.state.morningDewPhials ?? 0)) + 1
  );
  parts.push('🧪 +1 Sương Mai');
  return parts.join(' · ');
}

export function completeBonusArcadeVictory(
  sim: ParkSimulation,
  gameId: BonusArcadeGameId,
  payload: {
    stage?: number;
    score?: number;
    combo?: number;
    isBoss?: boolean;
    runId?: string;
    elapsedMs?: number;
  } = {}
): BonusArcadeVictoryOutcome {
  const bonus = ensureBonusArcadeState(sim.state);
  const rec = bonus[gameId];
  const meta = BONUS_ARCADE_META[gameId];

  if (sim.isVisitingNeighbor) {
    return {
      ok: false,
      gameId,
      starsEarned: 0,
      sickleEarned: 0,
      xpEarned: 0,
      buildReducedSec: 0,
      specialtySummaryVi: '',
      msg: 'Hãy về trang trại nhà để nhận thưởng khảo thí!',
      record: rec,
    };
  }

  const rawRunId = typeof payload.runId === 'string' ? payload.runId.trim().slice(0, 120) : '';
  if (rawRunId) {
    const dedupeKey = `${gameId}:${rawRunId}`;
    if (seenVictoryRunIds.has(dedupeKey)) {
      return {
        ok: false,
        gameId,
        starsEarned: 0,
        sickleEarned: 0,
        xpEarned: 0,
        buildReducedSec: 0,
        specialtySummaryVi: '',
        msg: 'Phần thưởng chiến thắng ván này đã được trao rồi!',
        record: rec,
      };
    }
    rememberVictoryRunId(dedupeKey);
  }

  const now = Date.now();
  const suppressCompetitive = Boolean(
    sim.state.sandboxMode || sim.state.sandboxTainted || sim.isHeadmasterPreview
  );
  const gameMaxStage = getMaxStageForDiscipline(gameId);
  const prevUnlocked = rec.unlockedStage;
  // Read prevBestStage BEFORE calling getPlayerMinigameRank (which calls ensureMinigameLeaderboardState):
  // highestVerifiedStage (only ever bumped on verified victories) + verifiedClears floor guarantee that a
  // preceding 'score' message raising rec.unlockedStage can never swallow weekly House Cup progress.
  const existingLbRec = sim.state.minigameLeaderboard?.records?.[gameId];
  const prevVerifiedStage =
    rec.highestVerifiedStage !== undefined
      ? Math.max(0, Math.min(gameMaxStage, Math.floor(rec.highestVerifiedStage)))
      : Math.max(
          0,
          Math.min(
            gameMaxStage,
            Math.max(rec.clearedStages, rec.winsCount),
            Math.max(0, prevUnlocked - 1)
          )
        );
  const prevBestStage =
    existingLbRec !== undefined
      ? Math.max(
          prevVerifiedStage,
          Math.min(gameMaxStage, Math.floor(existingLbRec.bestStage || 0))
        )
      : prevVerifiedStage;
  const prevLbRank = !suppressCompetitive ? sim.getPlayerMinigameRank(gameId, 'valley') : 0;
  const maxStageAllowed = Math.min(
    gameMaxStage,
    prevUnlocked + BONUS_ARCADE_MAX_STAGE_JUMP
  );
  const stage = clampInt(payload.stage, 1, maxStageAllowed, Math.min(gameMaxStage, prevUnlocked));
  const score = clampInt(payload.score, 0, BONUS_ARCADE_MAX_SINGLE_RUN_SCORE, 0);
  const combo = clampInt(payload.combo, 0, BONUS_ARCADE_MAX_SINGLE_RUN_COMBO, 0);
  const isBoss = Boolean(payload.isBoss);
  const effectiveRunId = rawRunId || `ba_${gameId}_${stage}_${now}_${rec.winsCount + 1}`;
  const rawElapsedMs =
    payload.elapsedMs !== undefined && typeof payload.elapsedMs === 'number'
      ? Number.isFinite(payload.elapsedMs)
        ? Math.floor(payload.elapsedMs)
        : Number.NaN
      : undefined;
  const proofDigest = buildBonusArcadeRunProof(gameId, stage, score, combo, effectiveRunId);

  const isFirstClear = prevVerifiedStage < gameMaxStage && stage > prevVerifiedStage;
  const isPeakStageReplay =
    prevVerifiedStage >= gameMaxStage && stage === gameMaxStage;

  rec.winsCount = Math.min(99999, rec.winsCount + 1);
  if (isFirstClear) {
    rec.clearedStages = Math.min(99999, Math.max(rec.clearedStages + 1, stage));
  }
  rec.unlockedStage = Math.min(gameMaxStage, maxStageAllowed, Math.max(prevUnlocked, stage + 1));
  rec.bestScore = Math.max(rec.bestScore, score);
  rec.bestCombo = Math.max(rec.bestCombo, combo);
  rec.lastPlayedAt = now;
  sim.state.lastPlayedMinigame = gameId;

  const bonusTier: MinigameStageRewardTier =
    stage === gameMaxStage
      ? 'finale'
      : isBoss || stage % 5 === 0
        ? 'boss'
        : 'normal';
  const bonusPerfRatio = isFirstClear
    ? Math.min(0.2, Math.floor(combo / 3) * 0.04 + Math.min(0.08, Math.floor(score / 4000) * 0.02))
    : 0;
  const starsEarned = isFirstClear ? (isBoss ? 2 : 1) : isPeakStageReplay ? 1 : 0;
  const sickleEarned = computeUnifiedMinigameSickleReward({
    gameId,
    stage,
    isFirstClear,
    tier: bonusTier,
    winStreak: sim.state.match3?.winStreak ?? 0,
    performanceRatio: bonusPerfRatio,
  }).totalSickle;
  const baseFirstClearXp = Math.max(
    3,
    Math.min(
      8,
      3 +
        Math.min(2, Math.floor((stage - 1) / 5)) +
        Math.min(1, Math.floor(score / 2500)) +
        (isBoss ? 2 : 0)
    )
  );
  const xpEarned = isFirstClear
    ? baseFirstClearXp
    : Math.max(1, Math.min(4, Math.round(baseFirstClearXp * 0.35)));

  if (starsEarned > 0) {
    sim.state.match3.stars = Math.max(0, Math.floor(sim.state.match3.stars ?? 0)) + starsEarned;
    sim.state.match3.totalStarsEarned =
      Math.max(0, Math.floor(sim.state.match3.totalStarsEarned ?? 0)) + starsEarned;
  }

  sim.state.galleons += sickleEarned;
  sim.state.finance.harvestRevenue += sickleEarned;
  // Chặn vượt trần XP nông trại: giống Match-3 & Đại Sảnh, truyền countTowardLevel=false
  sim.addXp(xpEarned, { countTowardLevel: false });
  sim.addHarvestFeastPoints(isFirstClear ? 8 : 3);
  if (isFirstClear || isPeakStageReplay) {
    sim.state.stats.minigamesWon = Math.max(0, Math.floor(sim.state.stats.minigamesWon ?? 0)) + 1;
  }

  // Apply game-specific Farm Specialty & construction reduction on first clears only (blocks Stage-1 infinite farming).
  let specialtySummaryVi = 'Ôn màn (thưởng Sickle ôn tập)';
  let buildReducedSec = 0;
  if (isFirstClear) {
    specialtySummaryVi = applyBonusArcadeFarmSpecialty(sim, gameId, rec.winsCount, now);
    const rawReduceSec = isBoss
      ? 900
      : Math.min(900, 600 + Math.min(300, Math.floor(combo / 3) * 60));
    const buildReduction = sim.applyConstructionReductionFromGameplay(rawReduceSec, meta.titleVi);
    buildReducedSec = buildReduction.reducedSec;
  }

  if (!suppressCompetitive && (isFirstClear || isPeakStageReplay)) {
    recordWeeklyDerbyProgress(sim, 'minigame_win', 1, now);
  }

  let leaderboardRankUp: LeaderboardRankChange | undefined;
  if (!suppressCompetitive) {
    const nextClearedStage = Math.min(gameMaxStage, Math.max(prevBestStage, stage));
    rec.highestVerifiedStage = nextClearedStage;
    const sessionPts = Math.max(950 + stage * 80, score);
    leaderboardRankUp = recordMinigameSessionResult(sim.state, gameId, {
      previousClearedStage: prevBestStage,
      clearedStage: nextClearedStage,
      playedStage: stage,
      sessionScore: sessionPts,
      efficiency: combo > 0 ? combo : undefined,
      streak: Math.max(1, combo),
      previousRankOverride: prevLbRank,
      nowMs: now,
    });
    // Chỉ cộng lượt chơi khi vượt màn mới hoặc ôn màn đỉnh (777 / 7777 — chặn spam Màn 1 lấy mốc 5 ván Cúp 4 Nhà)
    if (isFirstClear || isPeakStageReplay) {
      const plays = (sim.state.minigamePlays ??= {});
      const prevPlays =
        typeof plays[gameId] === 'number' && Number.isFinite(plays[gameId])
          ? Math.max(0, Math.floor(plays[gameId]!))
          : Math.max(0, rec.winsCount - 1);
      plays[gameId] = prevPlays + 1;
    }
  }

  sim.audio.playLevelUp?.();
  if (starsEarned > 0) sim.onRewardFly?.('stars', starsEarned);
  if (sickleEarned > 0) sim.onRewardFly?.('galleons', sickleEarned);
  if (xpEarned > 0) sim.onRewardFly?.('xp', xpEarned);

  sim.saveToStorage();
  if (!suppressCompetitive && (isFirstClear || isPeakStageReplay)) {
    void submitPlayerCloudLeaderboardEntry(sim.state, gameId);
  }
  sim.onUiChange?.();

  const buildNote = buildReducedSec > 0 ? ` · ⏳ −${formatDurationCompactVi(buildReducedSec)}` : '';
  const starTag = starsEarned > 0 ? `+${starsEarned} 🌟 · ` : '';
  const msg = `${meta.icon} ${meta.titleVi}: ${starTag}+${sickleEarned} Sickle · +${xpEarned} ⭐ · ${specialtySummaryVi}${buildNote}`;

  return {
    ok: true,
    gameId,
    isFirstClear,
    starsEarned,
    sickleEarned,
    xpEarned,
    buildReducedSec,
    specialtySummaryVi,
    msg,
    record: rec,
    stage,
    score,
    combo,
    runId: effectiveRunId,
    ...(rawElapsedMs !== undefined ? { elapsedMs: rawElapsedMs } : {}),
    proofDigest,
    leaderboardRankUp,
  };
}

/**
 * Packages a compact, proof-signed leaderboard & House Cup submission payload for a verified Bonus Arcade victory.
 * Marks `houseCupEligible: true` for verified normal runs and returns `null` for
 * failed, tampered, sandbox/tainted, headmaster preview, or neighbor-visit runs.
 */
export function createBonusArcadeOverallSubmission(
  sim: ParkSimulation,
  gameId: BonusArcadeGameId,
  outcome: BonusArcadeVictoryOutcome,
  meta?: {
    stage?: number;
    score?: number;
    combo?: number;
    runId?: string;
    elapsedMs?: number;
  }
): BonusArcadeOverallSubmission | null {
  if (!isBonusArcadeGameId(gameId)) return null;
  if (!outcome || !outcome.ok || outcome.gameId !== gameId) return null;
  if (
    sim.isVisitingNeighbor ||
    sim.isHeadmasterPreview ||
    sim.state.sandboxMode ||
    sim.state.sandboxTainted
  ) {
    return null;
  }

  const bonus = ensureBonusArcadeState(sim.state);
  const rec = outcome.record ?? bonus[gameId];
  const stage =
    typeof outcome.stage === 'number' && Number.isFinite(outcome.stage)
      ? Math.floor(outcome.stage)
      : typeof meta?.stage === 'number' && Number.isFinite(meta.stage)
        ? Math.floor(meta.stage)
        : Math.max(1, rec.unlockedStage - 1);
  const score =
    typeof outcome.score === 'number' && Number.isFinite(outcome.score)
      ? Math.floor(outcome.score)
      : typeof meta?.score === 'number' && Number.isFinite(meta.score)
        ? Math.floor(meta.score)
        : rec.bestScore;
  const combo =
    typeof outcome.combo === 'number' && Number.isFinite(outcome.combo)
      ? Math.floor(outcome.combo)
      : typeof meta?.combo === 'number' && Number.isFinite(meta.combo)
        ? Math.floor(meta.combo)
        : rec.bestCombo;
  const runId = (
    typeof outcome.runId === 'string' && outcome.runId.trim()
      ? outcome.runId
      : typeof meta?.runId === 'string'
        ? meta.runId
        : ''
  )
    .trim()
    .slice(0, 120);
  const proofDigest = typeof outcome.proofDigest === 'string' ? outcome.proofDigest.trim() : '';
  const elapsedMs =
    outcome.elapsedMs !== undefined
      ? outcome.elapsedMs
      : meta?.elapsedMs !== undefined
        ? meta.elapsedMs
        : undefined;

  const verification = verifyBonusArcadeRunProof({
    gameId,
    stage,
    score,
    combo,
    runId,
    proofDigest,
    ...(elapsedMs !== undefined ? { elapsedMs } : {}),
  });
  if (!verification.ok) {
    return null;
  }

  return {
    gameId,
    stage,
    score,
    combo,
    bestScore: clampInt(rec.bestScore, 0, BONUS_ARCADE_MAX_SINGLE_RUN_SCORE, 0),
    unlockedStage: clampInt(rec.unlockedStage, 1, BONUS_ARCADE_MAX_STAGE, 1),
    winsCount: clampInt(rec.winsCount, 0, 99999, 0),
    runId,
    proofDigest,
    ...(elapsedMs !== undefined ? { elapsedMs: Math.floor(elapsedMs) } : {}),
    houseCupEligible: true,
  };
}

export function resolveBonusArcadeMollySupply(
  sim: ParkSimulation,
  gameId: BonusArcadeGameId
): ResolvedBonusMollySupply {
  const meta = BONUS_ARCADE_META[gameId];
  const primaryMeta = getFarmItemMeta(meta.primarySupplyItemId);
  const fallbackMeta = getFarmItemMeta(meta.fallbackSupplyItemId);

  if (sim.state.sandboxMode) {
    return {
      ready: true,
      itemId: meta.primarySupplyItemId,
      itemNameVi: primaryMeta.name,
      itemEmoji: primaryMeta.emoji,
      qtyNeeded: 1,
      haveQty: 99,
      isPrimary: true,
      boostKind: meta.mollyBoostKind,
      titleVi: meta.mollyBoostTitleVi,
      descVi: meta.mollyBoostDescVi,
    };
  }

  const primaryHave = sim.getFarmItemCount(meta.primarySupplyItemId);
  if (primaryHave >= 1) {
    return {
      ready: true,
      itemId: meta.primarySupplyItemId,
      itemNameVi: primaryMeta.name,
      itemEmoji: primaryMeta.emoji,
      qtyNeeded: 1,
      haveQty: primaryHave,
      isPrimary: true,
      boostKind: meta.mollyBoostKind,
      titleVi: meta.mollyBoostTitleVi,
      descVi: meta.mollyBoostDescVi,
    };
  }

  const fallbackHave = sim.getFarmItemCount(meta.fallbackSupplyItemId);
  if (fallbackHave >= meta.fallbackQty) {
    return {
      ready: true,
      itemId: meta.fallbackSupplyItemId,
      itemNameVi: fallbackMeta.name,
      itemEmoji: fallbackMeta.emoji,
      qtyNeeded: meta.fallbackQty,
      haveQty: fallbackHave,
      isPrimary: false,
      boostKind: meta.mollyBoostKind,
      titleVi: meta.mollyBoostTitleVi,
      descVi: meta.mollyBoostDescVi,
    };
  }

  return {
    ready: false,
    itemId: meta.primarySupplyItemId,
    itemNameVi: primaryMeta.name,
    itemEmoji: primaryMeta.emoji,
    qtyNeeded: 1,
    haveQty: primaryHave,
    isPrimary: true,
    boostKind: meta.mollyBoostKind,
    titleVi: meta.mollyBoostTitleVi,
    descVi: meta.mollyBoostDescVi,
  };
}

export function consumeBonusArcadeMollySupply(
  sim: ParkSimulation,
  gameId: BonusArcadeGameId
): { ok: boolean; msg: string; boostKind?: BonusArcadeMollyBoostKind; remaining: number } {
  if (sim.isVisitingNeighbor) {
    return {
      ok: false,
      msg: 'Hãy về trang trại nhà để dùng Hộp Tiếp Tế Bà Molly!',
      remaining: 0,
    };
  }

  const meta = BONUS_ARCADE_META[gameId];
  const supply = resolveBonusArcadeMollySupply(sim, gameId);
  if (!supply.ready) {
    const fbMeta = getFarmItemMeta(meta.fallbackSupplyItemId);
    return {
      ok: false,
      msg: `Cần 1 ${supply.itemEmoji} ${supply.itemNameVi} hoặc ${meta.fallbackQty} ${fbMeta.emoji} ${fbMeta.name} trong Kho Đỏ để dùng ${supply.titleVi}!`,
      remaining: supply.haveQty,
    };
  }

  if (!sim.state.sandboxMode) {
    sim.consumeFarmItemFromBarn(supply.itemId, supply.qtyNeeded);
  }
  recordWeeklyDerbyProgress(sim, 'molly_supply', 1);
  sim.audio.playSpell?.();
  sim.saveToStorage();
  sim.onUiChange?.();

  const remaining = sim.state.sandboxMode ? 99 : sim.getFarmItemCount(supply.itemId);
  return {
    ok: true,
    msg: `${supply.itemEmoji} Hộp Tiếp Tế Bà Molly (${supply.titleVi}): ${supply.descVi}`,
    boostKind: supply.boostKind,
    remaining,
  };
}
