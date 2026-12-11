// VFX particle spawners & 60fps per-frame animation ticker for Đại Sảnh Khảo Thí.

import {
  CreatureOnetEngine,
  FishShooterEngine,
  MasterJigsawEngine,
  MinesweeperEngine,
  SudokuPuzzleEngine,
} from '../../sim/puzzleArcadeEngine';
import { ParkSimulation } from '../../sim/simulation';
import { MinigameRescueContext, PuzzleArcadeMode } from '../../types/game';
import { getLoadedFishRenderer } from '../puzzleRenderers/lazyRenderers';
import {
  ArcadeParticle,
  OnetBeamAnim,
  OnetBlockedFlash,
  OnetSlideAnim,
} from '../puzzleRenderers/sharedCanvasHelpers';
import { FishViewportMetrics } from './boardLayoutMetrics';

export function spawnArcadeBurst(
  particles: ArcadeParticle[],
  vx: number,
  vy: number,
  color: string,
  count = 16
): void {
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
    const spd = 65 + Math.random() * 145;
    particles.push({
      x: vx,
      y: vy,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 35,
      size: 4 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 8,
      age: 0,
      duration: 0.45 + Math.random() * 0.25,
      color,
    });
  }
}

export function spawnArcadeStoneShatter(
  particles: ArcadeParticle[],
  vx: number,
  vy: number,
  enemyWasBlack: boolean
): void {
  const palette = enemyWasBlack
    ? ['#10b981', '#34d399', '#1e293b', '#e2e8f0', '#fde047', '#fb7185']
    : ['#ef4444', '#f59e0b', '#fef08a', '#f5e4c0', '#7dd3fc', '#ffffff'];
  for (let i = 0; i < 30; i++) {
    const ang = (Math.PI * 2 * i) / 30 + (Math.random() - 0.5) * 0.42;
    const spd = 75 + Math.random() * 185;
    particles.push({
      x: vx,
      y: vy,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 52,
      size: 4 + Math.random() * 7,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 12,
      age: 0,
      duration: 0.52 + Math.random() * 0.34,
      color: palette[i % palette.length],
    });
  }
}

export function spawnArcadeWeasleyFireworks(
  particles: ArcadeParticle[],
  centerX = 224,
  centerY = 198,
  bursts = 3
): void {
  const palettes: ReadonlyArray<ReadonlyArray<string>> = [
    ['#fde047', '#f97316', '#ef4444', '#fffbeb'],
    ['#f472b6', '#c084fc', '#fde047', '#ffffff'],
    ['#34d399', '#38bdf8', '#facc15', '#ecfdf5'],
  ];
  for (let b = 0; b < bursts; b++) {
    const bx = centerX + (Math.random() - 0.5) * 230;
    const by = Math.max(48, Math.min(340, centerY + (Math.random() - 0.5) * 190));
    const pal = palettes[b % palettes.length];
    for (let i = 0; i < 22; i++) {
      const ang = (Math.PI * 2 * i) / 22 + (Math.random() - 0.5) * 0.25;
      const spd = 75 + Math.random() * 175;
      particles.push({
        x: bx,
        y: by,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 55,
        size: 4.5 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 11,
        age: 0,
        duration: 0.62 + Math.random() * 0.42,
        color: pal[i % pal.length],
      });
    }
  }
}

export function spawnArcadeCelebrationConfetti(particles: ArcadeParticle[]): void {
  const colors = ['#facc15', '#fb7185', '#38bdf8', '#34d399', '#c084fc'];
  for (let i = 0; i < 42; i++) {
    particles.push({
      x: 120 + Math.random() * 440,
      y: 80 + Math.random() * 180,
      vx: (Math.random() - 0.5) * 220,
      vy: -80 - Math.random() * 140,
      size: 5 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 10,
      age: 0,
      duration: 0.75 + Math.random() * 0.45,
      color: colors[i % colors.length],
    });
  }
}

