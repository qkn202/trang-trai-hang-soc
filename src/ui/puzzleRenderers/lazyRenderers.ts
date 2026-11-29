import type { PuzzleArcadeMode } from '../../types/game';

export type OnetRendererModule = typeof import('./onetRenderer');
export type SudokuRendererModule = typeof import('./sudokuRenderer');
export type MinesRendererModule = typeof import('./minesweeperRenderer');
export type FishRendererModule = typeof import('./fishShooterRenderer');
export type JigsawRendererModule = typeof import('./jigsawRenderer');

let onetMod: OnetRendererModule | null = null;
let sudokuMod: SudokuRendererModule | null = null;
let minesMod: MinesRendererModule | null = null;
let fishMod: FishRendererModule | null = null;
let jigsawMod: JigsawRendererModule | null = null;

const pendingLoads = new Map<PuzzleArcadeMode, Promise<void>>();

export function getLoadedOnetRenderer(): OnetRendererModule | null {
  return onetMod;
}

export function getLoadedSudokuRenderer(): SudokuRendererModule | null {
  return sudokuMod;
}

export function getLoadedMinesRenderer(): MinesRendererModule | null {
  return minesMod;
}

export function getLoadedFishRenderer(): FishRendererModule | null {
  return fishMod;
}

export function getLoadedJigsawRenderer(): JigsawRendererModule | null {
  return jigsawMod;
}

export function ensurePuzzleRendererForMode(
  mode: PuzzleArcadeMode,
  onReady?: () => void
): Promise<void> {
  const alreadyLoaded =
    (mode === 'blocks' && onetMod !== null) ||
    (mode === 'sudoku' && sudokuMod !== null) ||
    (mode === 'caro' && minesMod !== null) ||
    (mode === 'chess' && fishMod !== null) ||
    (mode === 'jigsaw' && jigsawMod !== null);
  if (alreadyLoaded) {
    return Promise.resolve();
  }

  let promise = pendingLoads.get(mode);
  if (!promise) {
    if (mode === 'blocks') {
      promise = import('./onetRenderer').then((m) => {
        onetMod = m;
      });
    } else if (mode === 'sudoku') {
      promise = import('./sudokuRenderer').then((m) => {
        sudokuMod = m;
      });
    } else if (mode === 'caro') {
      promise = import('./minesweeperRenderer').then((m) => {
        minesMod = m;
      });
    } else if (mode === 'chess') {
      promise = import('./fishShooterRenderer').then((m) => {
        fishMod = m;
      });
    } else {
      promise = import('./jigsawRenderer').then((m) => {
        jigsawMod = m;
      });
    }
    promise = promise.finally(() => {
      pendingLoads.delete(mode);
    });
    pendingLoads.set(mode, promise);
  }

  if (onReady) {
    void promise.then(() => {
      onReady();
    });
  }
  return promise;
}
