// Transaction / Undo-Redo cho Build Mode (P0.3 — stroke-based, session-only).
//
// Thiết kế: mỗi "stroke" (1 lần chạm + kéo trên canvas) là 1 bước undo. Trước
// stroke bắt đầu, snapshot các field mà build/move/remove/brush có thể chạm tới.
// Không persist vào save schema (không thêm field lên GameState) — undo/redo chỉ
// sống trong phiên hiện tại, khớp yêu cầu "không đổi save cũ".
//
// Các mutation (worldPlaceItem / worldMoveBuilding / worldRemoveAtTile / farm brush)
// được gọi trong khi sim.suppressPerActionSave = true để gộp N lần saveToStorage +
// onUiChange (mà từng action đơn lẻ gọi bên trong) xuống đúng 1 lần commit ở cuối
// stroke — tránh serialize bản lưu + refresh DOM gây GC stutter khi kéo brush.

import type { Match3BoosterId, PlacedBuilding, QuestDef, TileOverrideData } from '../types/game';
import type { ParkSimulation } from './simulation';

type QuestBucketKey = 'dailyQuests' | 'owlQuests' | 'gardenQuests';

interface QuestProgressSnap {
  progress: number;
  completed: boolean;
  claimed: boolean;
}

interface BuildQuestSnapshots {
  buckets: Record<QuestBucketKey, Record<string, QuestProgressSnap>>;
  storyQuestProgress: Record<string, number>;
  storyClaimedIds: string[];
}

function captureQuestSnapshots(sim: ParkSimulation): BuildQuestSnapshots {
  const captureBucket = (list: QuestDef[] | undefined): Record<string, QuestProgressSnap> => {
    const out: Record<string, QuestProgressSnap> = {};
    if (!Array.isArray(list)) return out;
    for (const q of list) {
      out[q.id] = {
        progress: q.progress,
        completed: q.completed,
        claimed: q.claimed,
      };
    }
    return out;
  };
  return {
    buckets: {
      dailyQuests: captureBucket(sim.state.dailyQuests),
      owlQuests: captureBucket(sim.state.owlQuests),
      gardenQuests: captureBucket(sim.state.gardenQuests),
    },
    storyQuestProgress: { ...(sim.state.storyQuestProgress ?? {}) },
    storyClaimedIds: [...(sim.state.storyClaimedIds ?? [])],
  };
}

export interface BuildSnapshotState {
  galleons: number;
  xp: number;
  level?: number;
  farmChestXp?: number;
  farmHarvestChestsTotal?: number;
  puzzleLevelWinsProgress?: number;
  levelUpTrialCompletedLevel?: number;
  timeSand?: number;
  match3Boosters?: Partial<Record<Match3BoosterId, number>>;
  pathsPlaced?: number;
  questSnapshots?: BuildQuestSnapshots;
  stars: number;
  buildings: PlacedBuilding[];
  tileOverrides: Record<string, TileOverrideData>;
  stashedDecorInventory?: Record<string, number>;
  stashedDecorStars?: Record<string, number[]>;
  stashedDecorPaidSickle?: Record<string, number[]>;
}

export interface BuildSnapshot extends BuildSnapshotState {
  after?: BuildSnapshotState;
}

const MAX_BUILD_UNDO = 30;

export function buildTxnCapture(sim: ParkSimulation): BuildSnapshot {
  return {
    galleons: sim.state.galleons,
    xp: sim.state.xp,
    level: sim.state.level,
    farmChestXp: sim.state.farmChestXp ?? 0,
    farmHarvestChestsTotal: sim.state.farmHarvestChestsTotal ?? 0,
    puzzleLevelWinsProgress: sim.state.puzzleLevelWinsProgress ?? 0,
    levelUpTrialCompletedLevel: sim.state.levelUpTrialCompletedLevel ?? 1,
    timeSand: sim.state.timeSand ?? 0,
    match3Boosters: sim.state.match3?.boosters
      ? structuredClone(sim.state.match3.boosters)
      : undefined,
    pathsPlaced: sim.state.stats?.pathsPlaced ?? 0,
    questSnapshots: captureQuestSnapshots(sim),
    stars: sim.state.match3?.stars ?? 0,
    buildings: structuredClone(sim.state.buildings),
    tileOverrides: structuredClone(sim.state.tileOverrides),
    stashedDecorInventory: sim.state.stashedDecorInventory
      ? structuredClone(sim.state.stashedDecorInventory)
      : undefined,
    stashedDecorStars: sim.state.stashedDecorStars
      ? structuredClone(sim.state.stashedDecorStars)
      : undefined,
    stashedDecorPaidSickle: sim.state.stashedDecorPaidSickle
      ? structuredClone(sim.state.stashedDecorPaidSickle)
      : undefined,
  };
}