export interface ArcadeTickerHost {
  readonly root: HTMLElement;
  readonly sim: ParkSimulation;
  readonly mode: PuzzleArcadeMode;
  readonly victoryClaimed: boolean;
  readonly rescueContext: MinigameRescueContext | null;
  readonly sudokuEngine: SudokuPuzzleEngine | null;
  readonly minesEngine: MinesweeperEngine | null;
  readonly fishEngine: FishShooterEngine | null;
  readonly onetEngine: CreatureOnetEngine | null;
  readonly jigsawEngine: MasterJigsawEngine | null;
  readonly activePointerId: number | null;
  readonly pointerCurrPos: { vx: number; vy: number };
  readonly particles: ArcadeParticle[];
  readonly onetBeams: OnetBeamAnim[];
  readonly onetSlideAnims: Map<string, OnetSlideAnim>;
  hitStopTimer: number;
  sudokuAutoSaveAccumSec: number;
  onetWinRevealTimer: number;
  onetAutoSaveAccumSec: number;
  jigsawWinRevealTimer: number;
  jigsawAutoSaveAccumSec: number;
  minesWinRevealTimer: number;
  minesFireworkTimer: number;
  minesAutoSaveAccumSec: number;
  minesModeFlashTimer: number;
  fishWinRevealTimer: number;
  fishAutoSaveAccumSec: number;
  fishShakeTimer: number;
  fishShakeAmp: number;
  onetBlockedFlash: OnetBlockedFlash | null;
  forceImmediateRedraw: boolean;
  persistSudokuSession: (saveToDisk?: boolean) => void;
  persistModeSession: (mode: PuzzleArcadeMode, saveToDisk?: boolean) => void;
  persistActiveModalResumeMarker: () => void;
  checkAndClaimVictory: () => void;
  showToast: (msg: string, icon?: string) => void;
  renderDOM: () => void;
  updateLiveCountersOnly: () => void;
  cleanupJigsawTrayDrag: () => void;
  getVirtualCanvasSize: () => { w: number; h: number };
  getFishViewportMetrics: (virtW: number, virtH: number) => FishViewportMetrics;
  fireFishShooterAtCanvas: (x: number, y: number, arenaSpace?: boolean, isAuto?: boolean) => void;
  bumpCompanionCharge: (actionHint?: number) => void;
  spawnBurst: (vx: number, vy: number, color: string, count?: number) => void;
  spawnWeasleyFireworks: (cx?: number, cy?: number, bursts?: number) => void;
}

