// Per-mode session persistence & engine lifecycle hydration for Đại Sảnh Khảo Thí.

import {
  CreatureOnetEngine,
  FishShooterEngine,
  JigsawAtlasBakeCache,
  MasterJigsawEngine,
  MinesweeperEngine,
  SudokuPuzzleEngine,
} from '../../sim/puzzleArcadeEngine';
import { ProofOfPlayGameId } from '../../sim/proofOfPlay';
import { ParkSimulation } from '../../sim/simulation';
import { MinigameRescueContext, PuzzleArcadeMode } from '../../types/game';

export interface ArcadeSessionHost {
  readonly sim: ParkSimulation;
  readonly mode: PuzzleArcadeMode;
  readonly rescueContext: MinigameRescueContext | null;
  readonly devJumpReturnStage: { mode: PuzzleArcadeMode; stage: number } | null;
  victoryClaimed: boolean;
  victorySummary: unknown;
  rescueVictoryOutcome: unknown;
  companionCharge: number;
  snackPieUsedThisAttempt: boolean;
  lossStreakResetForStage: boolean;
  sudokuAutoSaveAccumSec: number;
  fishAutoSaveAccumSec: number;
  sudokuEngine: SudokuPuzzleEngine | null;
  minesEngine: MinesweeperEngine | null;
  fishEngine: FishShooterEngine | null;
  onetEngine: CreatureOnetEngine | null;
  jigsawEngine: MasterJigsawEngine | null;
  jigsawBakeCache: JigsawAtlasBakeCache | null;
  jigsawTrayPage: number;
  jigsawTrayScrollLeft: number;
  jigsawFilterScrollLeft: number;
  jigsawTrayCollapsed: boolean;
  getVirtualCanvasSize: () => { w: number; h: number };
  syncFishEngineArena: (virtW: number, virtH: number) => void;
  ensureRestoredPopRecorder: (gameId: ProofOfPlayGameId, stage: number, priorMoves: number) => void;
  resetStageSynergySession: () => void;
}

export function persistArcadeModeSession(
  host: ArcadeSessionHost,
  mode: PuzzleArcadeMode,
  saveToDisk = true
): void {
  if (host.rescueContext || host.devJumpReturnStage) return;
  const pa = host.sim.state.puzzleArcade;
  const extra =
    host.mode === mode
      ? {
          companionCharge: host.companionCharge,
          snackPieUsed: host.snackPieUsedThisAttempt,
        }
      : undefined;

  if (mode === 'sudoku') {
    if (!host.sudokuEngine || host.sudokuEngine.stage !== pa.sudokuStage) return;
    if (host.sudokuEngine.status === 'won' || (host.mode === 'sudoku' && host.victoryClaimed)) {
      if (pa.sudokuSession) {
        pa.sudokuSession = null;
        if (saveToDisk) host.sim.saveToStorage();
      }
      return;
    }
    host.sudokuAutoSaveAccumSec = 0;
    pa.sudokuSession = host.sudokuEngine.exportSession(
      extra ?? {
        companionCharge: pa.sudokuSession?.companionCharge ?? 0,
        snackPieUsed: pa.sudokuSession?.snackPieUsed ?? false,
      }
    );
    if (saveToDisk) host.sim.saveToStorage();
    return;
  }

  if (mode === 'caro') {
    if (!host.minesEngine || host.minesEngine.stage !== pa.caroStage) return;
    if (host.minesEngine.status === 'won' || (host.mode === 'caro' && host.victoryClaimed)) {
      if (pa.minesSession) {
        pa.minesSession = null;
        if (saveToDisk) host.sim.saveToStorage();
      }
      return;
    }
    pa.minesSession = host.minesEngine.exportSession(
      extra ?? {
        companionCharge: pa.minesSession?.companionCharge ?? 0,
        snackPieUsed: pa.minesSession?.snackPieUsed ?? false,
      }
    );
    if (saveToDisk) host.sim.saveToStorage();
    return;
  }

  if (mode === 'chess') {
    if (!host.fishEngine || host.fishEngine.stage !== pa.chessStage) return;
    if (host.fishEngine.status === 'won' || (host.mode === 'chess' && host.victoryClaimed)) {
      if (pa.fishingSession) {
        pa.fishingSession = null;
        if (saveToDisk) host.sim.saveToStorage();
      }
      return;
    }
    host.fishAutoSaveAccumSec = 0;
    pa.fishingSession = host.fishEngine.exportSession(
      extra ?? {
        companionCharge: pa.fishingSession?.companionCharge ?? 0,
        snackPieUsed: pa.fishingSession?.snackPieUsed ?? false,
      }
    );
    if (saveToDisk) host.sim.saveToStorage();
    return;
  }

  if (mode === 'jigsaw') {
    if (!host.jigsawEngine || host.jigsawEngine.stage !== pa.jigsawStage) return;
    if (host.jigsawEngine.status === 'won' || (host.mode === 'jigsaw' && host.victoryClaimed)) {
      if (pa.jigsawSession) {
        pa.jigsawSession = null;
        if (saveToDisk) host.sim.saveToStorage();
      }
      return;
    }
    pa.jigsawSession = host.jigsawEngine.exportSession(
      extra ?? {
        companionCharge: pa.jigsawSession?.companionCharge ?? 0,
        snackPieUsed: pa.jigsawSession?.snackPieUsed ?? false,
      }
    );
    if (saveToDisk) host.sim.saveToStorage();
    return;
  }

  if (!host.onetEngine || host.onetEngine.stage !== pa.blockStage) return;
  if (host.onetEngine.status === 'won' || (host.mode === 'blocks' && host.victoryClaimed)) {
    if (pa.onetSession) {
      pa.onetSession = null;
      if (saveToDisk) host.sim.saveToStorage();
    }
    return;
  }
  pa.onetSession = host.onetEngine.exportSession(
    extra ?? {
      companionCharge: pa.onetSession?.companionCharge ?? 0,
      snackPieUsed: pa.onetSession?.snackPieUsed ?? false,
    }
  );
  if (saveToDisk) host.sim.saveToStorage();
}