function hasActiveFarmWork(b: PlacedBuilding): boolean {
  return Boolean(
    b.cropId ||
      b.pastureAnimalId ||
      (b.workshopQueue && b.workshopQueue.length > 0) ||
      (b.readyFarmGoods && b.readyFarmGoods.length > 0)
  );
}

function buildTxnApplyTransition(
  sim: ParkSimulation,
  fromSnap: Omit<BuildSnapshot, 'after'>,
  toSnap: Omit<BuildSnapshot, 'after'>
): boolean {
  const deltaSickles = toSnap.galleons - fromSnap.galleons;
  const deltaStars = toSnap.stars - fromSnap.stars;
  const deltaXp = toSnap.xp - fromSnap.xp;
  const deltaLevel = (toSnap.level ?? sim.state.level) - (fromSnap.level ?? sim.state.level);
  const deltaTimeSand = (toSnap.timeSand ?? 0) - (fromSnap.timeSand ?? 0);
  const deltaChests =
    (toSnap.farmHarvestChestsTotal ?? 0) - (fromSnap.farmHarvestChestsTotal ?? 0);
  const deltaChestXp = (toSnap.farmChestXp ?? 0) - (fromSnap.farmChestXp ?? 0);
  const deltaLevelProg =
    (toSnap.puzzleLevelWinsProgress ?? 0) - (fromSnap.puzzleLevelWinsProgress ?? 0);
  const deltaPathsPlaced = (toSnap.pathsPlaced ?? 0) - (fromSnap.pathsPlaced ?? 0);

  const curStars = sim.state.match3?.stars ?? 0;
  const curTimeSand = sim.state.timeSand ?? 0;
  const curLevelProg = sim.state.puzzleLevelWinsProgress ?? 0;
  const curChestXp = sim.state.farmChestXp ?? 0;
  if (
    sim.state.galleons + deltaSickles < 0 ||
    curStars + deltaStars < 0 ||
    curTimeSand + deltaTimeSand < 0 ||
    (deltaLevel === 0 && curLevelProg + deltaLevelProg < 0) ||
    (deltaChests === 0 && curChestXp + deltaChestXp < 0)
  ) {
    return false;
  }

  // Verify booster deltas will not go negative (prevents spending free chest boosters then undoing)
  const boosterKeys: Match3BoosterId[] = [
    'reparo_hammer',
    'row_col_cannon',
    'alohomora_shuffle',
  ];
  if (sim.state.match3?.boosters && (fromSnap.match3Boosters || toSnap.match3Boosters)) {
    for (const bk of boosterKeys) {
      const dB = (toSnap.match3Boosters?.[bk] ?? 0) - (fromSnap.match3Boosters?.[bk] ?? 0);
      if ((sim.state.match3.boosters[bk] ?? 0) + dB < 0) {
        return false;
      }
    }
  }

  // Verify no quest whose progress was boosted during this stroke has since been claimed
  const questBuckets: QuestBucketKey[] = ['dailyQuests', 'owlQuests', 'gardenQuests'];
  const questDeltas: Array<{ bucket: QuestBucketKey; id: string; delta: number }> = [];
  const storyDeltas: Array<{ id: string; delta: number }> = [];
  if (fromSnap.questSnapshots && toSnap.questSnapshots) {
    for (const bucket of questBuckets) {
      const fMap = fromSnap.questSnapshots.buckets[bucket];
      const tMap = toSnap.questSnapshots.buckets[bucket];
      const liveList = sim.state[bucket];
      if (!Array.isArray(liveList)) continue;
      for (const q of liveList) {
        const fQ = fMap[q.id];
        const tQ = tMap[q.id];
        if (!fQ || !tQ) continue;
        const dq = tQ.progress - fQ.progress;
        if (dq === 0) continue;
        // If reversing progress (dq < 0) on a quest already claimed since the stroke, refuse undo to stop reward farming
        if (dq < 0 && q.claimed && !tQ.claimed) {
          return false;
        }
        questDeltas.push({ bucket, id: q.id, delta: dq });
      }
    }
    const fStory = fromSnap.questSnapshots.storyQuestProgress;
    const tStory = toSnap.questSnapshots.storyQuestProgress;
    const storyKeys = new Set([...Object.keys(fStory), ...Object.keys(tStory)]);
    for (const sid of storyKeys) {
      const ds = (tStory[sid] ?? 0) - (fStory[sid] ?? 0);
      if (ds === 0) continue;
      if (
        ds < 0 &&
        sim.state.storyClaimedIds?.includes(sid) &&
        !toSnap.questSnapshots.storyClaimedIds.includes(sid)
      ) {
        return false;
      }
      storyDeltas.push({ id: sid, delta: ds });
    }
  }

  const fromByUid = new Map(fromSnap.buildings.map((b) => [b.uid, b]));
  const toByUid = new Map(toSnap.buildings.map((b) => [b.uid, b]));
  const liveByUid = new Map(sim.state.buildings.map((b) => [b.uid, b]));

  // Refuse undoing/removing OR overwriting a building that subsequently gained active farm work or star upgrades
  for (const [uid, fromB] of fromByUid) {
    const toB = toByUid.get(uid);
    const liveB = liveByUid.get(uid);
    if (!toB) {
      if (!liveB) return false;
      if (!hasActiveFarmWork(fromB) && hasActiveFarmWork(liveB)) {
        return false;
      }
    } else if (liveB && JSON.stringify(fromB) !== JSON.stringify(toB)) {
      if (!hasActiveFarmWork(fromB) && hasActiveFarmWork(liveB)) {
        return false;
      }
      if ((liveB.stars ?? 1) !== (fromB.stars ?? 1)) {
        return false;
      }
    }
  }

  sim.state.galleons = Math.max(0, sim.state.galleons + deltaSickles);
  if (deltaSickles > 0 && !sim.state.sandboxMode) {
    sim.pendingDemolishRefundSickles += deltaSickles;
  }
  sim.state.xp = Math.max(0, sim.state.xp + deltaXp);
  if (deltaLevel !== 0) {
    sim.state.level = Math.max(1, sim.state.level + deltaLevel);
    if (
      typeof toSnap.levelUpTrialCompletedLevel === 'number' &&
      typeof fromSnap.levelUpTrialCompletedLevel === 'number' &&
      toSnap.levelUpTrialCompletedLevel !== fromSnap.levelUpTrialCompletedLevel
    ) {
      sim.state.levelUpTrialCompletedLevel = Math.max(
        1,
        Math.min(
          sim.state.level,
          (sim.state.levelUpTrialCompletedLevel ?? 1) +
            (toSnap.levelUpTrialCompletedLevel - fromSnap.levelUpTrialCompletedLevel)
        )
      );
    }
  }
  if (deltaTimeSand !== 0) {
    sim.state.timeSand = Math.max(0, curTimeSand + deltaTimeSand);
  }
  if (deltaChests !== 0) {
    sim.state.farmHarvestChestsTotal = Math.max(
      0,
      (sim.state.farmHarvestChestsTotal ?? 0) + deltaChests
    );
  }
  if (deltaChestXp !== 0) {
    sim.state.farmChestXp = Math.max(0, (sim.state.farmChestXp ?? 0) + deltaChestXp);
  }
  if (deltaLevelProg !== 0) {
    sim.state.puzzleLevelWinsProgress = Math.max(
      0,
      (sim.state.puzzleLevelWinsProgress ?? 0) + deltaLevelProg
    );
  }
  if (deltaPathsPlaced !== 0 && sim.state.stats) {
    sim.state.stats.pathsPlaced = Math.max(0, sim.state.stats.pathsPlaced + deltaPathsPlaced);
  }
  if (sim.state.match3) {
    sim.state.match3.stars = Math.max(0, curStars + deltaStars);
    if (sim.state.match3.boosters && (fromSnap.match3Boosters || toSnap.match3Boosters)) {
      for (const bk of boosterKeys) {
        const dB = (toSnap.match3Boosters?.[bk] ?? 0) - (fromSnap.match3Boosters?.[bk] ?? 0);
        if (dB !== 0) {
          sim.state.match3.boosters[bk] = Math.max(0, (sim.state.match3.boosters[bk] ?? 0) + dB);
        }
      }
    }
  }
  for (const qd of questDeltas) {
    const liveList = sim.state[qd.bucket];
    const targetQ = liveList?.find((q) => q.id === qd.id);
    if (!targetQ || targetQ.claimed) continue;
    targetQ.progress = Math.max(0, Math.min(targetQ.targetAmount, targetQ.progress + qd.delta));
    targetQ.completed = targetQ.progress >= targetQ.targetAmount;
  }
  if (storyDeltas.length > 0 && sim.state.storyQuestProgress) {
    for (const sd of storyDeltas) {
      if (sim.state.storyClaimedIds?.includes(sd.id)) continue;
      const nextVal = Math.max(0, (sim.state.storyQuestProgress[sd.id] ?? 0) + sd.delta);
      if (nextVal > 0) sim.state.storyQuestProgress[sd.id] = nextVal;
      else delete sim.state.storyQuestProgress[sd.id];
    }
  }

  // Apply per-building diff while preserving unrelated live buildings (e.g. crops planted on other plots)
  const nextBuildings: PlacedBuilding[] = [];
  const handledUids = new Set<string>();
  for (const liveB of sim.state.buildings) {
    const inFrom = fromByUid.get(liveB.uid);
    const inTo = toByUid.get(liveB.uid);
    if (inFrom && !inTo) {
      handledUids.add(liveB.uid);
      continue; // removed in this transition
    }
    if (inFrom && inTo) {
      handledUids.add(liveB.uid);
      const changedInStroke = JSON.stringify(inFrom) !== JSON.stringify(inTo);
      nextBuildings.push(changedInStroke ? structuredClone(inTo) : liveB);
      continue;
    }
    nextBuildings.push(liveB);
  }
  for (const toB of toSnap.buildings) {
    if (!handledUids.has(toB.uid) && !liveByUid.has(toB.uid)) {
      nextBuildings.push(structuredClone(toB));
    }
  }
  sim.state.buildings = nextBuildings;

  // Apply per-tile override diff only for tiles touched by this stroke
  const allTileKeys = new Set([
    ...Object.keys(fromSnap.tileOverrides),
    ...Object.keys(toSnap.tileOverrides),
  ]);
  for (const key of allTileKeys) {
    const fVal = fromSnap.tileOverrides[key];
    const tVal = toSnap.tileOverrides[key];
    if (JSON.stringify(fVal) === JSON.stringify(tVal)) continue;
    if (tVal === undefined) {
      delete sim.state.tileOverrides[key];
    } else {
      sim.state.tileOverrides[key] = structuredClone(tVal);
    }
  }

  // Apply stashed decor inventory deltas
  if (fromSnap.stashedDecorInventory || toSnap.stashedDecorInventory) {
    const fInv = fromSnap.stashedDecorInventory ?? {};
    const tInv = toSnap.stashedDecorInventory ?? {};
    const curInv = { ...(sim.state.stashedDecorInventory ?? {}) };
    const invKeys = new Set([...Object.keys(fInv), ...Object.keys(tInv)]);
    for (const k of invKeys) {
      const diff = (tInv[k] ?? 0) - (fInv[k] ?? 0);
      if (diff !== 0) {
        const nextQty = Math.max(0, (curInv[k] ?? 0) + diff);
        if (nextQty > 0) curInv[k] = nextQty;
        else delete curInv[k];
      }
    }
    sim.state.stashedDecorInventory = Object.keys(curInv).length > 0 ? curInv : undefined;
  }
  if (fromSnap.stashedDecorStars || toSnap.stashedDecorStars) {
    const fStars = fromSnap.stashedDecorStars ?? {};
    const tStars = toSnap.stashedDecorStars ?? {};
    const curStarsMap: Record<string, number[]> = {};
    for (const [k, arr] of Object.entries(sim.state.stashedDecorStars ?? {})) {
      if (Array.isArray(arr)) curStarsMap[k] = [...arr];
    }
    const starKeys = new Set([...Object.keys(fStars), ...Object.keys(tStars)]);
    for (const k of starKeys) {
      const fArr = fStars[k] ?? [];
      const tArr = tStars[k] ?? [];
      if (JSON.stringify(fArr) === JSON.stringify(tArr)) continue;
      if (tArr.length > fArr.length) {
        curStarsMap[k] = [...(curStarsMap[k] ?? []), ...tArr.slice(fArr.length)];
      } else if (tArr.length < fArr.length) {
        const dropCount = fArr.length - tArr.length;
        const nextArr = [...(curStarsMap[k] ?? [])];
        nextArr.splice(Math.max(0, nextArr.length - dropCount), dropCount);
        if (nextArr.length > 0) curStarsMap[k] = nextArr;
        else delete curStarsMap[k];
      }
    }
    sim.state.stashedDecorStars = Object.keys(curStarsMap).length > 0 ? curStarsMap : undefined;
  }
  if (fromSnap.stashedDecorPaidSickle || toSnap.stashedDecorPaidSickle) {
    const fPaid = fromSnap.stashedDecorPaidSickle ?? {};
    const tPaid = toSnap.stashedDecorPaidSickle ?? {};
    const curPaidMap: Record<string, number[]> = {};
    for (const [k, arr] of Object.entries(sim.state.stashedDecorPaidSickle ?? {})) {
      if (Array.isArray(arr)) curPaidMap[k] = [...arr];
    }
    const paidKeys = new Set([...Object.keys(fPaid), ...Object.keys(tPaid)]);
    for (const k of paidKeys) {
      const fArr = fPaid[k] ?? [];
      const tArr = tPaid[k] ?? [];
      if (JSON.stringify(fArr) === JSON.stringify(tArr)) continue;
      if (tArr.length > fArr.length) {
        curPaidMap[k] = [...(curPaidMap[k] ?? []), ...tArr.slice(fArr.length)];
      } else if (tArr.length < fArr.length) {
        const dropCount = fArr.length - tArr.length;
        const nextArr = [...(curPaidMap[k] ?? [])];
        nextArr.splice(Math.max(0, nextArr.length - dropCount), dropCount);
        if (nextArr.length > 0) curPaidMap[k] = nextArr;
        else delete curPaidMap[k];
      }
    }
    sim.state.stashedDecorPaidSickle = Object.keys(curPaidMap).length > 0 ? curPaidMap : undefined;
  }

  sim.rideQueues.clear();
  sim.rideQueueTailSpot.clear();
  sim.rebuildGrid();
  sim.syncStaffEntities();
  sim.syncValleyVillagers();
  return true;
}