export function tickArcadeAnimations(host: ArcadeTickerHost, dt: number): void {
  if (host.hitStopTimer > 0) {
    host.hitStopTimer = Math.max(0, host.hitStopTimer - dt);
    return;
  }

  if (host.minesModeFlashTimer > 0) {
    host.minesModeFlashTimer = Math.max(0, host.minesModeFlashTimer - dt);
  }

  if (!host.victoryClaimed) {
    if (host.mode === 'sudoku' && host.sudokuEngine) {
      const isPageHidden = typeof document !== 'undefined' && document.hidden;
      if (!isPageHidden && !host.rescueContext && host.sudokuEngine.status === 'playing') {
        host.sudokuAutoSaveAccumSec += dt;
        if (host.sudokuAutoSaveAccumSec >= 5) {
          host.sudokuAutoSaveAccumSec = 0;
          host.persistSudokuSession(true);
          host.persistActiveModalResumeMarker();
        }
      }
    } else if (host.mode === 'blocks') {
      if (host.onetWinRevealTimer > 0) {
        host.onetWinRevealTimer -= dt;
        if (host.onetWinRevealTimer <= 0) {
          host.onetWinRevealTimer = 0;
          host.checkAndClaimVictory();
        }
      } else if (host.onetEngine && host.onetEngine.status === 'playing') {
        const isPageHidden = typeof document !== 'undefined' && document.hidden;
        const openDlg = host.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
        if (!isPageHidden && openDlg?.open) {
          const tick = host.onetEngine.tickTimer(dt, Boolean(host.sim.state.sandboxMode));
          if (tick.timedOut) {
            host.onetAutoSaveAccumSec = 0;
            host.persistModeSession('blocks', true);
            host.sim.audio.playCheekyAlert();
            if (host.onetEngine.lastAutoShuffleNotice) {
              host.showToast(host.onetEngine.lastAutoShuffleNotice, '⏰');
            }
            host.renderDOM();
          } else {
            if (tick.wholeSecondChanged) {
              host.updateLiveCountersOnly();
            }
            if (!host.rescueContext) {
              host.onetAutoSaveAccumSec += dt;
              if (host.onetAutoSaveAccumSec >= 5) {
                host.onetAutoSaveAccumSec = 0;
                host.persistModeSession('blocks', true);
                host.persistActiveModalResumeMarker();
              }
            }
          }
        }
      }
    } else if (host.mode === 'jigsaw') {
      if (host.jigsawWinRevealTimer > 0) {
        host.jigsawWinRevealTimer -= dt;
        if (host.jigsawWinRevealTimer <= 0) {
          host.jigsawWinRevealTimer = 0;
          host.checkAndClaimVictory();
        }
      } else if (host.jigsawEngine && host.jigsawEngine.status === 'playing') {
        const isPageHidden = typeof document !== 'undefined' && document.hidden;
        const openDlg = host.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
        if (!isPageHidden && openDlg?.open) {
          const tick = host.jigsawEngine.tickTimer(dt, Boolean(host.sim.state.sandboxMode));
          if (tick.timedOut) {
            host.jigsawAutoSaveAccumSec = 0;
            host.cleanupJigsawTrayDrag();
            host.persistModeSession('jigsaw', true);
            host.sim.audio.playCheekyAlert();
            host.showToast('Hết giờ ghép tranh · dùng Bùa Phượng Hoàng để tiếp sức', '⏰');
            host.renderDOM();
          } else {
            if (tick.wholeSecondChanged) {
              host.updateLiveCountersOnly();
              host.forceImmediateRedraw = true;
            }
            if (!host.rescueContext) {
              host.jigsawAutoSaveAccumSec += dt;
              if (host.jigsawAutoSaveAccumSec >= 5) {
                host.jigsawAutoSaveAccumSec = 0;
                host.persistModeSession('jigsaw', true);
                host.persistActiveModalResumeMarker();
              }
            }
          }
        }
      }
    } else if (host.mode === 'caro') {
      if (host.minesWinRevealTimer > 0) {
        host.minesWinRevealTimer -= dt;
        host.minesFireworkTimer -= dt;
        if (host.minesFireworkTimer <= 0) {
          host.minesFireworkTimer = 0.24;
          const virt = host.getVirtualCanvasSize();
          host.spawnWeasleyFireworks(virt.w * 0.5, virt.h * 0.45, 2);
        }
        if (host.minesWinRevealTimer <= 0) {
          host.minesWinRevealTimer = 0;
          host.checkAndClaimVictory();
        }
      } else if (host.minesEngine?.status === 'won' && !host.victoryClaimed) {
        host.checkAndClaimVictory();
      } else if (host.minesEngine && host.minesEngine.status === 'playing') {
        const isPageHidden = typeof document !== 'undefined' && document.hidden;
        const openDlg = host.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
        if (!isPageHidden && openDlg?.open) {
          const tick = host.minesEngine.tickTimer(dt);
          if (tick.wholeSecondChanged) {
            host.updateLiveCountersOnly();
          }
          if (
            !host.rescueContext &&
            (host.minesEngine.minesGenerated || host.minesEngine.movesCount > 0)
          ) {
            host.minesAutoSaveAccumSec += dt;
            if (host.minesAutoSaveAccumSec >= 5) {
              host.minesAutoSaveAccumSec = 0;
              host.persistModeSession('caro', true);
              host.persistActiveModalResumeMarker();
            }
          }
        }
      }
    } else if (host.mode === 'chess') {
      if (host.fishWinRevealTimer > 0) {
        getLoadedFishRenderer()?.stepFishShooterFx(host.fishEngine, dt, performance.now() * 0.001);
        host.fishWinRevealTimer -= dt;
        if (host.fishWinRevealTimer <= 0) {
          host.fishWinRevealTimer = 0;
          host.checkAndClaimVictory();
        }
      } else if (host.fishEngine && host.fishEngine.status === 'won') {
        host.checkAndClaimVictory();
      } else if (host.fishEngine && host.fishEngine.status === 'playing') {
        const isPageHidden = typeof document !== 'undefined' && document.hidden;
        const openDlg = host.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
        if (!isPageHidden && openDlg?.open) {
          if (
            (host.fishEngine.autoFire || host.activePointerId !== null) &&
            host.fishEngine.fireCooldown <= 0
          ) {
            if (host.activePointerId !== null) {
              host.fireFishShooterAtCanvas(
                host.pointerCurrPos.vx,
                host.pointerCurrPos.vy,
                false,
                true
              );
            } else {
              host.fireFishShooterAtCanvas(
                host.fishEngine.aimX,
                host.fishEngine.aimY,
                true,
                true
              );
            }
          }
          const tick = host.fishEngine.tick(dt, Boolean(host.sim.state.sandboxMode));
          getLoadedFishRenderer()?.stepFishShooterFx(host.fishEngine, dt, performance.now() * 0.001);
          const virt = host.getVirtualCanvasSize();
          const vp = host.getFishViewportMetrics(virt.w, virt.h);
          if (tick.wallBounces?.length) {
            for (const wb of tick.wallBounces.slice(0, 2)) {
              host.spawnBurst(vp.offsetX + wb.x * vp.scaleX, vp.offsetY + wb.y * vp.scaleY, '#67e8f9', 2);
            }
          }
          if (tick.collectedDrops?.length) {
            for (const dropEv of tick.collectedDrops) {
              const dx = vp.offsetX + dropEv.x * vp.scaleX;
              const dy = vp.offsetY + dropEv.y * vp.scaleY;
              host.spawnBurst(dx, dy, dropEv.color, 14);
              host.sim.audio.playPowerupBlast();
            }
          }
          if (tick.completedMissions?.length) {
            host.spawnBurst(virt.w * 0.5, 86, '#34d399', 18);
            host.sim.audio.playPowerupBlast();
          }
          if (tick.caughtEvents.length > 0) {
            host.bumpCompanionCharge();
          }
          for (const ev of tick.caughtEvents) {
            const cx = vp.offsetX + ev.x * vp.scaleX;
            const cy = vp.offsetY + ev.y * vp.scaleY;
            getLoadedFishRenderer()?.triggerFishCaptureBurst(host.fishEngine, ev);
            host.spawnBurst(cx, cy, ev.isExplosion ? '#67e8f9' : '#34d399', ev.isExplosion ? 10 : 6);
            host.spawnBurst(cx, cy, '#fde047', ev.isExplosion ? 8 : 5);
            if (ev.isExplosion) {
              host.sim.audio.playPowerupBlast();
              const reducedMotion =
                typeof window !== 'undefined' &&
                Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
              if (!reducedMotion) {
                host.fishShakeTimer = 0.2;
                host.fishShakeAmp = 3.2;
              }
            } else {
              host.sim.audio.playMatchPop(Math.min(6, Math.max(1, host.fishEngine.combo)));
            }
          }
          if (tick.won) {
            host.hitStopTimer = 0.035;
            host.sim.audio.playPowerupBlast();
            host.spawnWeasleyFireworks(virt.w * 0.5, virt.h * 0.45, 3);
            host.fishWinRevealTimer = 0.48;
            host.updateLiveCountersOnly();
          } else if (tick.timedOut) {
            host.fishAutoSaveAccumSec = 0;
            host.persistModeSession('chess', true);
            host.sim.audio.playCheekyAlert();
            host.renderDOM();
          } else {
            if (
              tick.wholeSecondChanged ||
              tick.caughtEvents.length > 0 ||
              Boolean(tick.collectedDrops?.length) ||
              Boolean(tick.completedMissions?.length)
            ) {
              host.updateLiveCountersOnly();
            }
            if (!host.rescueContext) {
              host.fishAutoSaveAccumSec += dt;
              if (host.fishAutoSaveAccumSec >= 5) {
                host.fishAutoSaveAccumSec = 0;
                host.persistModeSession('chess', true);
                host.persistActiveModalResumeMarker();
              }
            }
          }
        }
      }
    }
  }

  if (host.fishShakeTimer > 0) {
    host.fishShakeTimer = Math.max(0, host.fishShakeTimer - dt);
  }

  if (host.onetBlockedFlash) {
    host.onetBlockedFlash.age += dt;
    if (host.onetBlockedFlash.age >= host.onetBlockedFlash.duration) {
      host.onetBlockedFlash = null;
    }
  }

  for (let i = host.onetBeams.length - 1; i >= 0; i--) {
    const b = host.onetBeams[i];
    b.age += dt;
    if (b.age >= b.duration) {
      host.onetBeams.splice(i, 1);
    }
  }

  for (const [key, anim] of host.onetSlideAnims.entries()) {
    anim.age += dt;
    if (anim.age >= anim.duration) {
      host.onetSlideAnims.delete(key);
    }
  }

  const isUnderwater = host.mode === 'chess';
  for (let i = host.particles.length - 1; i >= 0; i--) {
    const p = host.particles[i];
    p.age += dt;
    if (p.age >= p.duration) {
      host.particles.splice(i, 1);
      continue;
    }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (isUnderwater) {
      p.vy -= 38 * dt;
      p.vx *= Math.max(0, 1 - 2.2 * dt);
      p.vy *= Math.max(0, 1 - 1.6 * dt);
    } else {
      p.vy += 320 * dt;
    }
    p.rot += p.vRot * dt;
  }
}