export function ensureArcadeEngineForMode(
  host: ArcadeSessionHost,
  mode: PuzzleArcadeMode,
  forceRestart: boolean
): void {
  const pa = host.sim.state.puzzleArcade;
  host.victoryClaimed = false;
  host.victorySummary = null;
  host.rescueVictoryOutcome = null;

  const rescueStage =
    host.rescueContext && host.rescueContext.kind === mode ? host.rescueContext.stage : null;

  if (mode === 'sudoku') {
    const stage = rescueStage ?? pa.sudokuStage ?? 1;
    if (
      forceRestart ||
      !host.sudokuEngine ||
      host.sudokuEngine.stage !== stage ||
      host.sudokuEngine.status === 'won'
    ) {
      if (forceRestart && !rescueStage && pa.sudokuSession) {
        pa.sudokuSession = null;
        host.sim.saveToStorage();
      }
      const nextEngine = new SudokuPuzzleEngine(stage);
      let restored = false;
      if (
        !forceRestart &&
        !rescueStage &&
        pa.sudokuSession &&
        pa.sudokuSession.stage === stage
      ) {
        restored = nextEngine.restoreSession(pa.sudokuSession);
      }
      host.sudokuEngine = nextEngine;
      if (restored && pa.sudokuSession) {
        host.companionCharge = Math.max(0, Math.round(pa.sudokuSession.companionCharge ?? 0));
        host.snackPieUsedThisAttempt = Boolean(pa.sudokuSession.snackPieUsed);
        // Nếu session đã ở trạng thái 'lost', đánh dấu đã ghi nhận thua để tránh mở lại modal tăng minigamePlays vô hạn
        host.lossStreakResetForStage = nextEngine.status === 'lost';
        host.ensureRestoredPopRecorder('sudoku', stage, 3);
      } else {
        host.resetStageSynergySession();
        if (!rescueStage) {
          persistArcadeModeSession(host, 'sudoku', true);
        }
      }
    } else if (!rescueStage && pa.sudokuSession?.stage === stage) {
      host.companionCharge = Math.max(0, Math.round(pa.sudokuSession.companionCharge ?? 0));
      host.snackPieUsedThisAttempt = Boolean(pa.sudokuSession.snackPieUsed);
    }
  } else if (mode === 'caro') {
    const stage = rescueStage ?? pa.caroStage ?? 1;
    if (
      forceRestart ||
      !host.minesEngine ||
      host.minesEngine.stage !== stage ||
      host.minesEngine.status === 'won' ||
      host.minesEngine.status === 'lost'
    ) {
      if ((forceRestart || pa.minesSession?.status === 'lost') && !rescueStage && pa.minesSession) {
        pa.minesSession = null;
        host.sim.saveToStorage();
      }
      const nextEngine = new MinesweeperEngine(stage);
      let restored = false;
      if (
        !forceRestart &&
        !rescueStage &&
        pa.minesSession &&
        pa.minesSession.stage === stage &&
        pa.minesSession.status !== 'lost'
      ) {
        restored = nextEngine.restoreSession(pa.minesSession);
      }
      host.minesEngine = nextEngine;
      if (restored && pa.minesSession) {
        host.companionCharge = Math.max(0, Math.round(pa.minesSession.companionCharge ?? 0));
        host.snackPieUsedThisAttempt = Boolean(pa.minesSession.snackPieUsed);
        host.lossStreakResetForStage = false;
        host.ensureRestoredPopRecorder('caro', stage, Math.max(1, pa.minesSession.movesCount));
      } else {
        host.resetStageSynergySession();
        if (!rescueStage) {
          persistArcadeModeSession(host, 'caro', true);
        }
      }
    } else if (!rescueStage && pa.minesSession?.stage === stage) {
      host.companionCharge = Math.max(0, Math.round(pa.minesSession.companionCharge ?? 0));
      host.snackPieUsedThisAttempt = Boolean(pa.minesSession.snackPieUsed);
    }
  } else if (mode === 'chess') {
    const stage = rescueStage ?? pa.chessStage ?? 1;
    if (
      forceRestart ||
      !host.fishEngine ||
      host.fishEngine.stage !== stage ||
      host.fishEngine.status === 'won' ||
      host.fishEngine.status === 'lost'
    ) {
      const savedFish =
        !forceRestart &&
        !rescueStage &&
        pa.fishingSession?.stage === stage &&
        pa.fishingSession.status !== 'lost'
          ? pa.fishingSession
          : null;
      if ((forceRestart || pa.fishingSession?.status === 'lost') && !rescueStage && pa.fishingSession) {
        pa.fishingSession = null;
        host.sim.saveToStorage();
      }
      const nextEngine = new FishShooterEngine(stage);
      let restored = false;
      if (savedFish) {
        restored = nextEngine.restoreSession(savedFish);
      }
      host.fishEngine = nextEngine;
      const initVirt = host.getVirtualCanvasSize();
      host.syncFishEngineArena(initVirt.w, initVirt.h);
      if (restored && savedFish) {
        host.companionCharge = Math.max(0, Math.round(savedFish.companionCharge ?? 0));
        host.snackPieUsedThisAttempt = Boolean(savedFish.snackPieUsed);
        host.lossStreakResetForStage = false;
        host.ensureRestoredPopRecorder(
          'chess',
          stage,
          Math.max(1, savedFish.caughtCount || savedFish.shotsFired)
        );
      } else {
        host.resetStageSynergySession();
        if (!rescueStage) {
          persistArcadeModeSession(host, 'chess', true);
        }
      }
    } else if (!rescueStage && pa.fishingSession?.stage === stage) {
      host.companionCharge = Math.max(0, Math.round(pa.fishingSession.companionCharge ?? 0));
      host.snackPieUsedThisAttempt = Boolean(pa.fishingSession.snackPieUsed);
    }
  } else if (mode === 'jigsaw') {
    const stage = rescueStage ?? pa.jigsawStage ?? 1;
    if (
      forceRestart ||
      !host.jigsawEngine ||
      host.jigsawEngine.stage !== stage ||
      host.jigsawEngine.status === 'won'
    ) {
      if (forceRestart && !rescueStage && pa.jigsawSession) {
        pa.jigsawSession = null;
        host.sim.saveToStorage();
      }
      const savedJigsaw =
        !forceRestart &&
        !rescueStage &&
        pa.jigsawSession &&
        pa.jigsawSession.stage === stage
          ? pa.jigsawSession
          : null;
      const nextEngine = new MasterJigsawEngine(stage, {
        preferredStyles: pa.jigsawPreferredStyles,
        lockedArtworkId: savedJigsaw?.lockedArtworkId,
      });
      let restored = false;
      if (savedJigsaw) {
        restored = nextEngine.restoreSession(savedJigsaw);
      }
      host.jigsawEngine = nextEngine;
      host.jigsawBakeCache = null;
      host.jigsawTrayPage = 0;
      host.jigsawTrayScrollLeft = 0;
      host.jigsawFilterScrollLeft = 0;
      host.jigsawTrayCollapsed = false;
      if (restored && pa.jigsawSession) {
        host.companionCharge = Math.max(0, Math.round(pa.jigsawSession.companionCharge ?? 0));
        host.snackPieUsedThisAttempt = Boolean(pa.jigsawSession.snackPieUsed);
        // Nếu session Tranh Ghép đã hết giờ ('lost'), đánh dấu đã ghi nhận thua để tránh mở lại modal tăng minigamePlays vô hạn
        host.lossStreakResetForStage = nextEngine.status === 'lost';
        host.ensureRestoredPopRecorder(
          'jigsaw',
          stage,
          Math.max(pa.jigsawSession.movesCount || 0, nextEngine.lockedCount || 0, 1)
        );
      } else {
        host.resetStageSynergySession();
        if (!rescueStage) {
          persistArcadeModeSession(host, 'jigsaw', true);
        }
      }
    } else {
      if (
        host.jigsawBakeCache &&
        (host.jigsawBakeCache.stage !== stage ||
          host.jigsawBakeCache.artworkSignature !== host.jigsawEngine.artwork.signatureKey)
      ) {
        host.jigsawBakeCache = null;
      }
      if (!rescueStage && pa.jigsawSession?.stage === stage) {
        host.companionCharge = Math.max(0, Math.round(pa.jigsawSession.companionCharge ?? 0));
        host.snackPieUsedThisAttempt = Boolean(pa.jigsawSession.snackPieUsed);
      }
    }
  } else {
    const stage = rescueStage ?? pa.blockStage ?? 1;
    if (
      forceRestart ||
      !host.onetEngine ||
      host.onetEngine.stage !== stage ||
      host.onetEngine.status === 'won'
    ) {
      if (forceRestart && !rescueStage && pa.onetSession) {
        pa.onetSession = null;
        host.sim.saveToStorage();
      }
      const nextEngine = new CreatureOnetEngine(stage);
      let restored = false;
      if (
        !forceRestart &&
        !rescueStage &&
        pa.onetSession &&
        pa.onetSession.stage === stage
      ) {
        restored = nextEngine.restoreSession(pa.onetSession);
      }
      host.onetEngine = nextEngine;
      if (restored && pa.onetSession) {
        host.companionCharge = Math.max(0, Math.round(pa.onetSession.companionCharge ?? 0));
        host.snackPieUsedThisAttempt = Boolean(pa.onetSession.snackPieUsed);
        // Nếu session đã ở trạng thái 'lost', đánh dấu đã ghi nhận thua để tránh mở lại modal tăng minigamePlays vô hạn
        host.lossStreakResetForStage = nextEngine.status === 'lost';
        host.ensureRestoredPopRecorder('blocks', stage, pa.onetSession.movesAttempted ?? 4);
      } else {
        host.resetStageSynergySession();
        if (!rescueStage) {
          persistArcadeModeSession(host, 'blocks', true);
        }
      }
    } else if (!rescueStage && pa.onetSession?.stage === stage) {
      host.companionCharge = Math.max(0, Math.round(pa.onetSession.companionCharge ?? 0));
      host.snackPieUsedThisAttempt = Boolean(pa.onetSession.snackPieUsed);
    }
  }
}