function buildTxnRestoreImmediate(sim: ParkSimulation, s: BuildSnapshot): void {
  const refundSickles = s.galleons - sim.state.galleons;
  sim.state.galleons = s.galleons;
  if (refundSickles > 0 && !sim.state.sandboxMode) {
    sim.pendingDemolishRefundSickles += refundSickles;
  }
  sim.state.xp = s.xp;
  if (typeof s.level === 'number') {
    sim.state.level = s.level;
  }
  if (typeof s.farmChestXp === 'number') {
    sim.state.farmChestXp = s.farmChestXp;
  }
  if (typeof s.farmHarvestChestsTotal === 'number') {
    sim.state.farmHarvestChestsTotal = s.farmHarvestChestsTotal;
  }
  if (typeof s.puzzleLevelWinsProgress === 'number') {
    sim.state.puzzleLevelWinsProgress = s.puzzleLevelWinsProgress;
  }
  if (typeof s.levelUpTrialCompletedLevel === 'number') {
    sim.state.levelUpTrialCompletedLevel = s.levelUpTrialCompletedLevel;
  }
  if (typeof s.timeSand === 'number') {
    sim.state.timeSand = s.timeSand;
  }
  if (typeof s.pathsPlaced === 'number' && sim.state.stats) {
    sim.state.stats.pathsPlaced = s.pathsPlaced;
  }
  if (sim.state.match3) {
    sim.state.match3.stars = s.stars;
    if (s.match3Boosters) {
      sim.state.match3.boosters = {
        ...sim.state.match3.boosters,
        ...structuredClone(s.match3Boosters),
      };
    }
  }
  if (s.questSnapshots) {
    const questBuckets: QuestBucketKey[] = ['dailyQuests', 'owlQuests', 'gardenQuests'];
    for (const bucket of questBuckets) {
      const snapMap = s.questSnapshots.buckets[bucket];
      const liveList = sim.state[bucket];
      if (!Array.isArray(liveList)) continue;
      for (const q of liveList) {
        const qSnap = snapMap[q.id];
        if (!qSnap) continue;
        q.progress = qSnap.progress;
        q.completed = qSnap.completed;
        q.claimed = qSnap.claimed;
      }
    }
    sim.state.storyQuestProgress = { ...s.questSnapshots.storyQuestProgress };
    sim.state.storyClaimedIds = [...s.questSnapshots.storyClaimedIds];
  }
  sim.state.buildings = structuredClone(s.buildings);
  sim.state.tileOverrides = structuredClone(s.tileOverrides);
  sim.state.stashedDecorInventory = s.stashedDecorInventory
    ? structuredClone(s.stashedDecorInventory)
    : undefined;
  sim.state.stashedDecorStars = s.stashedDecorStars
    ? structuredClone(s.stashedDecorStars)
    : undefined;
  sim.state.stashedDecorPaidSickle = s.stashedDecorPaidSickle
    ? structuredClone(s.stashedDecorPaidSickle)
    : undefined;
  sim.rideQueues.clear();
  sim.rideQueueTailSpot.clear();
  sim.rebuildGrid();
  sim.syncStaffEntities();
  sim.syncValleyVillagers();
}

/** Bắt đầu một stroke build: chụp snapshot + bật guard gộp save/UI. Idempotent. */
export function buildTxnBeginStroke(sim: ParkSimulation): void {
  if (sim.isVisitingNeighbor) return;
  if (sim.pendingBuildStroke) return; // đang giữa stroke — giữ snapshot gốc.
  sim.pendingBuildStroke = buildTxnCapture(sim);
  sim.buildStrokeMutated = false;
  sim.suppressPerActionSave = true;
  // Gộp N lần refresh DOM (onUiChange) trong 1 stroke kéo brush xuống 1 lần commit
  // ở cuối stroke — tránh refreshAll() 40 lần liên tiếp gây GC stutter.
  sim.buildStrokeOnUiChangeBackup = sim.onUiChange;
  sim.onUiChange = null;
}

/** Đánh dấu stroke có thay đổi (gọi từ mỗi lần place/move/remove thành công). */
export function buildTxnNoteMutation(sim: ParkSimulation): void {
  sim.buildStrokeMutated = true;
}

/** Kết thúc stroke: push undo nếu có mutated, khôi phục onUiChange + commit save/UI 1 lần. */
export function buildTxnCommitStroke(sim: ParkSimulation): void {
  // Khôi phục onUiChange đã bị chặn trong stroke (nếu beginStroke có chạy).
  if (sim.buildStrokeOnUiChangeBackup !== undefined) {
    sim.onUiChange = sim.buildStrokeOnUiChangeBackup;
    sim.buildStrokeOnUiChangeBackup = undefined;
  }
  if (!sim.pendingBuildStroke) {
    sim.suppressPerActionSave = false;
    return;
  }
  const mutated = sim.buildStrokeMutated;
  if (mutated && !sim.isVisitingNeighbor) {
    const afterSnap = buildTxnCapture(sim);
    sim.pendingBuildStroke.after = {
      galleons: afterSnap.galleons,
      xp: afterSnap.xp,
      level: afterSnap.level ?? sim.state.level,
      farmChestXp: afterSnap.farmChestXp,
      farmHarvestChestsTotal: afterSnap.farmHarvestChestsTotal,
      puzzleLevelWinsProgress: afterSnap.puzzleLevelWinsProgress,
      levelUpTrialCompletedLevel: afterSnap.levelUpTrialCompletedLevel,
      timeSand: afterSnap.timeSand,
      match3Boosters: afterSnap.match3Boosters,
      pathsPlaced: afterSnap.pathsPlaced,
      questSnapshots: afterSnap.questSnapshots,
      stars: afterSnap.stars,
      buildings: afterSnap.buildings,
      tileOverrides: afterSnap.tileOverrides,
      stashedDecorInventory: afterSnap.stashedDecorInventory,
      stashedDecorStars: afterSnap.stashedDecorStars,
      stashedDecorPaidSickle: afterSnap.stashedDecorPaidSickle,
    };
    sim.buildUndoStack.push(sim.pendingBuildStroke);
    if (sim.buildUndoStack.length > MAX_BUILD_UNDO) sim.buildUndoStack.shift();
    sim.buildRedoStack.length = 0;
  }
  sim.pendingBuildStroke = null;
  sim.buildStrokeMutated = false;
  sim.suppressPerActionSave = false;
  if (mutated) {
    sim.saveToStorage();
    sim.onUiChange?.();
  }
}

/**
 * Hủy stroke đang mở (người chơi Esc / pointercancel giữa brush): hoàn tác các
 * thay đổi đã xảy ra trong stroke về đúng snapshot mở đầu, KHÔNG ghi thêm undo step —
 * khớp yêu cầu "brush cancel chỉ undo thao tác của stroke đó".
 */
export function buildTxnCancelStroke(sim: ParkSimulation): void {
  if (sim.buildStrokeOnUiChangeBackup !== undefined) {
    sim.onUiChange = sim.buildStrokeOnUiChangeBackup;
    sim.buildStrokeOnUiChangeBackup = undefined;
  }
  sim.suppressPerActionSave = false;
  const snap = sim.pendingBuildStroke;
  sim.pendingBuildStroke = null;
  sim.buildStrokeMutated = false;
  if (!snap) return;
  if (sim.isVisitingNeighbor) return;
  buildTxnRestoreImmediate(sim, snap);
  sim.saveToStorage();
  sim.onUiChange?.();
}

export function buildTxnCanUndo(sim: ParkSimulation): boolean {
  return sim.buildUndoStack.length > 0;
}

export function buildTxnCanRedo(sim: ParkSimulation): boolean {
  return sim.buildRedoStack.length > 0;
}

export function buildTxnUndo(sim: ParkSimulation): boolean {
  if (sim.isVisitingNeighbor) return false;
  const snap = sim.buildUndoStack.at(-1);
  if (!snap) return false;
  const fromState = snap.after ?? buildTxnCapture(sim);
  if (!buildTxnApplyTransition(sim, fromState, snap)) {
    return false;
  }
  sim.buildUndoStack.pop();
  sim.buildRedoStack.push({
    ...snap,
    after: fromState,
  });
  sim.saveToStorage();
  sim.onUiChange?.();
  return true;
}

export function buildTxnRedo(sim: ParkSimulation): boolean {
  if (sim.isVisitingNeighbor) return false;
  const snap = sim.buildRedoStack.at(-1);
  if (!snap || !snap.after) return false;
  if (!buildTxnApplyTransition(sim, snap, snap.after)) {
    return false;
  }
  sim.buildRedoStack.pop();
  sim.buildUndoStack.push(snap);
  sim.saveToStorage();
  sim.onUiChange?.();
  return true;
}
