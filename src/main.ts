import './styles/fonts.css';
import './styles/main.css';
import './styles/hpvnPolishAndDialogs.css';
import './styles/puzzleArcade.css';
import './styles/hudAndMatch3.css';
import './styles/minigameHalls.css';
import './styles/hayDayDiegetic.css';
import { FARM_GOODS, getCatalogItem } from './data/catalog';
import { getLevelInfo } from './data/levels';
import { MAX_MATCH3_STAGE, MAX_MINIGAME_STAGE } from './data/match3Levels';
import { TUTORIAL_STEPS } from './data/quests';
import { GRID_SIZE } from './data/zones';
import { MagicalAudio } from './engine/audio';
import { CameraDirector } from './engine/cameraDirector';
import {
  Camera,
  centerCameraOnGrid,
  ELEV_PX,
  gridToScreen,
  rotateCamera90,
  screenToGrid,
  worldIso,
} from './engine/isometric';
import { computeAdaptiveDprCap, IsometricRenderer, isTouchOrIOSDevice } from './engine/renderer';
import { getDevicePerfProfile } from './engine/deviceProfile';
import type { HayDaySwipeVisualState } from './engine/hayDayWorldOverlay';
import { SpriteRegistry } from './engine/spriteLoader';
import { sampleCoasterTrainPositions } from './sim/coaster';
import { isDragPaintableCatalogItem, isRepeatableCatalogItem, setFarmStore, ParkSimulation } from './sim/simulation';
import { isBonusArcadeGameId } from './sim/bonusArcadeGames';
import { sharedMapEasterEggs } from './sim/mapEasterEggs';
import { worldGetStashedDecorCount } from './sim/simulationWorld';
import {
  CatalogItem,
  FarmCropId,
  HeatmapMode,
  LeaderboardGameId,
  LeaderboardScope,
  PlacedBuilding,
  PuzzleArcadeMode,
  QuizFormatKind,
  QuizLanguageId,
  QuizProficiencyTier,
  TimeOverride,
  ValleyVillagerId,
  WeatherOverride,
  ZoneId,
} from './types/game';
import { accessibility, announce } from './ui/accessibility';
import { haptic } from './ui/haptics';
import { GameHUD } from './ui/hud';
import {
  HayDayDiegeticOverlayUI,
  HayDayRadialToolKind,
} from './ui/hayDayRadialWheel';
import {
  GamepadController,
  RADIAL_QUICK_SLICES,
  RadialQuickActionId,
} from './ui/platformAndA11y';
import { ProductionTelemetryCollector } from './ui/productionShip';
import {
  flushFarmSave,
  identity,
  isStandaloneLocal,
  loadFarm,
  placeShellNav,
  queueFarmSave,
  registerGpuBeforeCaptureHook,
  reportClientDiagnostic,
  setInboxListener,
  setSaveStatusListener,
} from './hpvn/bridge';
import { applyFarmInbox } from './hpvn/inbox';
import { installCanvasEmojiFilter, installEmojiFilter } from './hpvn/emoji';
import { installTabCentering } from './hpvn/toolIcons';
import { CrossLayerFlyingCollectibles } from './render/fx/flyingCollectibles';

const isDragPaintableItem = isDragPaintableCatalogItem;

// HPVN: brush items (paths & 1x1 fences) stay armed between strokes; non-brush buildings confirm/disarm cleanly
const isBrushItem = (item: CatalogItem): boolean => isDragPaintableItem(item);

export interface HangSocRuntimeHealthSnapshot {
  frameTimeP95Ms: number;
  avgFrameTimeMs: number;
  sampleCount: number;
  rendererMode: 'webgl2' | 'canvas';
  webglContextLossCount: number;
  bootDurationMs: number;
}

declare global {
  interface Window {
    readonly __hangSocRuntimeHealth?: HangSocRuntimeHealthSnapshot;
  }
}

const RUNTIME_HEALTH_RING_SIZE = 120;
const runtimeFrameMsRing = new Float32Array(RUNTIME_HEALTH_RING_SIZE);
const runtimeFrameMsScratch = new Float32Array(RUNTIME_HEALTH_RING_SIZE);
let runtimeFrameWriteIdx = 0;
let runtimeFrameSampleCount = 0;
let runtimeRendererMode: 'webgl2' | 'canvas' = 'canvas';
let runtimeWebglContextLossCount = 0;
let runtimeBootDurationMs = 0;

function recordRuntimeFrameMs(frameMs: number): void {
  if (!Number.isFinite(frameMs) || frameMs <= 0 || frameMs >= 500) return;
  runtimeFrameMsRing[runtimeFrameWriteIdx] = frameMs;
  runtimeFrameWriteIdx = (runtimeFrameWriteIdx + 1) % RUNTIME_HEALTH_RING_SIZE;
  if (runtimeFrameSampleCount < RUNTIME_HEALTH_RING_SIZE) {
    runtimeFrameSampleCount += 1;
  }
}

export function getHangSocRuntimeHealth(): HangSocRuntimeHealthSnapshot {
  const count = runtimeFrameSampleCount;
  let avgFrameTimeMs = 0;
  let frameTimeP95Ms = 0;
  if (count > 0) {
    let sum = 0;
    for (let i = 0; i < count; i++) {
      const v = runtimeFrameMsRing[i];
      runtimeFrameMsScratch[i] = v;
      sum += v;
    }
    for (let i = 1; i < count; i++) {
      const key = runtimeFrameMsScratch[i];
      let j = i - 1;
      while (j >= 0 && runtimeFrameMsScratch[j] > key) {
        runtimeFrameMsScratch[j + 1] = runtimeFrameMsScratch[j];
        j -= 1;
      }
      runtimeFrameMsScratch[j + 1] = key;
    }
    const p95Idx = Math.min(count - 1, Math.max(0, Math.ceil(count * 0.95) - 1));
    avgFrameTimeMs = Math.round((sum / count) * 100) / 100;
    frameTimeP95Ms = Math.round(runtimeFrameMsScratch[p95Idx] * 100) / 100;
  }
  return {
    frameTimeP95Ms,
    avgFrameTimeMs,
    sampleCount: count,
    rendererMode: runtimeRendererMode,
    webglContextLossCount: runtimeWebglContextLossCount,
    bootDurationMs: runtimeBootDurationMs,
  };
}

let appHardStopped = false;
let activeMainLoopStopper: (() => void) | null = null;

async function bootstrap(): Promise<void> {
  const bootStartMs = performance.now();
  if (import.meta.env.DEV && typeof window !== 'undefined') {
    Object.defineProperty(window, '__hangSocRuntimeHealth', {
      configurable: true,
      enumerable: false,
      get: getHangSocRuntimeHealth,
    });
  }
  const app = document.getElementById('app')!;
  installEmojiFilter(); // HPVN: no emoji on screen (owner 14/11)
  installTabCentering(); // HPVN: a re-rendered tab row keeps its current tab in view
  // HPVN: on a touch screen a field focused in a dialog moves to the top of the dialog's scroller, above the keyboard
  // (phone landscape: the dialog fills the height and iOS does not shrink dvh for the keyboard)
  document.addEventListener('focusin', (e) => {
    const field = e.target as HTMLElement;
    const box = field.closest?.('input:not([type=checkbox], [type=radio], [type=range]), textarea') ? field.closest<HTMLElement>("dialog [id$='DialogContent']") : null;
    if (box && matchMedia('(pointer: coarse)').matches) box.scrollTop += field.getBoundingClientRect().top - box.getBoundingClientRect().top - 8;
  });
  installCanvasEmojiFilter();
  // Thu dọn hộp hướng dẫn "mở file sai cách" (index.html) nếu game kịp mount sau khi nó hiện ra
  const fileOpenHelp = document.getElementById('hangsoc-file-open-help');
  if (fileOpenHelp) fileOpenHelp.remove();
  const canvas = document.createElement('canvas');
  canvas.id = 'gameCanvas';
  canvas.setAttribute('aria-label', 'Bản đồ 2.5D Trang Trại Hang Sóc & Thung Lũng Hogsmeade');
  app.appendChild(canvas);

  // HPVN: the farm lives on the HPVN server; without it nothing starts (a fresh farm must never overwrite a saved one).
  if (!identity) throw Object.assign(new Error('Hãy mở Trang Trại Hang Sóc từ Phòng Sinh Hoạt Chung trên HPVN.'), { hpvn: true });
  const audio = new MagicalAudio();
  const sprites = new SpriteRegistry();
  // Song song hoá tải dữ liệu nông trại và nạp sprite WebP (trì hoãn ~420 sprite đã nằm trong world_atlas_*.webp khi chạy WebGL2)
  const [farmJson] = await Promise.all([loadFarm(), sprites.loadAll({ deferBakedAtlasKeys: true })]);
  if (!isStandaloneLocal) {
    setFarmStore({ read: () => farmJson, write: queueFarmSave });
  }

  const sim = new ParkSimulation(audio);
  if (typeof sim.state.settings.toonEnabled === 'boolean') sprites.setToonEnabled(sim.state.settings.toonEnabled); // HPVN: «Viền nâu» survives a reload
  if (sim.state.settings.toonEnabled || (sim.state.settings.rendererMode ?? 'webgl2') === 'canvas') {
    void sprites.loadDeferredWorldSprites();
  }
  // HPVN: the in-game house is the member's HPVN house (hidden Sorting Hat, no changes); 'none' keeps upstream behaviour
  const hpvnHouse = ({ gryffindor: 'Gryffindor', slytherin: 'Slytherin', ravenclaw: 'Ravenclaw', hufflepuff: 'Hufflepuff' } as const)[
    String(identity.house).toLowerCase() as 'gryffindor'
  ];
  if (hpvnHouse) sim.lockPlayerHouse(hpvnHouse);
  const cam: Camera = { x: 0, y: 0, zoom: 0.82, viewRot: 0 };
  centerCameraOnGrid(cam, 18.0, 24.5);

  const renderer = new IsometricRenderer(canvas, sprites);
  sprites.onBatchLoaded(() => {
    renderer.groundCacheKey = '';
  });
  const hud = new GameHUD(app, sim, cam, canvas, sprites);
  document.getElementById('hangsoc-boot-shell')?.remove();
  const hudTopLeft = app.querySelector('.ts-hud-topleft');
  if (hudTopLeft && !isStandaloneLocal) placeShellNav(hudTopLeft);

  accessibility.init(sim);
  let lastSaveFailed = false;
  setSaveStatusListener((status) => {
    if (status === 'replaced') {
      lastSaveFailed = false;
      showStop('Bạn đang chơi Trang Trại Hang Sóc ở nơi khác', 'Trang trại này không lưu nữa. Tải lại để chơi tiếp ở đây.');
    } else if (status === 'too-big') {
      lastSaveFailed = false;
      hud.showToast('Trang trại quá lớn để lưu lên HPVN, hãy dọn bớt đồ trang trí.', '⚠️');
    } else if (status === 'error') {
      lastSaveFailed = true;
      hud.showToast('Chưa lưu được lên HPVN, hệ thống đang tự động thử lại.', '⚠️');
    } else if (status === 'saved' && lastSaveFailed) {
      lastSaveFailed = false;
      hud.showToast('Đã đồng bộ lưu lại thành công lên HPVN!', '✅');
    }
  });
  window.addEventListener('error', (ev) => {
    const errObj = ev.error as Error | undefined;
    const msg = ev.message || errObj?.message || 'Uncaught window error';
    reportClientDiagnostic('error', msg, errObj?.stack ?? `${ev.filename}:${ev.lineno}`);
  });
  window.addEventListener('unhandledrejection', (ev) => {
    const reason = ev.reason;
    const msg = reason instanceof Error ? reason.message : String(reason ?? 'Unhandled rejection');
    const detail = reason instanceof Error ? reason.stack : undefined;
    reportClientDiagnostic('unhandledrejection', msg, detail);
  });
  // HPVN: helps other members gave this farm (server inbox), applied once to the home farm and saved
  setInboxListener((entries) => {
    const galleonsBeforeInbox = sim.state.galleons;
    const applied = applyFarmInbox(sim.homeStateWhileVisiting ?? sim.state, entries, Date.now(), sim.state);
    if (!applied.length) return;
    const bought = applied.reduce((sum, entry) => sum + (entry.kind === 'sickles' ? entry.sickle ?? 0 : 0), 0);
    if (bought) hud.showToast(`Gringotts đã chuyển ${bought.toLocaleString('vi-VN')} Sickle vào trang trại!`, '🏦');
    const cups = applied.filter((entry) => entry.kind === 'cup');
    const cupSickles = cups.reduce((s, e) => s + (Number.isSafeInteger(e.sickle) && e.sickle! > 0 ? e.sickle! : 0), 0);
    const cupSand = cups.reduce((s, e) => s + (Number.isSafeInteger(e.sand) && e.sand! > 0 && Number.isSafeInteger(e.sickle) && e.sickle! > 0 ? e.sand! : 0), 0);
    const standSales = applied.filter((entry) => entry.kind === 'stand-sale');
    const totalCreditedSickles = Math.max(bought + cupSickles, sim.state.galleons - galleonsBeforeInbox);
    sim.creditVerifiedInboxGrant(totalCreditedSickles, cupSand);
    if (standSales.length) {
      const standEarned = standSales.reduce((s, e) => s + (Number.isSafeInteger(e.sickle) && e.sickle! > 0 ? e.sickle! : 0), 0);
      const firstBuyer = standSales[0].name || 'Bạn HPVN';
      hud.showToast(
        standSales.length > 1
          ? `🧺 ${firstBuyer} và ${standSales.length - 1} bạn vừa mua hàng ở Sạp Đầu Ngõ (+${standEarned.toLocaleString('vi-VN')} Sickle)!`
          : `🧺 ${firstBuyer} vừa mua hàng tại Sạp Đầu Ngõ của bạn (+${standEarned.toLocaleString('vi-VN')} Sickle)!`,
        '🧺'
      );
    }
    const helps = applied.filter((entry) => entry.kind === 'help');
    for (const entry of helps) hud.flooHelpersToday.push({ uid: entry.uid ?? '', name: entry.name ?? '', avatarUrl: entry.avatarUrl, at: entry.at });
    if (helps.length) hud.showToast(`${helps[0].name}${helps.length > 1 ? ` +${helps.length - 1} bạn` : ''} chăm giúp · cây chín sớm 15 phút`, '🤝');
    for (const entry of applied) if (entry.kind === 'fire-out') hud.showToast(`${entry.name} đã dập lửa giúp trang trại!`, '🧯');
    // several Cúp Đợt rewards at once read as one toast: «Cúp Đợt 3, 4, 5 · +900 Sickle · +60 XP · +3 Cát»
    for (const entry of cups) if (Number.isSafeInteger(entry.xp) && entry.xp! > 0) sim.addXp(entry.xp!);
    if (cups.length) {
      // the same checks as the wallet (applyFarmInbox) and sim.addXp above: only what was credited is counted
      const ok = (v: number | undefined) => Number.isSafeInteger(v) && v! > 0;
      const sum = (key: 'sickle' | 'xp' | 'sand') => cups
        .reduce((total, entry) => total + (ok(entry[key]) && (key !== 'sand' || ok(entry.sickle)) ? entry[key]! : 0), 0);
      // only real tier numbers, and no «+0 …» part
      const tiers = [...new Set(cups.map((entry) => entry.tier).filter((t): t is number => ok(t)))].sort((a, b) => a - b).join(', ');
      const parts = [['sickle', 'Sickle'], ['xp', 'XP'], ['sand', 'Cát']] as const;
      const gains = parts.map(([key, unit]) => [sum(key), unit] as const).filter(([n]) => n > 0).map(([n, unit]) => `+${n.toLocaleString('vi-VN')} ${unit}`);
      hud.showToast([tiers ? `Cúp Đợt ${tiers}` : 'Cúp Đợt', ...gains].join(' · '), '🏆');
    }
    sim.saveToStorage();
    if (bought || cups.length || standSales.length) void flushFarmSave(); // a bought pack, cup reward or stand sale reaches the server at once
    hud.refreshAll();
  });

  // URL preview parameters for instant visual verification or sharing
  // HPVN: preview/debug switches (?preview=100, ?time=, …) only in the Vite dev server;
  // the renderer comes only from the saved setting (rendererMode, default webgl2, Canvas2D fallback)
  const params = new URLSearchParams(import.meta.env.DEV ? window.location.search : '');

  let gpuWorldRenderer: import('./render/webgl2/webgl2WorldRenderer').WebGL2WorldRenderer | null = null;
  let directGpuCanvas: HTMLCanvasElement | null = null;
  let directGpuSettings: import('./render/core/renderDevice').GpuMockSettings | null = null;
  let gpuInitFailed = false;
  let gpuPointerTrackingEnabled = false;
  const gpuPointerClient = { x: 0, y: 0, moved: false };
  const ptrWorldScratch = { wx: 0, wy: 0, active: false };
  const ZERO_WORLD_SHAKE = { x: 0, y: 0 };

  // Cached canvas bounding rect refreshed on resize/orientationchange (eliminates forced reflow on every pointermove)
  let cachedCanvasRect: { left: number; top: number; width: number; height: number } | null = null;
  const invalidateCanvasRect = () => {
    cachedCanvasRect = null;
  };
  const getCachedCanvasRect = () => {
    if (!cachedCanvasRect || cachedCanvasRect.width <= 0 || cachedCanvasRect.height <= 0) {
      const r = canvas.getBoundingClientRect();
      cachedCanvasRect = { left: r.left, top: r.top, width: r.width, height: r.height };
    }
    return cachedCanvasRect;
  };
  window.addEventListener('resize', invalidateCanvasRect, { passive: true });
  window.addEventListener('orientationchange', invalidateCanvasRect, { passive: true });
  window.visualViewport?.addEventListener('resize', invalidateCanvasRect, { passive: true });

  const bindGpuPointerTracking = () => {
    gpuPointerTrackingEnabled = true;
  };

  let gpuInitInFlight: Promise<void> | null = null;

  // Bind outside ensureWebGL2Renderer so Canvas2D-only boots also invalidate ground cache when toggling toon
  window.addEventListener('hangsoc:toon-changed', () => {
    renderer.groundCacheKey = '';
    if (sim.state.settings.toonEnabled) {
      void sprites.loadDeferredWorldSprites();
    }
    gpuWorldRenderer?.invalidateSpriteAtlas();
  });

  const ensureWebGL2Renderer = (): Promise<void> => {
    if (gpuWorldRenderer || gpuInitFailed) return Promise.resolve();
    if (gpuInitInFlight) return gpuInitInFlight;
    gpuInitInFlight = (async () => {
      try {
        const { WebGL2WorldRenderer } = await import('./render/webgl2/webgl2WorldRenderer');
        const gpuCanvas = document.createElement('canvas');
        gpuCanvas.id = 'gpuWorldCanvas';
        gpuCanvas.setAttribute('aria-hidden', 'true');
        gpuCanvas.style.cssText =
          'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:0;display:block;';
        canvas.insertAdjacentElement('beforebegin', gpuCanvas);
        gpuWorldRenderer = new WebGL2WorldRenderer(gpuCanvas, sprites);
        directGpuCanvas = gpuCanvas;
        gpuCanvas.addEventListener(
          'webglcontextlost',
          () => {
            runtimeWebglContextLossCount += 1;
            runtimeRendererMode = 'canvas';
            void sprites.loadDeferredWorldSprites();
          },
          false
        );
        directGpuSettings = {
          mode: (sim.state.settings.rendererMode ?? 'webgl2') === 'canvas' ? 'canvas' : 'webgl2',
          splitRatio: 0.5,
          qualityTier: isTouchOrIOSDevice() ? 'medium' : 'high',
          lumosWandEnabled: false,
          windStrength: 1.15,
          bloomIntensity: 0.72,
          normalStrength: 1.12,
        };
        runtimeRendererMode = directGpuSettings.mode === 'webgl2' ? 'webgl2' : 'canvas';
        if (directGpuSettings.mode === 'webgl2') {
          canvas.style.position = 'relative';
          canvas.style.zIndex = '1';
          canvas.style.background = 'transparent';
        } else {
          gpuCanvas.style.display = 'none';
        }
        bindGpuPointerTracking();
        // Ensure screenshots & Floo postcards capture a fresh WebGL2 frame even with preserveDrawingBuffer: false
        registerGpuBeforeCaptureHook(() => {
          if (
            gpuWorldRenderer &&
            directGpuSettings &&
            directGpuSettings.mode === 'webgl2' &&
            !gpuWorldRenderer.gpuDevice.contextLost
          ) {
            gpuWorldRenderer.renderFrame(
              sim,
              cam,
              directGpuSettings,
              ptrWorldScratch,
              Date.now(),
              {
                adaptiveDprCap: renderer.adaptiveDprCap,
                skipReadyBubbleSprites: true,
              }
            );
          }
        });
      } catch (err) {
        console.warn('[WebGL2 Engine] Thiết bị không hỗ trợ WebGL2, tự động fallback về Canvas2D:', err);
        directGpuCanvas?.remove();
        directGpuCanvas = null;
        gpuWorldRenderer = null;
        directGpuSettings = null;
        gpuInitFailed = true;
        runtimeRendererMode = 'canvas';
        sim.state.settings.rendererMode = 'canvas';
        void sprites.loadDeferredWorldSprites();
      } finally {
        gpuInitInFlight = null;
      }
    })();
    return gpuInitInFlight;
  };

  // Gate WebGL2 init behind saved rendererMode so Canvas2D users don't allocate 58–117 MB GPU VRAM at boot
  if ((sim.state.settings.rendererMode ?? 'webgl2') !== 'canvas') {
    await ensureWebGL2Renderer();
  } else {
    runtimeRendererMode = 'canvas';
  }
  const previewParam = params.get('preview');
  const isPreviewModeParam =
    previewParam === '100' || previewParam === '7777' || previewParam === '777777';
  const hasExplicitCamParam = Boolean(
    isPreviewModeParam ||
      params.get('visit') ||
      params.get('tour') ||
      params.get('zoom') ||
      params.get('cx') ||
      params.get('cy') ||
      params.get('ridecam') === '1'
  );
  let introGlide: {
    startMs: number;
    durationMs: number;
    fromX: number;
    fromY: number;
    fromZoom: number;
    toX: number;
    toY: number;
    toZoom: number;
  } | null = null;
  const camDirector = new CameraDirector();
  hud.onCameraJump = () => {
    introGlide = null;
    camDirector.cancel();
  };
  hud.onFocusGridSmooth = (gx, gy, targetZoom) => {
    introGlide = null;
    hud.rideCamUid = null;
    camDirector.panToGrid(cam, gx, gy, {
      targetZoom,
      durationMs: 480,
      reducedMotion: renderer.reducedMotion,
    });
  };
  if (!hasExplicitCamParam && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    const targetX = cam.x;
    const targetY = cam.y;
    const targetZoom = cam.zoom;
    centerCameraOnGrid(cam, 17.5, 24.0);
    cam.zoom = 0.76;
    introGlide = {
      startMs: performance.now(),
      durationMs: 1450,
      fromX: cam.x,
      fromY: cam.y,
      fromZoom: cam.zoom,
      toX: targetX,
      toY: targetY,
      toZoom: targetZoom,
    };
  }
  const isDevHostAllowed =
    Boolean((import.meta as ImportMeta & { env?: { DEV?: boolean } }).env?.DEV) ||
    import.meta.env.DEV;

  if (isPreviewModeParam && isDevHostAllowed) {
    sim.toggleHeadmasterPreview(
      previewParam === '777777' ? 777_777 : previewParam === '7777' ? 7777 : 100
    );
    if (!params.get('tutorial') && sim.isTutorialActive()) {
      sim.skipTutorial();
    }
    const z = Number(params.get('zoom') || 0.62);
    cam.zoom = Number.isFinite(z) && z >= 0.32 && z <= 2.15 ? z : 0.62;
    const rawCx = Number(params.get('cx'));
    const rawCy = Number(params.get('cy'));
    const cx = Number.isFinite(rawCx) && params.get('cx') ? rawCx : 24.5;
    const cy = Number.isFinite(rawCy) && params.get('cy') ? rawCy : 23.0;
    centerCameraOnGrid(cam, cx, cy);
  }
  const tutorialParam = params.get('tutorial');
  if (tutorialParam === '1' || tutorialParam === 'reset') {
    sim.restartTutorial();
    hud.tutorialMinimized = false;
  } else if (tutorialParam === '0' || tutorialParam === 'off') {
    if (sim.isTutorialActive()) {
      sim.skipTutorial();
    }
  }
  const tstepParam = params.get('tstep');
  if (tstepParam !== null && isDevHostAllowed) {
    const idx = Math.max(0, Math.min(TUTORIAL_STEPS.length - 1, Number(tstepParam) || 0));
    const tut = sim.ensureTutorialState();
    tut.active = true;
    delete tut.completedAt;
    tut.skipped = false;
    tut.stepIndex = idx;
    tut.stepId = TUTORIAL_STEPS[idx].id;
    tut.pastureHarvestedInStep3 = false;
    tut.minimized = false;
    hud.tutorialMinimized = false;
  }
  const rotParam = Number(params.get('rot') || 0);
  if (rotParam >= 1 && rotParam <= 3) {
    for (let i = 0; i < rotParam; i++) {
      rotateCamera90(cam, 1);
    }
  }
  if (params.get('cutaway') === '1') {
    sim.state.settings.cutawayMode = true;
  }
  const timeParam = params.get('time');
  if (timeParam === 'night' || timeParam === 'day' || timeParam === 'dusk' || timeParam === 'dawn') {
    sim.state.settings.timeOverride = timeParam;
  }
  const weatherParam = params.get('weather');
  if (
    weatherParam === 'auto' ||
    weatherParam === 'clear' ||
    weatherParam === 'cloudy' ||
    weatherParam === 'rain' ||
    weatherParam === 'storm' ||
    weatherParam === 'snow' ||
    weatherParam === 'fog' ||
    weatherParam === 'fireflies'
  ) {
    sim.state.settings.weatherOverride = weatherParam as WeatherOverride;
  }
  if (params.get('zoom') && !isPreviewModeParam) {
    const z = Number(params.get('zoom'));
    if (Number.isFinite(z) && z >= 0.32 && z <= 2.15) cam.zoom = z;
  }
  if ((params.get('cx') || params.get('cy')) && !isPreviewModeParam) {
    const rawCx = Number(params.get('cx'));
    const rawCy = Number(params.get('cy'));
    const cx = Number.isFinite(rawCx) && params.get('cx') ? rawCx : 18.0;
    const cy = Number.isFinite(rawCy) && params.get('cy') ? rawCy : 24.5;
    centerCameraOnGrid(cam, cx, cy);
  }
  const hm = params.get('heatmap') as HeatmapMode | null;
  if (hm) {
    sim.heatmapMode = hm;
  }
  if (params.get('fireworks') === '1') {
    sim.launchFireworksShow(12);
  }
  if (params.get('ridecam') === '1') {
    const coasterB = sim.state.buildings.find((b) => getCatalogItem(b.itemId)?.isCustomCoasterStation);
    if (coasterB) {
      hud.rideCamUid = coasterB.uid;
    }
  }
  const dlgParam = params.get('dialog');
  if (dlgParam === 'album') {
    const aTab = params.get('tab');
    if (aTab === 'profile' || aTab === 'cup' || aTab === 'leaderboard') {
      hud.activeAlbumTab = aTab;
    }
    const pSub = params.get('psub');
    if (pSub === 'login7' || pSub === 'achievements' || pSub === 'friendship') {
      hud.activeProfileSubTab = pSub;
    }
    (document.getElementById('btnOpenAlbum') as HTMLButtonElement | null)?.click();
  } else if (dlgParam === 'finance') {
    (document.getElementById('btnOpenFinance') as HTMLButtonElement | null)?.click();
  } else if (dlgParam === 'orders' || dlgParam === 'quests' || dlgParam === 'yule') {
    if (dlgParam === 'yule') {
      hud.activeQuestTab = 'quests';
      hud.renderQuestDialog();
      (document.getElementById('questDialog') as HTMLDialogElement | null)?.showModal();
    } else {
      (document.getElementById('btnOpenQuests') as HTMLButtonElement | null)?.click();
    }
  } else if (dlgParam === 'barn') {
    hud.openWorkshopDialog('barn');
  } else if (dlgParam === 'market') {
    hud.openWorkshopDialog('market');
  } else if (dlgParam === 'seeds') {
    const sFilter = params.get('sfilter');
    if (sFilter === 'flowers' || sFilter === 'crops' || sFilter === 'all') {
      hud.seedFilterMode = sFilter;
    }
    hud.openSeedTray();
  } else if (dlgParam === 'pasture') {
    hud.openPastureTray();
  } else if (dlgParam === 'seedquiz') {
    const cropParam = (params.get('crop') as FarmCropId | null) ?? undefined;
    const langParam = (params.get('lang') as QuizLanguageId | null) ?? undefined;
    const tierParam = (params.get('tier') as QuizProficiencyTier | null) ?? undefined;
    const qfmtParam = (params.get('qformat') as 'all' | QuizFormatKind | null) ?? undefined;
    const sqTabParam = params.get('sqtab');
    const subViewParam =
      sqTabParam === 'codex' || sqTabParam === 'practice' ? sqTabParam : undefined;
    hud.openSeedQuizDialog(cropParam, null, langParam, tierParam, qfmtParam, subViewParam);
  } else if (dlgParam === 'bakery') {
    const bakeryB = sim.state.buildings.find((b) => b.itemId === 'molly_apple_bakery');
    if (bakeryB) {
      hud.inspectSelection = { kind: 'building', uid: bakeryB.uid };
    }
    hud.openWorkshopDialog('brew');
  } else if (dlgParam === 'workshop') {
    const tabParam =
      (params.get('tab') as 'barn' | 'market' | 'brew' | 'cargo' | 'synergy' | null) ?? 'barn';
    hud.openWorkshopDialog(tabParam);
  } else if (dlgParam === 'suitcase') {
    const tabParam = (params.get('tab') as 'care' | 'morph' | 'expedition' | null) ?? 'care';
    hud.openSuitcaseDialog(tabParam);
  } else if (dlgParam === 'match3') {
    const m3LvParam = Number(params.get('m3level') || 0);
    const maxAllowedM3 = isDevHostAllowed
      ? MAX_MATCH3_STAGE
      : Math.min(MAX_MATCH3_STAGE, (sim.state.match3.maxClearedLevel ?? 0) + 1);
    const safeM3Lv =
      Number.isFinite(m3LvParam) && m3LvParam >= 1 ? Math.min(maxAllowedM3, Math.floor(m3LvParam)) : undefined;
    const allowDevJump = Boolean(
      isDevHostAllowed && safeM3Lv && safeM3Lv > (sim.state.match3.maxClearedLevel ?? 0) + 1
    );
    hud.openMatch3Dialog(safeM3Lv, allowDevJump);
  } else if (
    dlgParam === 'puzzle' ||
    dlgParam === 'caro' ||
    dlgParam === 'mines' ||
    dlgParam === 'minesweeper' ||
    dlgParam === 'domin' ||
    dlgParam === 'sudoku' ||
    dlgParam === 'chess' ||
    dlgParam === 'fishing' ||
    dlgParam === 'fish' ||
    dlgParam === 'banca' ||
    dlgParam === 'blocks' ||
    dlgParam === 'jigsaw' ||
    dlgParam === 'pikachu' ||
    dlgParam === 'onet' ||
    dlgParam === 'block_blast' ||
    dlgParam === 'pvz' ||
    dlgParam === 'bubble_shooter' ||
    dlgParam === 'bubble-shooter' ||
    dlgParam === 'banbong' ||
    dlgParam === 'bubble'
  ) {
    const rawPmodeInput = dlgParam === 'puzzle' ? params.get('pmode') : dlgParam;
    const rawPmode =
      rawPmodeInput === 'bubble-shooter' || rawPmodeInput === 'banbong' || rawPmodeInput === 'bubble'
        ? 'bubble_shooter'
        : rawPmodeInput;
    if (isBonusArcadeGameId(rawPmode)) {
      hud.openPuzzleArcadeDialog(rawPmode);
    } else {
      const pmode =
        rawPmode === 'pikachu' || rawPmode === 'onet'
          ? 'blocks'
          : rawPmode === 'mines' || rawPmode === 'minesweeper' || rawPmode === 'domin'
            ? 'caro'
            : rawPmode === 'fishing' || rawPmode === 'fish' || rawPmode === 'banca'
              ? 'chess'
              : rawPmode;
      const validMode: PuzzleArcadeMode | undefined =
        pmode === 'caro' ||
        pmode === 'sudoku' ||
        pmode === 'chess' ||
        pmode === 'blocks' ||
        pmode === 'jigsaw'
          ? pmode
          : undefined;
      const pStageParam = Number(params.get('pstage') || 0);
      const clearedForMode = validMode ? sim.getDisciplineStageInfo(validMode).clearedStages : 0;
      const maxAllowedPa = isDevHostAllowed
        ? MAX_MINIGAME_STAGE
        : Math.min(MAX_MINIGAME_STAGE, clearedForMode + 1);
      const safePStage =
        validMode && Number.isFinite(pStageParam) && pStageParam >= 1
          ? Math.min(maxAllowedPa, Math.floor(pStageParam))
          : undefined;
      const allowPaDevJump = Boolean(
        isDevHostAllowed && validMode && safePStage && safePStage > clearedForMode + 1
      );
      hud.openPuzzleArcadeDialog(validMode, safePStage, allowPaDevJump);
    }
  } else if (dlgParam === 'neighbors' || dlgParam === 'friends') {
    hud.openNeighborDialog();
  } else if (dlgParam === 'feast') {
    hud.openHarvestFeastDialog();
  } else if (dlgParam === 'cupinfo') {
    hud.openHouseCupIntroDialog();
  } else if (dlgParam === 'prophet' || dlgParam === 'newspaper') {
    hud.openDailyProphetDialog();
  } else if (dlgParam === 'express' || dlgParam === 'train') {
    hud.openHogwartsExpressDialog();
  } else if (dlgParam === 'dobby' || dlgParam === 'helper') {
    hud.openDobbyHelperDialog();
  } else if (dlgParam === 'river' || dlgParam === 'riverfishing' || dlgParam === 'ottery' || dlgParam === 'seafishing') {
    const rawBiome = params.get('biome');
    const validBiome =
      rawBiome === 'river_pond' || rawBiome === 'lotus_lake' || rawBiome === 'cornish_sea'
        ? rawBiome
        : undefined;
    hud.openRiverFishingDialog(validBiome);
  } else if (dlgParam === 'garden' || dlgParam === 'growgarden') {
    hud.openWorkshopDialog('garden');
  } else if (dlgParam === 'mine' || dlgParam === 'harvestmoon' || dlgParam === 'forge') {
    hud.openWorkshopDialog('mine');
  } else if (dlgParam === 'leaderboard') {
    const rawGame = params.get('lbgame');
    const mappedGame =
      rawGame === 'pikachu' || rawGame === 'onet'
        ? 'blocks'
        : rawGame === '2048' || rawGame === '9x9'
          ? 'sudoku'
          : rawGame === 'ghep-tranh'
            ? 'jigsaw'
            : rawGame === 'mines' || rawGame === 'domin' || rawGame === 'minesweeper'
              ? 'caro'
              : rawGame === 'fish' || rawGame === 'fishing' || rawGame === 'banca'
                ? 'chess'
                : rawGame === 'nongtrai' || rawGame === 'derby' || rawGame === 'vuon'
                  ? 'farm'
                  : rawGame === 'block-blast' || rawGame === 'khamngoc'
                    ? 'block_blast'
                    : rawGame === 'vuonthu'
                      ? 'pvz'
                      : rawGame === 'bubble-shooter' || rawGame === 'banbong' || rawGame === 'bubble'
                        ? 'bubble_shooter'
                        : rawGame;
    const validGame: LeaderboardGameId | undefined =
      mappedGame === 'match3' ||
      mappedGame === 'caro' ||
      mappedGame === 'sudoku' ||
      mappedGame === 'chess' ||
      mappedGame === 'blocks' ||
      mappedGame === 'jigsaw' ||
      mappedGame === 'block_blast' ||
      mappedGame === 'pvz' ||
      mappedGame === 'bubble_shooter' ||
      mappedGame === 'farm' ||
      mappedGame === 'seedquiz'
        ? mappedGame
        : undefined;
    const rawScope = params.get('lbscope');
    const validScope: LeaderboardScope | undefined =
      rawScope === 'valley' || rawScope === 'overall' || rawScope === 'friends' || rawScope === 'personal'
        ? rawScope
        : rawScope === 'total' || rawScope === 'all_time'
          ? 'overall'
          : undefined;
    hud.openLeaderboardDialog(validGame, validScope);
  } else if (dlgParam === 'roadmap') {
    (document.getElementById('btnOpenRoadmap') as HTMLButtonElement | null)?.click();
  } else if (!params.get('tour') && !params.get('visit') && !sim.isHeadmasterPreview) {
    try {
      // HPVN: the marker rides in the farm save
      const parsedResume = sim.state.activeMinigameResume;
      if (parsedResume) {
        const ageMs = Date.now() - Number(parsedResume.savedAt || 0);
        const pa = sim.state.puzzleArcade;
        if (ageMs >= 0 && ageMs <= 12 * 3600 * 1000) {
          if (
            parsedResume.dialog === 'puzzleArcade' &&
            parsedResume.mode === 'sudoku' &&
            pa.sudokuSession?.stage === pa.sudokuStage &&
            pa.sudokuSession.status !== 'lost'
          ) {
            hud.openPuzzleArcadeDialog('sudoku');
          } else if (
            parsedResume.dialog === 'puzzleArcade' &&
            parsedResume.mode === 'caro' &&
            pa.minesSession?.stage === pa.caroStage &&
            pa.minesSession.status !== 'lost'
          ) {
            hud.openPuzzleArcadeDialog('caro');
          } else if (
            parsedResume.dialog === 'puzzleArcade' &&
            parsedResume.mode === 'chess' &&
            pa.fishingSession?.stage === pa.chessStage &&
            pa.fishingSession.status !== 'lost'
          ) {
            hud.openPuzzleArcadeDialog('chess');
          } else if (
            parsedResume.dialog === 'puzzleArcade' &&
            parsedResume.mode === 'blocks' &&
            pa.onetSession?.stage === pa.blockStage &&
            pa.onetSession.status !== 'lost'
          ) {
            hud.openPuzzleArcadeDialog('blocks');
          } else if (
            parsedResume.dialog === 'puzzleArcade' &&
            parsedResume.mode === 'jigsaw' &&
            pa.jigsawSession?.stage === pa.jigsawStage &&
            pa.jigsawSession.status !== 'lost'
          ) {
            hud.openPuzzleArcadeDialog('jigsaw');
          } else if (
            parsedResume.dialog === 'match3' &&
            sim.state.match3.activeSession?.levelId === sim.state.match3.currentLevel
          ) {
            hud.openMatch3Dialog();
          } else {
            delete sim.state.activeMinigameResume;
            sim.saveToStorage();
          }
        } else {
          delete sim.state.activeMinigameResume;
          sim.saveToStorage();
        }
      }
    } catch {
      // Ignore a malformed marker
    }
  }
  const LEGACY_SHOWCASE_TOUR_MAP: Record<string, string> = {
    hagrid_valley: 'tour_hagrid',
    luna_valley: 'tour_luna',
    neville_valley: 'tour_sprout',
    hermione_valley: 'tour_molly',
    twins_valley: 'tour_twins',
  };
  const routeGardenTourOrVisit = (rawTarget: string): void => {
    const trimmed = String(rawTarget || '').trim();
    if (!trimmed) {
      hud.exitVisitFromHud();
      return;
    }
    const mappedTour =
      LEGACY_SHOWCASE_TOUR_MAP[trimmed] || (trimmed.startsWith('tour_') ? trimmed : '');
    if (mappedTour) {
      hud.enterHonorTourFromHud(mappedTour);
    } else if (
      trimmed.startsWith('player_') ||
      sim.ensureNeighborSocial().neighbors.some((n) => n.id === trimmed)
    ) {
      hud.enterVisitFromHud(trimmed);
    } else {
      hud.enterFlooMemberVisitFromHud(trimmed);
    }
  };

  const tourOrVisitParam = params.get('tour') || params.get('visit');
  if (tourOrVisitParam) {
    routeGardenTourOrVisit(tourOrVisitParam);
  }

  // Strip one-shot action/modal query params after consuming them so pressing F5 or returning
  // from a visit does not re-open stale dialogs or re-trigger tutorial resets.
  const TRANSIENT_BOOT_PARAMS = [
    'dialog',
    'm3level',
    'pmode',
    'pstage',
    'lbgame',
    'lbscope',
    'sqtab',
    'crop',
    'lang',
    'tier',
    'qformat',
    'sfilter',
    'tab',
    'fireworks',
    'tutorial',
    'tstep',
  ];
  if (TRANSIENT_BOOT_PARAMS.some((k) => params.has(k))) {
    const cleanedParams = new URLSearchParams(params);
    for (const k of TRANSIENT_BOOT_PARAMS) {
      cleanedParams.delete(k);
    }
    const nextQuery = cleanedParams.toString();
    const nextUrl = `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ''}${window.location.hash}`;
    window.history.replaceState(null, '', nextUrl);
  }
  if (sim.isTutorialActive() && !hasExplicitCamParam) {
    hud.panCameraToTutorialTarget();
  }
  hud.refreshAll();
  runtimeBootDurationMs = Math.max(0, Math.round(performance.now() - bootStartMs));

  window.addEventListener('hpvn:toast', (ev) => {
    const detail = (ev as CustomEvent<{ text?: string }>).detail;
    if (detail?.text) {
      hud.showToast(String(detail.text), '🔥');
    }
  });
  window.addEventListener('hpvn:tour-garden', (ev) => {
    const detail = (ev as CustomEvent<{ tourId?: string | null }>).detail;
    routeGardenTourOrVisit(String(detail?.tourId ?? ''));
  });
  window.addEventListener('hpvn:atmosphere', (ev) => {
    if (sim.isVisitingNeighbor) return;
    const rawMode = (ev as CustomEvent<{ mode?: string }>).detail?.mode;
    const mode = rawMode === 'auto' ? 'realtime' : rawMode;
    if (
      mode === 'realtime' ||
      mode === 'dawn' ||
      mode === 'day' ||
      mode === 'dusk' ||
      mode === 'night'
    ) {
      sim.state.settings.timeOverride = mode as TimeOverride;
      sim.saveToStorage();
      hud.refreshAll();
    }
  });
  window.addEventListener('hpvn:weather', (ev) => {
    if (sim.isVisitingNeighbor) return;
    const mode = (ev as CustomEvent<{ mode?: string }>).detail?.mode;
    if (
      mode === 'auto' ||
      mode === 'clear' ||
      mode === 'cloudy' ||
      mode === 'rain' ||
      mode === 'storm' ||
      mode === 'snow' ||
      mode === 'fog' ||
      mode === 'fireflies'
    ) {
      sim.state.settings.weatherOverride = mode as WeatherOverride;
      sim.saveToStorage();
      hud.refreshAll();
    }
  });

  let cachedFullscreenModalOpen = false;
  let cachedAnyDialogOpen = false;
  let pendingUiRefreshAfterFullscreen = false;

  sim.onTutorialStepChanged = () => {
    hud.tutorialMinimized = Boolean(sim.state.tutorial?.minimized);
    hud.panCameraToTutorialTarget();
  };
  sim.onUiChange = () => {
    if (cachedFullscreenModalOpen) {
      pendingUiRefreshAfterFullscreen = true;
      return;
    }
    hud.refreshAll();
    accessibility.refresh();
  };
  sim.onToast = (msg, icon) => {
    hud.showToast(msg, icon);
    if (msg.includes('Đạt Cấp') || msg.includes('lên cấp') || msg.includes('Lên Cấp')) {
      haptic('levelup');
    } else {
      haptic('light');
    }
    announce(msg);
  };
  sim.onBuildingTactile = (uid) => renderer.triggerSquash(uid);
  sim.onBuildingCompleted = (uid) => {
    renderer.triggerCompletionPop(uid);
    renderer.triggerSquash(uid);
  };
  sim.onRibbonUnveiled = (info) => {
    if (!document.querySelector('dialog[open]')) {
      introGlide = null;
      hud.rideCamUid = null;
      camDirector.panToGrid(cam, info.gx, info.gy, {
        targetZoom: Math.max(cam.zoom, 0.96),
        durationMs: 460,
        reducedMotion: renderer.reducedMotion,
      });
    }
    const pt = gridToScreen(info.gx, info.gy, cam, canvas.clientWidth, canvas.clientHeight, 36);
    renderer.triggerSquash(info.uid);
    renderer.triggerRibbonUnveilPop(info.uid, pt.sx, pt.sy);
    hud.showRibbonUnveilBanner(info);
    haptic('levelup');
  };
  sim.onZoneUnlocked = (_zoneId, cx, cy) => {
    if (!document.querySelector('dialog[open]')) {
      introGlide = null;
      hud.rideCamUid = null;
      camDirector.panToGrid(cam, cx, cy, {
        targetZoom: Math.min(cam.zoom, 0.86),
        durationMs: 620,
        reducedMotion: renderer.reducedMotion,
      });
    }
  };
  const hudArrivalPopAt = new WeakMap<HTMLElement, number>();
  const triggerHudArrivalPop = (el: HTMLElement | null): void => {
    if (!el || renderer.reducedMotion) return;
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const lastAt = hudArrivalPopAt.get(el) ?? 0;
    if (nowMs - lastAt < 90) return;
    hudArrivalPopAt.set(el, nowMs);
    el.classList.remove('hs-hud-arrival-pop');
    void el.offsetWidth;
    el.classList.add('hs-hud-arrival-pop');
  };
  const resolveHudArrivalTarget = (
    kind: 'galleons' | 'stars' | 'sand' | 'xp' | 'barn'
  ): HTMLElement | null => {
    if (kind === 'barn') {
      return hud.root.querySelector('#chipHudBarn') as HTMLElement | null;
    }
    if (kind === 'galleons') {
      return (hud.root.querySelector('#chipHudSickle') ??
        hud.root.querySelector('[data-fly-target="galleons"]')) as HTMLElement | null;
    }
    if (kind === 'stars') {
      return hud.root.querySelector('[data-fly-target="stars"]') as HTMLElement | null;
    }
    if (kind === 'sand') {
      return hud.root.querySelector('[data-fly-target="sand"]') as HTMLElement | null;
    }
    return (hud.root.querySelector('#chipHudLevel') ??
      hud.root.querySelector('[data-fly-target="xp"]')) as HTMLElement | null;
  };

  let barnArrivalSeq = 0;
  renderer.onBarnHarvestFlightArrive = () => {
    triggerHudArrivalPop(resolveHudArrivalTarget('barn'));
    audio.playHudArrivalClink('barn', barnArrivalSeq++);
  };

  const flyingCollectibles = new CrossLayerFlyingCollectibles(hud.root, {
    skipDefaultHudPulse: true,
    onArrival: (kind, idx) => {
      triggerHudArrivalPop(resolveHudArrivalTarget(kind));
      audio.playHudArrivalClink(kind, idx);
      if (idx === 0) haptic('light');
    },
  });

  sim.onRewardFly = (kind, amount, gx, gy) => {
    if (typeof gx === 'number' && typeof gy === 'number') {
      const pt = gridToScreen(gx, gy, cam, canvas.clientWidth, canvas.clientHeight, 32);
      const launched = flyingCollectibles.spawnBurstToHud(kind, amount, pt.sx, pt.sy);
      if (!launched) {
        hud.spawnFlyReward(kind, amount, pt.sx, pt.sy);
      }
    } else {
      const launched = flyingCollectibles.spawnBurstToHud(
        kind,
        amount,
        canvas.clientWidth * 0.5,
        canvas.clientHeight * 0.52
      );
      if (!launched) {
        hud.spawnFlyReward(kind, amount);
      }
    }
  };
  sim.onLevelUp = (lv) => {
    haptic('levelup');
    const info = getLevelInfo(lv);
    const unlockedNames = info.unlockedItemIds
      .map((id) => getCatalogItem(id)?.name)
      .filter(Boolean)
      .slice(0, 2)
      .join(', ');
    const unlockTag = unlockedNames
      ? ` · Mở: ${unlockedNames}`
      : info.milestoneNote
        ? ` · ${info.milestoneNote}`
        : '';
    hud.showToast(
      `Cấp Điền Trang ${lv.toLocaleString('vi-VN')} · +${info.rewardSickle.toLocaleString('vi-VN')} Sickle${unlockTag}`,
      '🌟'
    );
    hud.refreshAll();
  };

  const offlineReport = sim.processOfflineProgress();
  if (offlineReport) {
    hud.showOfflineModal(offlineReport);
  }

  if (
    !dlgParam &&
    !tourOrVisitParam &&
    !params.get('tutorial') &&
    !sim.isTutorialActive() &&
    !sim.isVisitingNeighbor &&
    !sim.isHeadmasterPreview &&
    !sim.state.activeMinigameResume &&
    !hud.hasShownHouseCupIntro
  ) {
    const openStartupDlg = app.querySelector('dialog[open]') as HTMLDialogElement | null;
    if (!openStartupDlg) {
      hud.openHouseCupIntroDialog();
    } else {
      openStartupDlg.addEventListener(
        'close',
        () => {
          if (!hud.hasShownHouseCupIntro && !sim.isVisitingNeighbor && !app.querySelector('dialog[open]')) {
            hud.openHouseCupIntroDialog();
          }
        },
        { once: true }
      );
    }
  }

  const notifyHpvnVisitHelpIfRealPlayer = (buildingUid: string): void => {
    const visitingNb = sim.getActiveVisitingNeighbor();
    if (!visitingNb?.remoteUserId) return;
    const latestMark = visitingNb.helpedMarksToday[visitingNb.helpedMarksToday.length - 1];
    window.dispatchEvent(
      new CustomEvent('hpvn:visit-help', {
        detail: {
          hostUid: visitingNb.remoteUserId,
          buildingUid,
          kind: latestMark?.kind || 'water_crop',
          noteText: latestMark?.noteText || 'Chúc vườn phép thuật bội thu!',
          helperName: sim.state.parkName || 'Hàng Xóm Hang Sóc',
          helperEmoji: '🧙‍♂️',
        },
      })
    );
  };

  let hoverTile: { gx: number; gy: number } | null = null;
  let isPointerDown = false;
  let isDraggingCam = false;
  let isPaintingTiles = false;
  let isErasingBrush = false;
  let canStartEraseBrush = false;
  let eraseStartGx = 0;
  let eraseStartGy = 0;
  let pressedOnPendingGhost = false;
  let isDraggingTouchGhost = false;
  let longPressJustActivated = false;
  let isSowingSeeds = false;
  let isStockingPastures = false;
  let lastSeedWarnAt = 0;
  let lastPastureWarnAt = 0;
  let pointerStartX = 0;
  let pointerStartY = 0;
  let camStartX = 0;
  let camStartY = 0;

  const LONG_PRESS_MOVE_MS = 430;
  let longPressMove: {
    uid: string;
    startMs: number;
    sx: number;
    sy: number;
    pointerType: string;
    timer: number;
  } | null = null;

  const cancelLongPressMove = () => {
    if (longPressMove) {
      window.clearTimeout(longPressMove.timer);
      longPressMove = null;
    }
  };

  const formatTouchConfirmLabelForItem = (item: CatalogItem): string => {
    const stashed = worldGetStashedDecorCount(sim, item);
    if (stashed > 0) return `${item.name} • Kho (0 Sickle)`;
    if (sim.state.sandboxMode) return `${item.name} • 0 Sickle`;
    const stars = sim.getEffectiveItemStarCost(item);
    if (stars > 0) return `${item.name} • ${stars} Sao`;
    return `${item.name} • ${item.cost.toLocaleString('vi-VN')} Sickle`;
  };

  const canStillAffordAnotherPlacement = (item: CatalogItem): boolean => {
    if (sim.state.sandboxMode) return true;
    if (worldGetStashedDecorCount(sim, item) > 0) return true;
    const stars = sim.getEffectiveItemStarCost(item);
    if (stars > 0) return (sim.state.match3?.stars ?? 0) >= stars;
    return sim.state.galleons >= item.cost;
  };

  const trySowPlotAt = (gx: number, gy: number, sx: number, sy: number): boolean => {
    const seedCropId = hud.activeSeedCropId;
    if (!seedCropId) return false;
    const nowMs = Date.now();
    const isEligiblePlot = (candUid: string | null | undefined) => {
      if (!candUid) return null;
      const cand = sim.state.buildings.find((x) => x.uid === candUid);
      if (!cand || cand.cropId || nowMs < cand.constructEndsAt) return null;
      return getCatalogItem(cand.itemId)?.isFarmlandPlot ? cand : null;
    };
    let b = isEligiblePlot(sim.grid[gy]?.[gx]?.buildingUid);
    if (!b) {
      let bestDist = Infinity;
      for (let i = renderer.hotspots.length - 1; i >= 0; i--) {
        const hs = renderer.hotspots[i];
        if (hs.kind !== 'building') continue;
        const dist = Math.hypot(sx - hs.sx, sy - hs.sy);
        if (dist <= Math.max(hs.radius * 1.35, 36) && dist < bestDist) {
          const cand = isEligiblePlot(hs.id);
          if (cand) {
            bestDist = dist;
            b = cand;
          }
        }
      }
    }
    if (!b) return false;

    const res = sim.plantCropOnPlot(b.uid, seedCropId);
    if (!res.ok) {
      if (res.needSeedAcquire) {
        isSowingSeeds = false;
        isPointerDown = false;
        hud.activeSeedCropId = null;
        hud.seedTrayOpen = false;
        hud.inspectSelection = null;
        hud.refreshAll();
        hud.openSeedQuizDialog(seedCropId, b.uid);
        return false;
      }
      const nowMs = Date.now();
      if (nowMs - lastSeedWarnAt > 1200) {
        lastSeedWarnAt = nowMs;
        hud.showToast(res.msg, '🪙');
      }
      return false;
    }
    if (!sim.state.sandboxMode && sim.getPlantableSeedCount(seedCropId) <= 0) {
      hud.activeSeedCropId = null;
    }
    const sowPt = getPlotScreenCenter(b);
    renderer.triggerSquash(b.uid);
    sim.audio.playSwipeSowNote(0, computeStereoPan(sowPt.sx));
    renderer.juiceFx.emitSeedScatter(sowPt.sx, sowPt.sy);
    if (hud.seedTrayOpen) {
      hud.seedTrayOpen = false;
      hud.renderSeedTray();
      hud.refreshFloatingBanner();
    } else if (!hud.activeSeedCropId) {
      hud.renderSeedTray();
      hud.refreshFloatingBanner();
    }
    return true;
  };

  const tryStockPastureAt = (gx: number, gy: number, sx: number, sy: number): boolean => {
    const animalId = hud.activePastureAnimalId;
    if (!animalId) return false;
    const nowMs = Date.now();
    const isEligiblePasture = (candUid: string | null | undefined) => {
      if (!candUid) return null;
      const cand = sim.state.buildings.find((x) => x.uid === candUid);
      if (!cand || cand.pastureAnimalId || nowMs < cand.constructEndsAt) return null;
      return getCatalogItem(cand.itemId)?.isAnimalPasturePlot ? cand : null;
    };
    let b = isEligiblePasture(sim.grid[gy]?.[gx]?.buildingUid);
    if (!b) {
      let bestDist = Infinity;
      for (let i = renderer.hotspots.length - 1; i >= 0; i--) {
        const hs = renderer.hotspots[i];
        if (hs.kind !== 'building') continue;
        const dist = Math.hypot(sx - hs.sx, sy - hs.sy);
        if (dist <= Math.max(hs.radius * 1.35, 36) && dist < bestDist) {
          const cand = isEligiblePasture(hs.id);
          if (cand) {
            bestDist = dist;
            b = cand;
          }
        }
      }
    }
    if (!b) return false;

    const res = sim.stockAnimalOnPasture(b.uid, animalId);
    if (!res.ok) {
      const nowMs = Date.now();
      if (nowMs - lastPastureWarnAt > 1200) {
        lastPastureWarnAt = nowMs;
        hud.showToast(res.msg, '🪙');
      }
      return false;
    }
    const pasturePt = getPlotScreenCenter(b);
    renderer.triggerSquash(b.uid);
    sim.audio.playSwipeSowNote(0, computeStereoPan(pasturePt.sx));
    if (hud.pastureTrayOpen) {
      hud.pastureTrayOpen = false;
      hud.renderPastureTray();
      hud.refreshFloatingBanner();
    }
    return true;
  };

  const computeStereoPan = (sx: number): number => {
    const w = Math.max(1, canvas.clientWidth || window.innerWidth || 1024);
    return Math.max(-0.85, Math.min(0.85, (sx / w) * 2 - 1));
  };

  const getPlotScreenCenter = (b: PlacedBuilding): { sx: number; sy: number } => {
    const it = getCatalogItem(b.itemId);
    const { bw, bh } = it ? sim.getBuildingFootprint(it, b.rotation) : { bw: 1, bh: 1 };
    const elev = sim.grid[b.gy]?.[b.gx]?.elevation ?? 0;
    return gridToScreen(
      b.gx + bw * 0.5,
      b.gy + bh * 0.5,
      cam,
      canvas.clientWidth,
      canvas.clientHeight,
      elev * ELEV_PX + 18
    );
  };

  const emitWorkshopCollectJuice = (
    prevGoods: ReadonlyArray<string>,
    remainingCount: number,
    srcSx: number,
    srcSy: number
  ): void => {
    const collectedCount = Math.max(0, prevGoods.length - remainingCount);
    if (collectedCount <= 0) return;
    const collected = prevGoods.slice(0, collectedCount);
    const barnAnchor = renderer.getBarnHudAnchor();
    const pan = computeStereoPan(srcSx);
    renderer.juiceFx.spawnHarvestBurstRing(srcSx, srcSy, '#fde047');
    for (let idx = 0; idx < collected.length; idx++) {
      const goodId = collected[idx];
      const goodMeta = FARM_GOODS[goodId as keyof typeof FARM_GOODS];
      const goodSprite = goodMeta ? sprites.get(goodMeta.iconKey) ?? null : null;
      const spreadX = (idx - (collected.length - 1) * 0.5) * 12;
      sim.audio.playWorkshopCollectNote(idx, pan);
      renderer.juiceFx.spawnHarvestFlight(
        srcSx + spreadX,
        srcSy,
        barnAnchor.x,
        barnAnchor.y,
        goodSprite,
        '#fde047',
        1
      );
    }
  };

  const scrollDailyProphetIntoView = (): void => {
    requestAnimationFrame(() => {
      const dlg = hud.root.querySelector('#workshopDialog') as HTMLElement | null;
      if (!dlg) return;
      const headings = dlg.querySelectorAll<HTMLElement>('h3.hs-section-title');
      for (const h of headings) {
        if (h.textContent?.includes('Nhật Báo Tiên Tri')) {
          h.scrollIntoView({
            behavior: renderer.reducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
          break;
        }
      }
    });
  };

  type CareSweepMode = 'harvest_crop' | 'water_crop' | 'harvest_pasture' | 'feed_pasture';
  let pendingCareSweep: {
    mode: CareSweepMode;
    initialUid: string;
    initialSx: number;
    initialSy: number;
    active: boolean;
    sweptUids: Set<string>;
  } | null = null;

  const detectCareablePlotAt = (
    gx: number,
    gy: number,
    sx: number,
    sy: number,
    modeFilter?: CareSweepMode
  ): { uid: string; mode: CareSweepMode } | null => {
    if (sim.isVisitingNeighbor) return null;
    const nowMs = Date.now();
    const candidateUids: string[] = [];
    const tileUid = sim.grid[gy]?.[gx]?.buildingUid;
    if (tileUid) candidateUids.push(tileUid);
    for (let i = renderer.hotspots.length - 1; i >= 0; i--) {
      const hs = renderer.hotspots[i];
      if (
        (hs.kind === 'water_crop' || hs.kind === 'feed_pasture' || hs.kind === 'building') &&
        Math.hypot(sx - hs.sx, sy - hs.sy) <= hs.radius
      ) {
        if (!candidateUids.includes(hs.id)) {
          candidateUids.push(hs.id);
        }
      }
    }
    for (const uid of candidateUids) {
      const b = sim.state.buildings.find((x) => x.uid === uid);
      if (!b || nowMs < b.constructEndsAt || b.awaitingUnveil) continue;
      const it = getCatalogItem(b.itemId);
      if (!it) continue;
      if (it.isFarmlandPlot && b.cropId && b.cropReadyAt) {
        const mode: CareSweepMode | null =
          nowMs >= b.cropReadyAt
            ? 'harvest_crop'
            : !b.cropWateredBoost
              ? 'water_crop'
              : null;
        if (mode && (!modeFilter || mode === modeFilter)) {
          return { uid, mode };
        }
      }
      if (it.isAnimalPasturePlot && b.pastureAnimalId && b.pastureReadyAt) {
        const mode: CareSweepMode | null =
          nowMs >= b.pastureReadyAt
            ? 'harvest_pasture'
            : !b.pastureFedBoost
              ? 'feed_pasture'
              : null;
        if (mode && (!modeFilter || mode === modeFilter)) {
          return { uid, mode };
        }
      }
    }
    return null;
  };

  const applyCareSweepPlot = (
    uid: string,
    mode: CareSweepMode,
    sx: number,
    sy: number,
    comboIndex = 0
  ): boolean => {
    const b = sim.state.buildings.find((x) => x.uid === uid);
    const prevCropId = b?.cropId ?? null;
    let ok = false;
    if (mode === 'harvest_crop') {
      ok = sim.harvestCropPlot(uid).ok;
    } else if (mode === 'water_crop') {
      ok = sim.waterCropPlot(uid).ok;
    } else if (mode === 'harvest_pasture') {
      ok = sim.harvestAnimalPasture(uid).ok;
    } else if (mode === 'feed_pasture') {
      ok = sim.feedAnimalPasture(uid).ok;
    }
    if (ok) {
      const pt = b ? getPlotScreenCenter(b) : { sx, sy };
      const pan = computeStereoPan(pt.sx);
      if (mode === 'harvest_crop') {
        const barnAnchor = renderer.getBarnHudAnchor();
        const cropSprite = prevCropId ? renderer.getCropIconImage(prevCropId) ?? null : null;
        sim.audio.playSwipeHarvestNote(comboIndex, pan);
        renderer.juiceFx.spawnHarvestFlight(
          pt.sx,
          pt.sy,
          barnAnchor.x,
          barnAnchor.y,
          cropSprite,
          '#fde047',
          2
        );
        renderer.juiceFx.spawnHarvestBurstRing(pt.sx, pt.sy, '#fde047');
        renderer.juiceFx.emitSwipeHarvestChaff(pt.sx, pt.sy, 90, -35);
      } else if (mode === 'water_crop') {
        sim.audio.playSwipeSowNote(comboIndex, pan);
        renderer.juiceFx.spawnHarvestBurstRing(pt.sx, pt.sy, '#38bdf8');
        renderer.juiceFx.emitWaterSplash(pt.sx, pt.sy);
      } else if (mode === 'harvest_pasture') {
        sim.audio.playSwipeHarvestNote(comboIndex, pan);
        renderer.juiceFx.spawnHarvestBurstRing(pt.sx, pt.sy, '#fde047');
        renderer.juiceFx.emitSwipeHarvestChaff(pt.sx, pt.sy, 85, -35, '#fef08a');
      } else if (mode === 'feed_pasture') {
        sim.audio.playSwipeSowNote(comboIndex, pan);
        renderer.juiceFx.spawnHarvestBurstRing(pt.sx, pt.sy, '#facc15');
        renderer.juiceFx.emitSeedScatter(pt.sx, pt.sy, 6);
      }
      renderer.triggerSquash(uid);
      renderer.notifyJuice('harvest', pt.sx, pt.sy);
      haptic('light');
    }
    return ok;
  };

  const finishCareSweep = (): boolean => {
    const sweep = pendingCareSweep;
    pendingCareSweep = null;
    if (!sweep || !sweep.active) {
      sim.batchOperationActive = false;
      return false;
    }
    sim.batchOperationActive = false;
    if (sweep.sweptUids.size > 0) {
      sim.checkAndToastAchievements();
      sim.saveToStorage();
      sim.onUiChange?.();
      hud.inspectSelection = null;
      hud.refreshAll();
    }
    return sweep.sweptUids.size > 0;
  };

  const finishBuildStroke = () => {
    sim.commitBuildStroke();
  };

  const runSingleBuildStroke = <T>(fn: () => T): T => {
    sim.beginBuildStroke();
    try {
      return fn();
    } finally {
      sim.commitBuildStroke();
    }
  };

  // V3 Multi-Touch Pinch-to-Zoom tracking + deferred touch brush guard (P1-4)
  const activePointers = new Map<number, { x: number; y: number }>();
  let prevPinchDist = 0;
  let wasPinching = false;
  let pendingTouchPaint: {
    timer: number;
    item: CatalogItem;
    gx: number;
    gy: number;
    rot: 0 | 1 | 2 | 3;
  } | null = null;

  const cancelPendingTouchPaint = () => {
    if (pendingTouchPaint) {
      window.clearTimeout(pendingTouchPaint.timer);
      pendingTouchPaint = null;
    }
  };

  // Hay Day Diegetic Radial Wheel + Visitor Popover + Fluid Swipe-Harvest/Water/Sow
  interface ActiveHayDaySwipe {
    tool: HayDayRadialToolKind;
    cropId: FarmCropId | null;
    pointerId: number;
    comboCount: number;
    sweptUids: Set<string>;
    points: HayDaySwipeVisualState['points'];
  }
  let activeHayDaySwipe: ActiveHayDaySwipe | null = null;
  let hayDayOverlayCamSnap: { x: number; y: number; zoom: number; rot: 0 | 1 | 2 | 3 } | null =
    null;

  const snapshotOverlayCam = (): void => {
    hayDayOverlayCamSnap = {
      x: cam.x,
      y: cam.y,
      zoom: cam.zoom,
      rot: cam.viewRot ?? 0,
    };
  };

  const emitPlacementDustAtGrid = (
    gx: number,
    gy: number,
    item: CatalogItem | undefined,
    rot: 0 | 1 | 2 | 3
  ): void => {
    const { bw, bh } = item ? sim.getBuildingFootprint(item, rot) : { bw: 1, bh: 1 };
    const elev = sim.grid[gy]?.[gx]?.elevation ?? 0;
    const pt = gridToScreen(
      gx + bw * 0.5,
      gy + bh * 0.5,
      cam,
      canvas.clientWidth,
      canvas.clientHeight,
      elev * ELEV_PX + 6
    );
    renderer.juiceFx.emitBuildDustPuff(pt.sx, pt.sy, Math.max(28, (bw + bh) * 14));
  };

  const computeSwipeVelocity = (
    points: HayDaySwipeVisualState['points'] | undefined
  ): { vx: number; vy: number } => {
    if (!points || points.length < 2) return { vx: 90, vy: -35 };
    const last = points[points.length - 1];
    const prev = points[Math.max(0, points.length - 3)];
    const dtSec = Math.max(0.016, (last.at - prev.at) / 1000);
    const vx = Math.max(-420, Math.min(420, (last.sx - prev.sx) / dtSec));
    const vy = Math.max(-420, Math.min(420, (last.sy - prev.sy) / dtSec));
    return Math.hypot(vx, vy) < 18 ? { vx: 90, vy: -35 } : { vx, vy };
  };

  const isEligibleFarmlandForHayDayTool = (
    b: PlacedBuilding | undefined,
    tool: HayDayRadialToolKind,
    nowMs: number,
    sweptUids?: Set<string>
  ): b is PlacedBuilding => {
    if (!b || nowMs < b.constructEndsAt || b.awaitingUnveil) return false;
    if (sweptUids?.has(b.uid)) return false;
    const it = getCatalogItem(b.itemId);
    if (tool === 'feed') {
      return Boolean(
        it?.isAnimalPasturePlot &&
          b.pastureAnimalId &&
          b.pastureReadyAt &&
          nowMs < b.pastureReadyAt &&
          !b.pastureFedBoost
      );
    }
    if (tool === 'pasture_harvest') {
      return Boolean(
        it?.isAnimalPasturePlot &&
          b.pastureAnimalId &&
          b.pastureReadyAt &&
          nowMs >= b.pastureReadyAt
      );
    }
    if (!it?.isFarmlandPlot) return false;
    if (tool === 'sickle') {
      return Boolean(b.cropId && b.cropReadyAt && nowMs >= b.cropReadyAt);
    }
    if (tool === 'water') {
      return Boolean(b.cropId && b.cropReadyAt && nowMs < b.cropReadyAt && !b.cropWateredBoost);
    }
    return !b.cropId;
  };

  const findEligibleFarmlandPlotForSwipe = (
    gx: number,
    gy: number,
    sx: number,
    sy: number,
    tool: HayDayRadialToolKind,
    sweptUids: Set<string>
  ): PlacedBuilding | null => {
    const nowMs = Date.now();
    const directUid = sim.grid[gy]?.[gx]?.buildingUid;
    if (directUid) {
      const directB = sim.state.buildings.find((x) => x.uid === directUid);
      if (isEligibleFarmlandForHayDayTool(directB, tool, nowMs, sweptUids)) {
        return directB;
      }
    }
    let best: PlacedBuilding | null = null;
    let bestDist = Infinity;
    for (let i = renderer.hotspots.length - 1; i >= 0; i--) {
      const hs = renderer.hotspots[i];
      if (
        hs.kind !== 'building' &&
        hs.kind !== 'bubble' &&
        hs.kind !== 'water_crop' &&
        hs.kind !== 'feed_pasture'
      ) {
        continue;
      }
      const dist = Math.hypot(sx - hs.sx, sy - hs.sy);
      if (dist <= Math.max(hs.radius * 1.35, 36) && dist < bestDist) {
        const cand = sim.state.buildings.find((x) => x.uid === hs.id);
        if (isEligibleFarmlandForHayDayTool(cand, tool, nowMs, sweptUids)) {
          bestDist = dist;
          best = cand;
        }
      }
    }
    if (best) return best;

    const screenFallbackRadius = Math.max(36, 44 * cam.zoom);
    for (const cand of sim.state.buildings) {
      if (!isEligibleFarmlandForHayDayTool(cand, tool, nowMs, sweptUids)) continue;
      const pt = getPlotScreenCenter(cand);
      const dist = Math.hypot(sx - pt.sx, sy - pt.sy);
      if (dist <= screenFallbackRadius && dist < bestDist) {
        bestDist = dist;
        best = cand;
      }
    }
    return best;
  };

  const applyHayDayToolToPlot = (
    b: PlacedBuilding,
    tool: HayDayRadialToolKind,
    cropId: FarmCropId | null,
    comboIndex: number,
    vx = 90,
    vy = -35
  ): { ok: boolean; stopSwipe: boolean; needSeedAcquire?: boolean; plotUid?: string } => {
    const plotPt = getPlotScreenCenter(b);
    const pan = computeStereoPan(plotPt.sx);
    if (tool === 'sickle') {
      const prevCropId = b.cropId;
      const res = sim.harvestCropPlot(b.uid);
      if (!res.ok) {
        const nowMs = Date.now();
        if (nowMs - lastSeedWarnAt > 1200) {
          lastSeedWarnAt = nowMs;
          hud.showToast(res.msg, '🌾');
        }
        return { ok: false, stopSwipe: true };
      }
      const barnAnchor = renderer.getBarnHudAnchor();
      const cropSprite = prevCropId ? renderer.getCropIconImage(prevCropId) ?? null : null;
      sim.audio.playSwipeHarvestNote(comboIndex, pan);
      renderer.juiceFx.spawnHarvestFlight(
        plotPt.sx,
        plotPt.sy,
        barnAnchor.x,
        barnAnchor.y,
        cropSprite,
        '#fde047',
        2
      );
      renderer.juiceFx.spawnHarvestBurstRing(plotPt.sx, plotPt.sy, '#fde047');
      renderer.juiceFx.emitSwipeHarvestChaff(plotPt.sx, plotPt.sy, vx, vy);
      renderer.triggerSquash(b.uid);
      haptic('light');
      return { ok: true, stopSwipe: false };
    }
    if (tool === 'water') {
      const res = sim.waterCropPlot(b.uid);
      if (!res.ok) return { ok: false, stopSwipe: false };
      sim.audio.playSwipeSowNote(comboIndex, pan);
      renderer.juiceFx.spawnHarvestBurstRing(plotPt.sx, plotPt.sy, '#38bdf8');
      renderer.juiceFx.emitWaterSplash(plotPt.sx, plotPt.sy);
      renderer.triggerSquash(b.uid);
      haptic('light');
      return { ok: true, stopSwipe: false };
    }
    if (tool === 'feed') {
      const res = sim.feedAnimalPasture(b.uid);
      if (!res.ok) return { ok: false, stopSwipe: false };
      sim.audio.playSwipeSowNote(comboIndex, pan);
      renderer.juiceFx.spawnHarvestBurstRing(plotPt.sx, plotPt.sy, '#facc15');
      renderer.juiceFx.emitSeedScatter(plotPt.sx, plotPt.sy, 6);
      renderer.triggerSquash(b.uid);
      haptic('light');
      return { ok: true, stopSwipe: false };
    }
    if (tool === 'pasture_harvest') {
      const res = sim.harvestAnimalPasture(b.uid);
      if (!res.ok) {
        const nowMs = Date.now();
        if (nowMs - lastPastureWarnAt > 1200) {
          lastPastureWarnAt = nowMs;
          hud.showToast(res.msg, '🐾');
        }
        return { ok: false, stopSwipe: true };
      }
      sim.audio.playSwipeHarvestNote(comboIndex, pan);
      renderer.juiceFx.spawnHarvestBurstRing(plotPt.sx, plotPt.sy, '#fde047');
      renderer.juiceFx.emitSwipeHarvestChaff(plotPt.sx, plotPt.sy, vx, vy, '#fef08a');
      renderer.triggerSquash(b.uid);
      haptic('light');
      return { ok: true, stopSwipe: false };
    }
    if (!cropId) return { ok: false, stopSwipe: true };
    const res = sim.plantCropOnPlot(b.uid, cropId);
    if (!res.ok) {
      if (res.needSeedAcquire) {
        return { ok: false, stopSwipe: true, needSeedAcquire: true, plotUid: b.uid };
      }
      const nowMs = Date.now();
      if (nowMs - lastSeedWarnAt > 1200) {
        lastSeedWarnAt = nowMs;
        hud.showToast(res.msg, '🪙');
      }
      return { ok: false, stopSwipe: true };
    }
    sim.audio.playSwipeSowNote(comboIndex, pan);
    renderer.juiceFx.spawnHarvestBurstRing(plotPt.sx, plotPt.sy, '#4ade80');
    renderer.juiceFx.emitSeedScatter(plotPt.sx, plotPt.sy);
    renderer.triggerSquash(b.uid);
    haptic('light');
    const outOfSeeds = !sim.state.sandboxMode && sim.getPlantableSeedCount(cropId) <= 0;
    return { ok: true, stopSwipe: outOfSeeds };
  };

  const finishHayDaySwipe = (): boolean => {
    const swipe = activeHayDaySwipe;
    activeHayDaySwipe = null;
    renderer.hayDaySwipeVisual = null;
    if (!swipe) return false;
    sim.batchOperationActive = false;
    if (swipe.comboCount > 0) {
      sim.checkAndToastAchievements();
      sim.saveToStorage();
      sim.onUiChange?.();
      hud.inspectSelection = null;
      hud.refreshAll();
    }
    return true;
  };

  const startHayDaySwipe = (
    tool: HayDayRadialToolKind,
    cropId: FarmCropId | null,
    startClientX: number,
    startClientY: number,
    pointerId: number,
    initialPlotUid: string
  ): void => {
    if (sim.isVisitingNeighbor) return;
    cancelPendingTouchPaint();
    cancelLongPressMove();
    finishCareSweep();
    isDraggingCam = false;
    isPointerDown = false;
    const rect = getCachedCanvasRect();
    const sx = startClientX - rect.left;
    const sy = startClientY - rect.top;
    const nowMs = Date.now();
    const swipe: ActiveHayDaySwipe = {
      tool,
      cropId,
      pointerId,
      comboCount: 0,
      sweptUids: new Set<string>(),
      points: [{ sx, sy, at: nowMs }],
    };
    activeHayDaySwipe = swipe;
    sim.batchOperationActive = true;
    renderer.hayDaySwipeVisual = {
      active: true,
      tool,
      cropId,
      x: sx,
      y: sy,
      points: swipe.points,
      comboCount: 0,
    };

    // Apply immediately to the originating plot so a quick sweep never misses the first tile
    const originB = sim.state.buildings.find((x) => x.uid === initialPlotUid);
    if (isEligibleFarmlandForHayDayTool(originB, tool, nowMs, swipe.sweptUids)) {
      swipe.sweptUids.add(originB.uid);
      const res = applyHayDayToolToPlot(originB, tool, cropId, swipe.comboCount);
      if (res.ok) {
        swipe.comboCount++;
        if (renderer.hayDaySwipeVisual) {
          renderer.hayDaySwipeVisual.comboCount = swipe.comboCount;
        }
      }
      if (res.stopSwipe) {
        finishHayDaySwipe();
        if (res.needSeedAcquire && cropId) {
          const targetPlotUid = res.plotUid ?? initialPlotUid;
          window.setTimeout(() => {
            hud.openSeedQuizDialog(cropId, targetPlotUid);
          }, 0);
        }
        return;
      }
    }

    // Also check whichever plot sits directly beneath the current drag pointer
    const gPos = screenToGrid(sx, sy, cam, rect.width, rect.height, sim.grid);
    const hitB = findEligibleFarmlandPlotForSwipe(gPos.gx, gPos.gy, sx, sy, tool, swipe.sweptUids);
    if (hitB) {
      swipe.sweptUids.add(hitB.uid);
      const res = applyHayDayToolToPlot(hitB, tool, cropId, swipe.comboCount);
      if (res.ok) {
        swipe.comboCount++;
        if (renderer.hayDaySwipeVisual) {
          renderer.hayDaySwipeVisual.comboCount = swipe.comboCount;
        }
      }
      if (res.stopSwipe) {
        finishHayDaySwipe();
        if (res.needSeedAcquire && cropId) {
          const targetPlotUid = res.plotUid ?? hitB.uid;
          window.setTimeout(() => {
            hud.openSeedQuizDialog(cropId, targetPlotUid);
          }, 0);
        }
      }
    }
  };

  window.addEventListener('pointermove', (e) => {
    if (gpuPointerTrackingEnabled) {
      gpuPointerClient.x = e.clientX;
      gpuPointerClient.y = e.clientY;
      gpuPointerClient.moved = true;
    }
    const swipe = activeHayDaySwipe;
    if (!swipe) return;
    if (typeof e.pointerId === 'number' && e.pointerId !== swipe.pointerId) return;
    const rect = getCachedCanvasRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const nowMs = Date.now();
    swipe.points.push({ sx, sy, at: nowMs });
    const cutoff = nowMs - 240;
    while (swipe.points.length > 1 && swipe.points[0].at < cutoff) {
      swipe.points.shift();
    }
    if (swipe.points.length > 48) {
      swipe.points.splice(0, swipe.points.length - 48);
    }
    renderer.hayDaySwipeVisual = {
      active: true,
      tool: swipe.tool,
      cropId: swipe.cropId,
      x: sx,
      y: sy,
      points: swipe.points,
      comboCount: swipe.comboCount,
    };

    const gPos = screenToGrid(sx, sy, cam, rect.width, rect.height, sim.grid);
    const hitB = findEligibleFarmlandPlotForSwipe(
      gPos.gx,
      gPos.gy,
      sx,
      sy,
      swipe.tool,
      swipe.sweptUids
    );
    if (!hitB) return;
    swipe.sweptUids.add(hitB.uid);
    const vel = computeSwipeVelocity(swipe.points);
    const res = applyHayDayToolToPlot(hitB, swipe.tool, swipe.cropId, swipe.comboCount, vel.vx, vel.vy);
    if (res.ok) {
      swipe.comboCount++;
      if (renderer.hayDaySwipeVisual) {
        renderer.hayDaySwipeVisual.comboCount = swipe.comboCount;
      }
    }
    if (res.stopSwipe) {
      const needCropId = swipe.cropId;
      finishHayDaySwipe();
      if (res.needSeedAcquire && needCropId) {
        const targetPlotUid = res.plotUid ?? hitB.uid;
        window.setTimeout(() => {
          hud.openSeedQuizDialog(needCropId, targetPlotUid);
        }, 0);
      }
    }
  });

  const hayDayOverlay = new HayDayDiegeticOverlayUI(app, sim, {
    onStartSwipeTool: (tool, cropId, startClientX, startClientY, pointerId, plotUid) => {
      hayDayOverlayCamSnap = null;
      startHayDaySwipe(tool, cropId, startClientX, startClientY, pointerId, plotUid);
    },
    onTapQuickAction: (tool, cropId, plotUid) => {
      hayDayOverlayCamSnap = null;
      const b = sim.state.buildings.find((x) => x.uid === plotUid);
      if (!b) return;
      const res = applyHayDayToolToPlot(b, tool, cropId, 0);
      if (res.needSeedAcquire && cropId) {
        hud.inspectSelection = null;
        hud.refreshAll();
        const targetPlotUid = b.uid;
        window.setTimeout(() => {
          hud.openSeedQuizDialog(cropId, targetPlotUid);
        }, 0);
        return;
      }
      hud.inspectSelection = null;
      hud.refreshAll();
    },
    onOpenFullSeedTray: (plotUid) => {
      hayDayOverlayCamSnap = null;
      hud.inspectSelection = null;
      hud.openSeedTray(undefined, plotUid);
    },
    onOpenPlotInspector: (plotUid) => {
      hayDayOverlayCamSnap = null;
      hud.clearBuildToolModes();
      hud.closeSeedTray();
      hud.closePastureTray();
      hud.inspectSelection = { kind: 'building', uid: plotUid };
      hud.refreshAll();
    },
    onUseMorningDew: (plotUid) => {
      hayDayOverlayCamSnap = null;
      const res = sim.useMorningDewPhial(plotUid);
      if (res.ok) {
        const b = sim.state.buildings.find((x) => x.uid === plotUid);
        renderer.triggerSquash(plotUid);
        if (b) {
          const pt = getPlotScreenCenter(b);
          sim.audio.playSwipeSowNote(2, computeStereoPan(pt.sx));
          renderer.juiceFx.spawnHarvestBurstRing(pt.sx, pt.sy, '#38bdf8');
        }
        haptic('light');
      } else {
        hud.showToast(res.msg, '💧');
      }
      hud.inspectSelection = null;
      hud.refreshAll();
    },
    onVisitorAccepted: (visitorId) => {
      hayDayOverlayCamSnap = null;
      const res = sim.acceptFarmVisitorOffer(visitorId);
      if (res.ok) {
        sim.audio.playWorkshopCollectNote(1, 0);
        hud.showToast(res.msg, '🪙');
        haptic('light');
      } else {
        hud.showToast(res.msg, '🪙');
      }
      hud.refreshAll();
    },
    onVisitorDismissed: (visitorId) => {
      hayDayOverlayCamSnap = null;
      const res = sim.dismissFarmVisitorOffer(visitorId);
      sim.audio.playClick();
      hud.showToast(res.msg, '🦉');
      hud.refreshAll();
    },
    onFeedPastureGourmet: (pastureUid) => {
      hayDayOverlayCamSnap = null;
      const res = sim.feedAnimalPastureGourmet(pastureUid);
      if (res.ok) {
        const b = sim.state.buildings.find((x) => x.uid === pastureUid);
        renderer.triggerSquash(pastureUid);
        if (b) {
          const pt = getPlotScreenCenter(b);
          sim.audio.playSwipeSowNote(3, computeStereoPan(pt.sx));
          renderer.juiceFx.spawnHarvestBurstRing(pt.sx, pt.sy, '#facc15');
          renderer.juiceFx.emitSeedScatter(pt.sx, pt.sy, 8);
        }
        haptic('light');
      }
      hud.showToast(res.msg, res.ok ? '🌽' : '🧺');
      hud.inspectSelection = null;
      hud.refreshAll();
    },
    onReviveOrchard: (orchardUid) => {
      hayDayOverlayCamSnap = null;
      const res = sim.reviveFruitTree(orchardUid);
      if (res.ok) {
        const b = sim.state.buildings.find((x) => x.uid === orchardUid);
        renderer.triggerSquash(orchardUid);
        if (b) {
          const pt = getPlotScreenCenter(b);
          sim.audio.playWorkshopCollectNote(2, computeStereoPan(pt.sx));
          renderer.juiceFx.spawnHarvestBurstRing(pt.sx, pt.sy, '#4ade80');
          renderer.juiceFx.emitSeedScatter(pt.sx, pt.sy, 9);
        }
        haptic('light');
      }
      hud.showToast(res.msg, res.ok ? '🍎' : '🌿');
      hud.inspectSelection = null;
      hud.refreshAll();
    },
  });

  const SNAP_NEIGHBOR_OFFSETS: ReadonlyArray<[number, number]> = [
    [0, -1],
    [-1, 0],
    [1, 0],
    [0, 1],
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ];

  const resolveBuildingPlacementTile = (
    item: CatalogItem,
    cursorGx: number,
    cursorGy: number,
    rot: 0 | 1 | 2 | 3,
    ignoreBuildingUid?: string
  ): { gx: number; gy: number } => {
    if (isDragPaintableItem(item)) {
      return { gx: cursorGx, gy: cursorGy };
    }
    const { bw, bh } = sim.getBuildingFootprint(item, rot);
    const baseGx = Math.max(0, Math.min(GRID_SIZE - bw, cursorGx - Math.floor((bw - 1) / 2)));
    const baseGy = Math.max(0, Math.min(GRID_SIZE - bh, cursorGy - Math.floor((bh - 1) / 2)));
    if (sim.canPlaceItem(item, baseGx, baseGy, rot, ignoreBuildingUid).ok) {
      return { gx: baseGx, gy: baseGy };
    }
    for (const [dx, dy] of SNAP_NEIGHBOR_OFFSETS) {
      const nx = baseGx + dx;
      const ny = baseGy + dy;
      if (nx < 0 || ny < 0 || nx + bw > GRID_SIZE || ny + bh > GRID_SIZE) continue;
      if (sim.canPlaceItem(item, nx, ny, rot, ignoreBuildingUid).ok) {
        return { gx: nx, gy: ny };
      }
    }
    return { gx: baseGx, gy: baseGy };
  };

  const findBestPreviewSpotNearCamera = (
    item: CatalogItem,
    rot: 0 | 1 | 2 | 3
  ): { gx: number; gy: number } | null => {
    const rect = getCachedCanvasRect();
    const viewW = rect.width || window.innerWidth || 1280;
    const viewH = rect.height || window.innerHeight || 720;
    const focus = screenToGrid(viewW * 0.5, viewH * 0.5, cam, viewW, viewH, sim.grid);
    const { bw, bh } = sim.getBuildingFootprint(item, rot);
    const centerGx = Math.max(0, Math.min(GRID_SIZE - bw, focus.gx - Math.floor((bw - 1) / 2)));
    const centerGy = Math.max(0, Math.min(GRID_SIZE - bh, focus.gy - Math.floor((bh - 1) / 2)));

    let bestNear: { gx: number; gy: number; score: number } | null = null;
    for (let dy = -9; dy <= 9; dy++) {
      for (let dx = -9; dx <= 9; dx++) {
        const gx = centerGx + dx;
        const gy = centerGy + dy;
        if (gx < 0 || gy < 0 || gx + bw > GRID_SIZE || gy + bh > GRID_SIZE) continue;
        if (!sim.canPlaceItem(item, gx, gy, rot).ok) continue;
        let roadBonus = 0;
        for (let ry = -1; ry <= bh && roadBonus === 0; ry++) {
          for (let rx = -1; rx <= bw; rx++) {
            const isCorner = (rx === -1 || rx === bw) && (ry === -1 || ry === bh);
            const isInside = rx >= 0 && rx < bw && ry >= 0 && ry < bh;
            if (isCorner || isInside) continue;
            if (sim.connectedPathTiles.has(`${gx + rx},${gy + ry}`)) {
              roadBonus = 8;
              break;
            }
          }
        }
        const score = roadBonus - Math.hypot(dx, dy);
        if (!bestNear || score > bestNear.score) {
          bestNear = { gx, gy, score };
        }
      }
    }
    if (bestNear) {
      return { gx: bestNear.gx, gy: bestNear.gy };
    }
    const smart = sim.findSmartSpotForStoryBuilding(item, rot);
    if (smart && sim.canPlaceItem(item, smart.gx, smart.gy, rot).ok) {
      return smart;
    }
    for (let gy = 0; gy <= GRID_SIZE - bh; gy++) {
      for (let gx = 0; gx <= GRID_SIZE - bw; gx++) {
        if (sim.canPlaceItem(item, gx, gy, rot).ok) {
          return { gx, gy };
        }
      }
    }
    return null;
  };

  hud.onBuildStateReset = () => {
    cancelPendingTouchPaint();
    hoverTile = null;
  };

  hud.onStartMoveBuilding = (uid) => {
    const mb = sim.state.buildings.find((x) => x.uid === uid);
    if (mb) {
      hoverTile = { gx: mb.gx, gy: mb.gy };
    }
  };

  hud.onRotateActivePlacement = () => {
    if (hud.moveModeActive && hud.movingBuildingUid) {
      const mb = sim.state.buildings.find((x) => x.uid === hud.movingBuildingUid);
      const mIt = mb ? getCatalogItem(mb.itemId) : undefined;
      if (mb && mIt) {
        const anchor = hud.pendingTouchTile ?? hoverTile ?? { gx: mb.gx, gy: mb.gy };
        const next = resolveBuildingPlacementTile(
          mIt,
          anchor.gx,
          anchor.gy,
          hud.rotation,
          hud.movingBuildingUid
        );
        hoverTile = next;
        if (hud.pendingTouchTile) {
          hud.pendingTouchTile = {
            gx: next.gx,
            gy: next.gy,
            label: hud.pendingTouchTile.label,
          };
        }
      }
      return;
    }
    if (hud.selectedCatalogItem && !isDragPaintableItem(hud.selectedCatalogItem)) {
      const anchor = hud.pendingTouchTile ?? hoverTile;
      if (anchor) {
        hoverTile = resolveBuildingPlacementTile(
          hud.selectedCatalogItem,
          anchor.gx,
          anchor.gy,
          hud.rotation
        );
      } else {
        hoverTile = findBestPreviewSpotNearCamera(hud.selectedCatalogItem, hud.rotation);
      }
      if (hud.pendingTouchTile && hoverTile) {
        hud.pendingTouchTile = {
          gx: hoverTile.gx,
          gy: hoverTile.gy,
          label: hud.pendingTouchTile.label,
        };
        hud.refreshTouchConfirmBar();
      }
    }
  };

  hud.onSelectCatalogItem = (item) => {
    hud.pendingTouchTile = null;
    hud.refreshTouchConfirmBar();
    const rect = getCachedCanvasRect();
    const viewW = rect.width || window.innerWidth || 1280;
    const viewH = rect.height || window.innerHeight || 720;
    if (isDragPaintableItem(item)) {
      const focus = screenToGrid(viewW * 0.5, viewH * 0.5, cam, viewW, viewH, sim.grid);
      hoverTile = { gx: focus.gx, gy: focus.gy };
      return;
    }
    const spot = findBestPreviewSpotNearCamera(item, hud.rotation);
    if (!spot) {
      const focus = screenToGrid(viewW * 0.5, viewH * 0.5, cam, viewW, viewH, sim.grid);
      hoverTile = resolveBuildingPlacementTile(item, focus.gx, focus.gy, hud.rotation);
    } else {
      hoverTile = { gx: spot.gx, gy: spot.gy };
      const { bw, bh } = sim.getBuildingFootprint(item, hud.rotation);
      const elev = sim.grid[spot.gy]?.[spot.gx]?.elevation ?? 0;
      const scr = gridToScreen(
        spot.gx + bw * 0.5,
        spot.gy + bh * 0.5,
        cam,
        viewW,
        viewH,
        elev * ELEV_PX
      );
      if (
        scr.sx < viewW * 0.18 ||
        scr.sx > viewW * 0.82 ||
        scr.sy < viewH * 0.2 ||
        scr.sy > viewH * 0.76
      ) {
        introGlide = null;
        camDirector.cancel();
        centerCameraOnGrid(cam, spot.gx + bw * 0.5, spot.gy + bh * 0.5);
      }
    }
    if (hoverTile && window.matchMedia?.('(pointer: coarse)')?.matches) {
      hud.pendingTouchTile = {
        gx: hoverTile.gx,
        gy: hoverTile.gy,
        label: formatTouchConfirmLabelForItem(item),
      };
      hud.refreshTouchConfirmBar();
    }
  };

  hud.onAutoPlaceSelected = () => {
    const placedItem = hud.selectedCatalogItem;
    if (!placedItem) return;
    const rot = hud.rotation;
    let target: { gx: number; gy: number } | null = null;
    if (hoverTile && sim.canPlaceItem(placedItem, hoverTile.gx, hoverTile.gy, rot).ok) {
      target = { gx: hoverTile.gx, gy: hoverTile.gy };
    } else {
      target = findBestPreviewSpotNearCamera(placedItem, rot);
    }

    if (!target) {
      const probe = sim.canPlaceItem(placedItem, 18, 24, rot);
      const { bw, bh } = sim.getBuildingFootprint(placedItem, rot);
      hud.showToast(
        probe.reason && !probe.reason.includes('Ô đất')
          ? probe.reason
          : `Chưa tìm thấy khoảng đất trống ${bw}×${bh} ô trong vùng đã mở khóa!`,
        '⚠️'
      );
      return;
    }

    const check = sim.canPlaceItem(placedItem, target.gx, target.gy, rot);
    if (!check.ok) {
      hud.showToast(check.reason ?? 'Không thể đặt tại ô này!', '⚠️');
      return;
    }
    const placedOk = runSingleBuildStroke(() =>
      sim.placeItem(placedItem, target!.gx, target!.gy, rot)
    );
    if (!placedOk) return;
    hud.recordRecentDecorItem(placedItem.id);
    const { bw, bh } = sim.getBuildingFootprint(placedItem, rot);
    introGlide = null;
    camDirector.cancel();
    centerCameraOnGrid(cam, target.gx + bw * 0.5, target.gy + bh * 0.5);
    emitPlacementDustAtGrid(target.gx, target.gy, placedItem, rot);
    hud.pendingTouchTile = null;
    if (!isRepeatableCatalogItem(placedItem)) {
      hud.selectedCatalogItem = null;
      hoverTile = null;
    } else {
      hoverTile = findBestPreviewSpotNearCamera(placedItem, rot);
    }
    hud.refreshAll();
    hud.showToast(`🔨 Đã khởi công "${placedItem.name}" thành công!`, '✨');
  };

  // Touch Confirm Bar handles both Move relocation and Touch Ghost Placement
  hud.onTouchConfirmPlace = () => {
    if (!hud.pendingTouchTile) return;
    const { gx, gy } = hud.pendingTouchTile;

    if (hud.moveModeActive && hud.movingBuildingUid) {
      const movingUid = hud.movingBuildingUid;
      const mb = sim.state.buildings.find((x) => x.uid === movingUid);
      const mIt = mb ? getCatalogItem(mb.itemId) : undefined;
      const res = runSingleBuildStroke(() =>
        sim.moveBuilding(movingUid, gx, gy, hud.rotation)
      );
      if (!res.ok) {
        hud.showToast(res.reason ?? 'Không thể đặt tại ô này!', '⚠️');
        return;
      }
      emitPlacementDustAtGrid(gx, gy, mIt, hud.rotation);
      if (hud.moveKeepActiveAfterDrop) {
        hud.movingBuildingUid = null;
        hud.pendingTouchTile = null;
        hoverTile = null;
      } else {
        hud.clearBuildToolModes();
        hoverTile = null;
      }
      hud.refreshAll();
      hud.showToast(`✋ Đã dời "${mIt?.name ?? 'công trình'}" sang vị trí mới!`, '✨');
      return;
    }

    if (hud.selectedCatalogItem && !isDragPaintableItem(hud.selectedCatalogItem)) {
      const placedItem = hud.selectedCatalogItem;
      const check = sim.canPlaceItem(placedItem, gx, gy, hud.rotation);
      if (!check.ok) {
        hud.showToast(check.reason ?? 'Không thể đặt tại ô này!', '⚠️');
        return;
      }
      const placedOk = runSingleBuildStroke(() =>
        sim.placeItem(placedItem, gx, gy, hud.rotation)
      );
      if (!placedOk) return;
      emitPlacementDustAtGrid(gx, gy, placedItem, hud.rotation);
      hud.recordRecentDecorItem(placedItem.id);
      if (isRepeatableCatalogItem(placedItem) && canStillAffordAnotherPlacement(placedItem)) {
        const nextSpot = findBestPreviewSpotNearCamera(placedItem, hud.rotation);
        if (nextSpot) {
          hoverTile = nextSpot;
          hud.pendingTouchTile = {
            gx: nextSpot.gx,
            gy: nextSpot.gy,
            label: formatTouchConfirmLabelForItem(placedItem),
          };
        } else {
          hud.selectedCatalogItem = null;
          hud.pendingTouchTile = null;
          hoverTile = null;
        }
      } else {
        hud.selectedCatalogItem = null;
        hud.pendingTouchTile = null;
        hoverTile = null;
        hud.showToast(`🔨 Đã khởi công "${placedItem.name}" thành công!`, '✨');
      }
      hud.refreshAll();
      return;
    }

    hud.pendingTouchTile = null;
    hud.refreshTouchConfirmBar();
  };

  hud.onTouchStashActiveBuilding = () => {
    if (!(hud.moveModeActive && hud.movingBuildingUid)) return;
    const res = sim.stashBuilding(hud.movingBuildingUid);
    if (res.ok) {
      if (hud.moveKeepActiveAfterDrop) {
        hud.movingBuildingUid = null;
        hud.pendingTouchTile = null;
        hoverTile = null;
      } else {
        hud.clearBuildToolModes();
        hoverTile = null;
      }
      hud.refreshAll();
    }
    hud.showToast(res.msg, res.ok ? '📦' : '⚠️');
  };

  hud.onTouchCancelPlace = () => {
    hoverTile = null;
  };

  const keysPressed = new Set<string>();
  window.addEventListener('keydown', (e) => {
    if (document.querySelector('dialog[open]')) {
      keysPressed.clear();
      return;
    }
    if (
      e.target instanceof HTMLInputElement ||
      e.target instanceof HTMLTextAreaElement ||
      e.target instanceof HTMLSelectElement ||
      (e.target instanceof HTMLElement && e.target.classList.contains('drag-handle'))
    ) {
      return;
    }
    keysPressed.add(e.key.toLowerCase());
  });
  window.addEventListener('keyup', (e) => {
    keysPressed.delete(e.key.toLowerCase());
  });
  window.addEventListener('blur', () => {
    keysPressed.clear();
  });

  canvas.addEventListener('pointermove', (e) => {
    if (activePointers.has(e.pointerId)) {
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }
    if (activeHayDaySwipe) return;

    const rect = getCachedCanvasRect();

    // Handle 2-finger Pinch-to-Zoom!
    if (activePointers.size >= 2) {
      hayDayOverlay.close();
      hayDayOverlayCamSnap = null;
      camDirector.cancel();
      cancelPendingTouchPaint();
      cancelLongPressMove();
      isPaintingTiles = false;
      isErasingBrush = false;
      canStartEraseBrush = false;
      pressedOnPendingGhost = false;
      isDraggingTouchGhost = false;
      wasPinching = true;
      const pts = Array.from(activePointers.values());
      const curDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const midX = (pts[0].x + pts[1].x) * 0.5 - rect.left;
      const midY = (pts[0].y + pts[1].y) * 0.5 - rect.top;
      if (prevPinchDist > 8 && curDist > 8) {
        const beforeWx = (midX - rect.width * 0.5) / cam.zoom + cam.x;
        const beforeWy = (midY - rect.height * 0.5) / cam.zoom + cam.y;
        const ratio = curDist / prevPinchDist;
        cam.zoom = Math.max(0.32, Math.min(2.15, cam.zoom * ratio));
        cam.x = beforeWx - (midX - rect.width * 0.5) / cam.zoom;
        cam.y = beforeWy - (midY - rect.height * 0.5) / cam.zoom;
      }
      prevPinchDist = curDist;
      return;
    }

    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    // 1. Cozy Hover-Sweep Bubble Harvesting (skip ripe farmland plots & ready workshop goods so Hay Day Radial Wheel & collect flights trigger cleanly)
    if (!sim.isVisitingNeighbor && !isDraggingCam && !activeHayDaySwipe && !hud.movingBuildingUid && !hud.pincerActive) {
      for (const hs of renderer.hotspots) {
        if (hs.kind === 'bubble' && Math.hypot(sx - hs.sx, sy - hs.sy) <= hs.radius) {
          const hb = sim.state.buildings.find((x) => x.uid === hs.id);
          const hItem = hb ? getCatalogItem(hb.itemId) : undefined;
          if (
            hItem?.isFarmlandPlot ||
            hItem?.isAnimalPasturePlot ||
            (hb?.readyFarmGoods && hb.readyFarmGoods.length > 0)
          ) {
            continue;
          }
          sim.harvestBuildingBubble(hs.id);
        }
      }
    }

    const gPos = screenToGrid(sx, sy, cam, rect.width, rect.height, sim.grid);
    if (!hud.pendingTouchTile) {
      if (hud.selectedCatalogItem && !isDragPaintableItem(hud.selectedCatalogItem)) {
        hoverTile = resolveBuildingPlacementTile(
          hud.selectedCatalogItem,
          gPos.gx,
          gPos.gy,
          hud.rotation
        );
      } else if (hud.moveModeActive && hud.movingBuildingUid) {
        const mb = sim.state.buildings.find((x) => x.uid === hud.movingBuildingUid);
        const mIt = mb ? getCatalogItem(mb.itemId) : undefined;
        hoverTile = mIt
          ? resolveBuildingPlacementTile(mIt, gPos.gx, gPos.gy, hud.rotation, hud.movingBuildingUid)
          : { gx: gPos.gx, gy: gPos.gy };
      } else {
        hoverTile = { gx: gPos.gx, gy: gPos.gy };
      }
    }

    if (!isPointerDown) return;

    const moveDistFromStart = Math.hypot(e.clientX - pointerStartX, e.clientY - pointerStartY);
    if (longPressMove && moveDistFromStart > 8) {
      cancelLongPressMove();
    }

    if (pressedOnPendingGhost && !isDraggingTouchGhost && moveDistFromStart > 6) {
      isDraggingTouchGhost = true;
    }

    if (isDraggingTouchGhost && activePointers.size === 1) {
      if (hud.moveModeActive && hud.movingBuildingUid) {
        const mb = sim.state.buildings.find((x) => x.uid === hud.movingBuildingUid);
        const mIt = mb ? getCatalogItem(mb.itemId) : undefined;
        const nextTile = mIt
          ? resolveBuildingPlacementTile(mIt, gPos.gx, gPos.gy, hud.rotation, hud.movingBuildingUid)
          : { gx: gPos.gx, gy: gPos.gy };
        hoverTile = nextTile;
        if (hud.pendingTouchTile) {
          hud.pendingTouchTile = {
            gx: nextTile.gx,
            gy: nextTile.gy,
            label: hud.pendingTouchTile.label,
          };
          hud.refreshTouchConfirmBar();
        }
        return;
      }
      if (hud.selectedCatalogItem && !isDragPaintableItem(hud.selectedCatalogItem)) {
        const nextTile = resolveBuildingPlacementTile(
          hud.selectedCatalogItem,
          gPos.gx,
          gPos.gy,
          hud.rotation
        );
        hoverTile = nextTile;
        if (hud.pendingTouchTile) {
          hud.pendingTouchTile = {
            gx: nextTile.gx,
            gy: nextTile.gy,
            label: hud.pendingTouchTile.label,
          };
          hud.refreshTouchConfirmBar();
        }
        return;
      }
    }

    if (canStartEraseBrush && hud.bulldozerActive && activePointers.size === 1 && !wasPinching) {
      if (!isErasingBrush && moveDistFromStart > 7) {
        isErasingBrush = true;
        sim.eraseBrushAtTile(eraseStartGx, eraseStartGy);
      }
      if (isErasingBrush) {
        sim.eraseBrushAtTile(gPos.gx, gPos.gy);
        return;
      }
    }

    if (
      pendingTouchPaint &&
      activePointers.size === 1 &&
      moveDistFromStart > 8
    ) {
      const first = pendingTouchPaint;
      cancelPendingTouchPaint();
      isPaintingTiles = true;
      if (sim.placeItem(first.item, first.gx, first.gy, first.rot)) {
        hud.recordRecentDecorItem(first.item.id);
      }
    }

    if (isPaintingTiles && hud.selectedCatalogItem) {
      if (sim.placeItem(hud.selectedCatalogItem, gPos.gx, gPos.gy, hud.rotation)) {
        hud.recordRecentDecorItem(hud.selectedCatalogItem.id);
      }
      return;
    }

    if (isSowingSeeds && hud.activeSeedCropId) {
      trySowPlotAt(gPos.gx, gPos.gy, sx, sy);
      return;
    }

    if (isStockingPastures && hud.activePastureAnimalId) {
      tryStockPastureAt(gPos.gx, gPos.gy, sx, sy);
      return;
    }

    if (pendingCareSweep && activePointers.size === 1 && !wasPinching) {
      const moveDist = Math.hypot(e.clientX - pointerStartX, e.clientY - pointerStartY);
      if (!pendingCareSweep.active && moveDist > 7) {
        pendingCareSweep.active = true;
        sim.batchOperationActive = true;
        if (
          applyCareSweepPlot(
            pendingCareSweep.initialUid,
            pendingCareSweep.mode,
            pendingCareSweep.initialSx,
            pendingCareSweep.initialSy,
            pendingCareSweep.sweptUids.size
          )
        ) {
          pendingCareSweep.sweptUids.add(pendingCareSweep.initialUid);
        }
      }
      if (pendingCareSweep.active) {
        const hit = detectCareablePlotAt(gPos.gx, gPos.gy, sx, sy, pendingCareSweep.mode);
        if (hit && !pendingCareSweep.sweptUids.has(hit.uid)) {
          if (applyCareSweepPlot(hit.uid, hit.mode, sx, sy, pendingCareSweep.sweptUids.size)) {
            pendingCareSweep.sweptUids.add(hit.uid);
          }
        }
        return;
      }
    }

    const dx = e.clientX - pointerStartX;
    const dy = e.clientY - pointerStartY;
    const dragThresholdPx =
      (hud.selectedCatalogItem && !isDragPaintableItem(hud.selectedCatalogItem)) ||
      (hud.moveModeActive && Boolean(hud.movingBuildingUid))
        ? 14
        : 5;
    if (Math.hypot(dx, dy) > dragThresholdPx) {
      isDraggingCam = true;
      hud.rideCamUid = null;
      if (hayDayOverlay.isOpen()) {
        hayDayOverlay.close();
        hayDayOverlayCamSnap = null;
      }
    }
    if (isDraggingCam) {
      introGlide = null;
      camDirector.cancel();
      cam.x = camStartX - dx / cam.zoom;
      cam.y = camStartY - dy / cam.zoom;
    }
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (activeHayDaySwipe) return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointers.size >= 2) {
      hayDayOverlay.close();
      hayDayOverlayCamSnap = null;
      cancelPendingTouchPaint();
      cancelLongPressMove();
      finishCareSweep();
      const pts = Array.from(activePointers.values());
      prevPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      wasPinching = true;
      isPaintingTiles = false;
      isErasingBrush = false;
      canStartEraseBrush = false;
      pressedOnPendingGhost = false;
      isDraggingTouchGhost = false;
      return;
    }

    // Build Mode transaction: mở 1 undo-stroke cho toàn bộ thao tác kéo/chuột hiện tại
    // (build, move, remove, brush care). Idempotent + no-op trong visitor mode.
    sim.beginBuildStroke();

    if (e.button !== 0 && e.button !== 2) return;
    const rect = getCachedCanvasRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const gPos = screenToGrid(sx, sy, cam, rect.width, rect.height, sim.grid);
    if (!hud.pendingTouchTile) {
      if (hud.selectedCatalogItem && !isDragPaintableItem(hud.selectedCatalogItem)) {
        hoverTile = resolveBuildingPlacementTile(
          hud.selectedCatalogItem,
          gPos.gx,
          gPos.gy,
          hud.rotation
        );
      } else if (hud.moveModeActive && hud.movingBuildingUid) {
        const mb = sim.state.buildings.find((x) => x.uid === hud.movingBuildingUid);
        const mIt = mb ? getCatalogItem(mb.itemId) : undefined;
        hoverTile = mIt
          ? resolveBuildingPlacementTile(mIt, gPos.gx, gPos.gy, hud.rotation, hud.movingBuildingUid)
          : { gx: gPos.gx, gy: gPos.gy };
      } else {
        hoverTile = { gx: gPos.gx, gy: gPos.gy };
      }
    }

    isPointerDown = true;
    isDraggingCam = false;
    isErasingBrush = false;
    canStartEraseBrush = false;
    pressedOnPendingGhost = false;
    isDraggingTouchGhost = false;
    longPressJustActivated = false;
    cancelLongPressMove();
    pointerStartX = e.clientX;
    pointerStartY = e.clientY;
    camStartX = cam.x;
    camStartY = cam.y;

    // Allow grabbing and sliding an active pending ghost footprint directly on touch!
    if (e.button === 0 && hud.pendingTouchTile && !hud.hasOpenFloatingTray()) {
      const ghostItem =
        hud.selectedCatalogItem ??
        (hud.moveModeActive && hud.movingBuildingUid
          ? getCatalogItem(
              sim.state.buildings.find((x) => x.uid === hud.movingBuildingUid)?.itemId ?? ''
            ) ?? null
          : null);
      if (ghostItem && !isDragPaintableItem(ghostItem)) {
        const { bw, bh } = sim.getBuildingFootprint(ghostItem, hud.rotation);
        const pt = hud.pendingTouchTile;
        if (
          gPos.gx >= pt.gx - 1 &&
          gPos.gx <= pt.gx + bw &&
          gPos.gy >= pt.gy - 1 &&
          gPos.gy <= pt.gy + bh
        ) {
          pressedOnPendingGhost = true;
        }
      }
    }

    const item = hud.selectedCatalogItem;
    if (e.button === 0 && hud.bulldozerActive && !hud.hasOpenFloatingTray()) {
      isPaintingTiles = false;
      isSowingSeeds = false;
      isStockingPastures = false;
      canStartEraseBrush = true;
      eraseStartGx = gPos.gx;
      eraseStartGy = gPos.gy;
    } else if (e.button === 0 && item && isDragPaintableItem(item) && !hud.hasOpenFloatingTray()) {
      if (e.pointerType === 'touch') {
        cancelPendingTouchPaint();
        isPaintingTiles = false;
        const rotSnap = hud.rotation;
        pendingTouchPaint = {
          item,
          gx: gPos.gx,
          gy: gPos.gy,
          rot: rotSnap,
          timer: window.setTimeout(() => {
            pendingTouchPaint = null;
            if (activePointers.size === 1 && !wasPinching && isPointerDown) {
              isPaintingTiles = true;
              if (sim.placeItem(item, gPos.gx, gPos.gy, rotSnap)) {
                hud.recordRecentDecorItem(item.id);
              }
            }
          }, 75),
        };
      } else {
        isPaintingTiles = true;
        if (sim.placeItem(item, gPos.gx, gPos.gy, hud.rotation)) {
          hud.recordRecentDecorItem(item.id);
        }
      }
      isSowingSeeds = false;
      isStockingPastures = false;
    } else if (
      e.button === 0 &&
      hud.activeSeedCropId &&
      !hud.selectedCatalogItem &&
      !hud.moveModeActive &&
      !hud.bulldozerActive &&
      !hud.pincerActive &&
      trySowPlotAt(gPos.gx, gPos.gy, sx, sy)
    ) {
      isPaintingTiles = false;
      isSowingSeeds = true;
      isStockingPastures = false;
    } else if (
      e.button === 0 &&
      hud.activePastureAnimalId &&
      !hud.selectedCatalogItem &&
      !hud.moveModeActive &&
      !hud.bulldozerActive &&
      !hud.pincerActive &&
      tryStockPastureAt(gPos.gx, gPos.gy, sx, sy)
    ) {
      isPaintingTiles = false;
      isSowingSeeds = false;
      isStockingPastures = true;
    } else {
      isPaintingTiles = false;
      isSowingSeeds = false;
      isStockingPastures = false;
      if (
        e.button === 0 &&
        !sim.isVisitingNeighbor &&
        !hud.selectedCatalogItem &&
        !hud.activeSeedCropId &&
        !hud.activePastureAnimalId &&
        !hud.moveModeActive &&
        !hud.bulldozerActive &&
        !hud.pincerActive &&
        !hud.hasOpenFloatingTray()
      ) {
        const careTarget = detectCareablePlotAt(gPos.gx, gPos.gy, sx, sy);
        pendingCareSweep = careTarget
          ? {
              mode: careTarget.mode,
              initialUid: careTarget.uid,
              initialSx: sx,
              initialSy: sy,
              active: false,
              sweptUids: new Set<string>(),
            }
          : null;

        // Long-Press (~430ms) on any movable placed building lifts it into Move Mode directly!
        if (!hud.photoModeActive) {
          const hitPriorityBubble = renderer.hotspots.some(
            (hs) =>
              (hs.kind === 'owl_post' ||
                hs.kind === 'visitor_gift' ||
                hs.kind === 'neighbor_help' ||
                hs.kind === 'home_lantern' ||
                hs.kind === 'unveil_building' ||
                hs.kind === 'hayday_visitor' ||
                hs.kind === 'hayday_stand' ||
                hs.kind === 'hayday_newspaper' ||
                hs.kind === 'hayday_cargo_boat' ||
                hs.kind === 'hayday_orchard_revive' ||
                hs.kind === 'bubble') &&
              Math.hypot(sx - hs.sx, sy - hs.sy) <= hs.radius
          );
          if (!hitPriorityBubble) {
            let holdUid = sim.grid[gPos.gy]?.[gPos.gx]?.buildingUid ?? null;
            if (!holdUid) {
              let bestDist = Infinity;
              for (let i = renderer.hotspots.length - 1; i >= 0; i--) {
                const hs = renderer.hotspots[i];
                if (hs.kind !== 'building') continue;
                const d = Math.hypot(sx - hs.sx, sy - hs.sy);
                if (d <= hs.radius && d < bestDist) {
                  bestDist = d;
                  holdUid = hs.id;
                }
              }
            }
            const holdB = holdUid ? sim.state.buildings.find((x) => x.uid === holdUid) : null;
            if (holdB && !holdB.isIndestructible) {
              const pType = e.pointerType;
              longPressMove = {
                uid: holdB.uid,
                startMs: performance.now(),
                sx,
                sy,
                pointerType: pType,
                timer: window.setTimeout(() => {
                  const activeHold = longPressMove;
                  longPressMove = null;
                  if (!activeHold || !isPointerDown || wasPinching || activePointers.size > 1) {
                    return;
                  }
                  const curB = sim.state.buildings.find((x) => x.uid === activeHold.uid);
                  if (!curB || curB.isIndestructible || sim.isVisitingNeighbor) return;
                  pendingCareSweep = null;
                  sim.batchOperationActive = false;
                  const curIt = getCatalogItem(curB.itemId);
                  hud.clearBuildToolModes();
                  hud.inspectSelection = null;
                  hud.moveModeActive = true;
                  hud.moveKeepActiveAfterDrop = false;
                  hud.movingBuildingUid = curB.uid;
                  hud.rotation = curB.rotation;
                  hoverTile = { gx: curB.gx, gy: curB.gy };
                  if (activeHold.pointerType === 'touch') {
                    hud.pendingTouchTile = {
                      gx: curB.gx,
                      gy: curB.gy,
                      label: curIt?.name ?? 'Dời công trình',
                    };
                    pressedOnPendingGhost = true;
                    isDraggingTouchGhost = true;
                  }
                  longPressJustActivated = true;
                  renderer.triggerSquash(curB.uid);
                  sim.audio.playClick();
                  haptic('light');
                  hud.refreshAll();
                  hud.showToast(
                    `✋ Đã nhấc "${curIt?.name ?? 'công trình'}" — kéo tới ô mới để đặt!`,
                    '✋'
                  );
                }, LONG_PRESS_MOVE_MS),
              };
            }
          }
        }
      } else {
        pendingCareSweep = null;
      }
    }
  });

  const clearPointer = (pointerId: number) => {
    activePointers.delete(pointerId);
    if (activePointers.size < 2) {
      prevPinchDist = 0;
    }
  };

  window.addEventListener('pointercancel', (e) => {
    finishHayDaySwipe();
    hayDayOverlay.close();
    hayDayOverlayCamSnap = null;
    cancelPendingTouchPaint();
    cancelLongPressMove();
    finishCareSweep();
    sim.cancelBuildStroke();
    clearPointer(e.pointerId);
    isPointerDown = false;
    isDraggingCam = false;
    isPaintingTiles = false;
    isErasingBrush = false;
    canStartEraseBrush = false;
    pressedOnPendingGhost = false;
    isDraggingTouchGhost = false;
    longPressJustActivated = false;
    isSowingSeeds = false;
    isStockingPastures = false;
    wasPinching = false;
  });

  window.addEventListener('pointerup', (e) => {
    clearPointer(e.pointerId);
    cancelLongPressMove();
    if (activeHayDaySwipe && activeHayDaySwipe.pointerId === e.pointerId) {
      finishHayDaySwipe();
      return;
    }
    if (wasPinching) {
      cancelPendingTouchPaint();
      finishCareSweep();
      finishBuildStroke();
      if (activePointers.size === 0) {
        wasPinching = false;
        isPointerDown = false;
        isDraggingCam = false;
        isErasingBrush = false;
        canStartEraseBrush = false;
        pressedOnPendingGhost = false;
        isDraggingTouchGhost = false;
        longPressJustActivated = false;
        isSowingSeeds = false;
        isStockingPastures = false;
      }
      return;
    }

    if (!isPointerDown) return;
    const wasCareSweeping = finishCareSweep();
    const wasErasingBrush = isErasingBrush;
    const wasDraggingGhost = isDraggingTouchGhost;
    const wasLongPressLift = longPressJustActivated;
    let flushedTouchPaint = false;
    if (pendingTouchPaint && !isDraggingCam && e.target === canvas) {
      const first = pendingTouchPaint;
      cancelPendingTouchPaint();
      const check = sim.canPlaceItem(first.item, first.gx, first.gy, first.rot);
      if (!check.ok) {
        finishBuildStroke();
        isPointerDown = false;
        isDraggingCam = false;
        isPaintingTiles = false;
        isErasingBrush = false;
        canStartEraseBrush = false;
        pressedOnPendingGhost = false;
        isDraggingTouchGhost = false;
        longPressJustActivated = false;
        isSowingSeeds = false;
        isStockingPastures = false;
        hud.showToast(check.reason ?? 'Không thể đặt tại ô này!', '⚠️');
        return;
      }
      if (sim.placeItem(first.item, first.gx, first.gy, first.rot)) {
        hud.recordRecentDecorItem(first.item.id);
      }
      flushedTouchPaint = true;
    } else {
      cancelPendingTouchPaint();
    }
    // Commit stroke build SAU khi flush touch paint (placeItem có thể tạo mutation mới).
    finishBuildStroke();

    const wasDragging = isDraggingCam;
    const wasPainting =
      isPaintingTiles ||
      flushedTouchPaint ||
      wasErasingBrush ||
      isSowingSeeds ||
      isStockingPastures ||
      wasCareSweeping;
    const paintedBuild = isPaintingTiles || flushedTouchPaint;
    isPointerDown = false;
    isDraggingCam = false;
    isPaintingTiles = false;
    isErasingBrush = false;
    canStartEraseBrush = false;
    pressedOnPendingGhost = false;
    isDraggingTouchGhost = false;
    longPressJustActivated = false;
    isSowingSeeds = false;
    isStockingPastures = false;

    if (wasErasingBrush) {
      hud.refreshDock();
      return;
    }
    if (wasLongPressLift || wasDraggingGhost) {
      hud.refreshTouchConfirmBar();
      hud.refreshFloatingBanner();
      return;
    }

    if (paintedBuild && hud.selectedCatalogItem && !isBrushItem(hud.selectedCatalogItem)) {
      hud.selectedCatalogItem = null; // HPVN: a stray tap must not buy another one
      hud.refreshAll();
    }

    if (wasDragging || wasPainting) return;

    // Right click cancels active build / move / pincer / bulldoze / seed brush / inspector cleanly
    if (e.button === 2) {
      hayDayOverlay.close();
      hayDayOverlayCamSnap = null;
      hud.clearBuildToolModes();
      hud.closeSeedTray();
      hud.closePastureTray();
      hud.collapseBuildDock();
      hud.closeHudPopovers();
      hud.inspectSelection = null;
      hud.refreshAll();
      return;
    }

    if (e.target !== canvas) return;
    const prevPendingSowPlotUid = hud.pendingSowPlotUid;
    const prevPendingStockPastureUid = hud.pendingStockPastureUid;
    const prevActiveSeedCropId = hud.activeSeedCropId;
    const prevActivePastureAnimalId = hud.activePastureAnimalId;
    hud.closeHudPopovers();
    if (hud.hasOpenFloatingTray()) {
      hud.hideOpenFloatingTrays();
      if (
        hud.selectedCatalogItem ||
        hud.moveModeActive ||
        hud.bulldozerActive ||
        hud.pincerActive
      ) {
        hud.refreshAll();
        return;
      }
      if (
        prevActiveSeedCropId &&
        (sim.state.sandboxMode || sim.getSeedCount(prevActiveSeedCropId) > 0)
      ) {
        hud.activeSeedCropId = prevActiveSeedCropId;
      }
      if (prevActivePastureAnimalId) {
        hud.activePastureAnimalId = prevActivePastureAnimalId;
      }
      hud.renderSeedTray();
      hud.renderPastureTray();
      hud.refreshFloatingBanner();
    }
    const rect = getCachedCanvasRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const gPos = screenToGrid(sx, sy, cam, rect.width, rect.height, sim.grid);
    const isTouch = e.pointerType === 'touch';

    // 0. Pincer Dispatch Mode (dispatch staff directly to clicked tile!)
    if (hud.pincerActive) {
      const target =
        hud.pincerPicked ??
        (sim.staff[0]
          ? { kind: 'staff' as const, id: sim.staff[0].id, label: sim.staff[0].name }
          : null);
      if (target) {
        sim.dropPickedEntity(target.kind, target.id, gPos.gx, gPos.gy);
      }
      hud.clearBuildToolModes();
      hud.refreshAll();
      return;
    }

    // 1. Bulldozer / Scourgify mode
    if (hud.bulldozerActive) {
      let bGx = gPos.gx;
      let bGy = gPos.gy;
      const directCell = sim.grid[bGy]?.[bGx];
      if (!directCell?.buildingUid && (!directCell || directCell.path === 'none')) {
        for (const hs of renderer.hotspots) {
          if (hs.kind === 'building' && Math.hypot(sx - hs.sx, sy - hs.sy) <= hs.radius) {
            const hb = sim.state.buildings.find((x) => x.uid === hs.id);
            if (hb) {
              bGx = hb.gx;
              bGy = hb.gy;
            }
            break;
          }
        }
      }
      // HPVN: ask first when the demolition would destroy a ready crop / ready animals / a workshop job
      const loss = sim.getRemovalLossText(bGx, bGy);
      if (loss) {
        void hud.askConfirm(loss).then((ok) => {
          if (!ok) return;
          runSingleBuildStroke(() => sim.removeAtTile(bGx, bGy));
          hud.refreshDock();
        });
        return;
      }
      runSingleBuildStroke(() => sim.removeAtTile(bGx, bGy));
      hud.refreshDock();
      return;
    }

    // 1b. Quick-Stash 1-Tap Brush inside Valley Edit Mode
    if (hud.quickStashBrushActive && sim.isLayoutEditModeActive()) {
      const cellB = sim.grid[gPos.gy]?.[gPos.gx]?.buildingUid;
      let pickUid = cellB ?? null;
      if (!pickUid) {
        for (const hs of renderer.hotspots) {
          if (hs.kind === 'building' && Math.hypot(sx - hs.sx, sy - hs.sy) <= hs.radius) {
            pickUid = hs.id;
            break;
          }
        }
      }
      if (pickUid) {
        const targetB = sim.state.buildings.find((x) => x.uid === pickUid);
        const it = targetB ? getCatalogItem(targetB.itemId) : undefined;
        const res = runSingleBuildStroke(() => sim.stashBuilding(pickUid!));
        if (res.ok && targetB) {
          emitPlacementDustAtGrid(targetB.gx, targetB.gy, it, targetB.rotation);
        }
        hud.showToast(
          res.ok
            ? `📦 Đã cất "${it?.name ?? 'công trình'}" vào Kho Trang Trí!`
            : (res.msg || 'Không thể cất công trình cố định này!'),
          res.ok ? '📦' : '⚠️'
        );
        hud.refreshAll();
        return;
      }
      return;
    }

    // 2. Move Building Mode (Pick up -> Relocate for 0 Sickle!)
    if (hud.moveModeActive) {
      if (hud.movingBuildingUid) {
        const movingUid = hud.movingBuildingUid;
        const mb = sim.state.buildings.find((x) => x.uid === movingUid);
        const mIt = mb ? getCatalogItem(mb.itemId) : undefined;
        const moveTarget = mIt
          ? resolveBuildingPlacementTile(mIt, gPos.gx, gPos.gy, hud.rotation, movingUid)
          : { gx: gPos.gx, gy: gPos.gy };
        const { bw: mBw, bh: mBh } = mIt
          ? sim.getBuildingFootprint(mIt, hud.rotation)
          : { bw: 1, bh: 1 };
        const tappedInsidePendingMove =
          Boolean(hud.pendingTouchTile) &&
          gPos.gx >= hud.pendingTouchTile!.gx &&
          gPos.gx < hud.pendingTouchTile!.gx + mBw &&
          gPos.gy >= hud.pendingTouchTile!.gy &&
          gPos.gy < hud.pendingTouchTile!.gy + mBh;
        if (
          isTouch &&
          !tappedInsidePendingMove &&
          (!hud.pendingTouchTile ||
            hud.pendingTouchTile.gx !== moveTarget.gx ||
            hud.pendingTouchTile.gy !== moveTarget.gy)
        ) {
          hoverTile = moveTarget;
          hud.pendingTouchTile = {
            gx: moveTarget.gx,
            gy: moveTarget.gy,
            label: mIt?.name ?? 'Dời công trình',
          };
          hud.refreshTouchConfirmBar();
          return;
        }
        const finalMoveGx = tappedInsidePendingMove ? hud.pendingTouchTile!.gx : moveTarget.gx;
        const finalMoveGy = tappedInsidePendingMove ? hud.pendingTouchTile!.gy : moveTarget.gy;
        const res = runSingleBuildStroke(() =>
          sim.moveBuilding(movingUid, finalMoveGx, finalMoveGy, hud.rotation)
        );
        if (!res.ok) {
          hud.showToast(res.reason ?? 'Không thể đặt tại ô này!', '⚠️');
          return;
        }
        emitPlacementDustAtGrid(finalMoveGx, finalMoveGy, mIt, hud.rotation);
        if (hud.moveKeepActiveAfterDrop) {
          hud.movingBuildingUid = null;
          hud.pendingTouchTile = null;
          hoverTile = null;
        } else {
          hud.clearBuildToolModes();
          hoverTile = null;
        }
        hud.refreshAll();
        hud.showToast(`✋ Đã dời "${mIt?.name ?? 'công trình'}" sang vị trí mới!`, '✨');
        return;
      }

      // Pick up building at clicked hotspot or tile
      const cellB = sim.grid[gPos.gy]?.[gPos.gx]?.buildingUid;
      let pickUid = cellB ?? null;
      if (!pickUid) {
        for (const hs of renderer.hotspots) {
          if (hs.kind === 'building' && Math.hypot(sx - hs.sx, sy - hs.sy) <= hs.radius) {
            pickUid = hs.id;
            break;
          }
        }
      }
      if (pickUid) {
        const b = sim.state.buildings.find((x) => x.uid === pickUid);
        if (b?.isIndestructible) {
          hud.showToast('Nhà Hang Sóc 6 Tầng là tổ ấm cố định của gia đình Weasley!', '🏠');
          return;
        }
        if (b) {
          hud.movingBuildingUid = b.uid;
          hud.rotation = b.rotation;
          hoverTile = { gx: b.gx, gy: b.gy };
          const it = getCatalogItem(b.itemId);
          if (isTouch) {
            hud.pendingTouchTile = {
              gx: b.gx,
              gy: b.gy,
              label: it?.name ?? 'Dời công trình',
            };
          }
          hud.refreshTouchConfirmBar();
          hud.refreshFloatingBanner();
          hud.showToast(
            `✋ Đang nhấc "${it?.name ?? 'công trình'}" — chạm ô mới để đặt xuống!`,
            '✋'
          );
          return;
        }
      }
    }

    // 3. Building Placement Mode (Touch Ghost Confirm on touch; One-Tap on desktop)
    if (hud.selectedCatalogItem) {
      const placedItem = hud.selectedCatalogItem;
      const targetTile = resolveBuildingPlacementTile(placedItem, gPos.gx, gPos.gy, hud.rotation);
      if (isTouch && !isDragPaintableItem(placedItem)) {
        const { bw: pBw, bh: pBh } = sim.getBuildingFootprint(placedItem, hud.rotation);
        const tappedInsidePendingPlace =
          Boolean(hud.pendingTouchTile) &&
          gPos.gx >= hud.pendingTouchTile!.gx &&
          gPos.gx < hud.pendingTouchTile!.gx + pBw &&
          gPos.gy >= hud.pendingTouchTile!.gy &&
          gPos.gy < hud.pendingTouchTile!.gy + pBh;
        if (
          !tappedInsidePendingPlace &&
          (!hud.pendingTouchTile ||
            hud.pendingTouchTile.gx !== targetTile.gx ||
            hud.pendingTouchTile.gy !== targetTile.gy)
        ) {
          hoverTile = targetTile;
          hud.pendingTouchTile = {
            gx: targetTile.gx,
            gy: targetTile.gy,
            label: formatTouchConfirmLabelForItem(placedItem),
          };
          hud.refreshTouchConfirmBar();
          return;
        }
        hud.onTouchConfirmPlace?.();
        return;
      }
      hoverTile = targetTile;
      const check = sim.canPlaceItem(placedItem, targetTile.gx, targetTile.gy, hud.rotation);
      if (!check.ok) {
        hud.showToast(check.reason ?? 'Không thể đặt tại ô này!', '⚠️');
        return;
      }
      const placedOk = runSingleBuildStroke(() =>
        sim.placeItem(placedItem, targetTile.gx, targetTile.gy, hud.rotation)
      );
      if (!placedOk) return;
      emitPlacementDustAtGrid(targetTile.gx, targetTile.gy, placedItem, hud.rotation);
      hud.recordRecentDecorItem(placedItem.id);
      hud.pendingTouchTile = null;
      if (!isRepeatableCatalogItem(placedItem)) {
        hud.selectedCatalogItem = null;
        hoverTile = null;
        hud.showToast(`🔨 Đã khởi công "${placedItem.name}" thành công!`, '✨');
      }
      hud.refreshAll();
      return;
    }

    // 4. Normal click: check screen hotspots in priority order (front-to-back + pixel alpha hitmask)
    for (const kind of [
      'owl_post',
      'field_micro_event',
      'roaming_pet',
      'home_visitor_gift',
      'visitor_gift',
      'neighbor_help',
      'home_lantern',
      'unveil_building',
      'hayday_orchard_revive',
      'hayday_cargo_boat',
      'hayday_visitor',
      'hayday_stand',
      'hayday_newspaper',
      'bubble',
      'water_crop',
      'feed_pasture',
      'escaped',
      'zone_plaque',
      'villager',
      'building',
      'building_cutaway',
    ] as const) {
      let best: (typeof renderer.hotspots)[number] | null = null;
      let bestDist = Infinity;
      for (let i = renderer.hotspots.length - 1; i >= 0; i--) {
        const hs = renderer.hotspots[i];
        if (hs.kind !== kind) continue;
        const d = Math.hypot(sx - hs.sx, sy - hs.sy);

        if (
          hs.spriteKey &&
          typeof hs.boxLeft === 'number' &&
          typeof hs.boxTop === 'number' &&
          typeof hs.boxW === 'number' &&
          typeof hs.boxH === 'number' &&
          hs.boxW > 2 &&
          hs.boxH > 2
        ) {
          const inBox =
            sx >= hs.boxLeft &&
            sx <= hs.boxLeft + hs.boxW &&
            sy >= hs.boxTop &&
            sy <= hs.boxTop + hs.boxH;
          const u = (sx - hs.boxLeft) / hs.boxW;
          const v = (sy - hs.boxTop) / hs.boxH;
          const alphaHit = inBox && sprites.hitTestAlpha(hs.spriteKey, u, v, Boolean(hs.flipX));
          const padFallback =
            (hs.kind === 'building' || hs.kind === 'building_cutaway') && d <= hs.radius * 0.5;
          if (!alphaHit && !padFallback) continue;
          if (best === null || d < bestDist * 0.82) {
            best = hs;
            bestDist = d;
            if (alphaHit) break; // Front-most opaque pixel hit wins immediately!
          }
        } else if (d <= hs.radius && d < bestDist) {
          bestDist = d;
          best = hs;
        }
      }
      if (best) {
        if (best.kind === 'owl_post') {
          const pos = renderer.collectOwlPostParcel();
          if (pos) {
            sim.claimOwlPostDelivery(pos.gx, pos.gy);
          }
          hud.inspectSelection = null;
          hud.refreshAll();
          return;
        }
        if (best.kind === 'field_micro_event') {
          const res = sim.claimFieldMicroEvent();
          if (res.ok) {
            renderer.notifyJuice('harvest', best.sx, best.sy);
          }
          hud.inspectSelection = null;
          hud.refreshAll();
          return;
        }
        if (best.kind === 'roaming_pet') {
          const res = sim.petRoamingCompanion();
          if (res.ok) {
            renderer.notifyJuice('harvest', best.sx, best.sy);
          } else {
            hud.showToast(res.msg, '🐾');
          }
          hud.inspectSelection = null;
          hud.refreshAll();
          return;
        }
        if (best.kind === 'home_visitor_gift') {
          const res = sim.claimHomeVisitorMysteryGift(best.id);
          if (res.ok) {
            renderer.notifyJuice('harvest', best.sx, best.sy);
          } else {
            hud.showToast(res.msg, '🎁');
          }
          hud.inspectSelection = null;
          hud.refreshAll();
          return;
        }
        if (best.kind === 'visitor_gift') {
          const res = sim.claimVisitedNeighborMysteryGift();
          if (res.ok) {
            renderer.notifyJuice('harvest', best.sx, best.sy);
          } else {
            hud.showToast(res.msg, '🎁');
          }
          hud.inspectSelection = null;
          hud.refreshAll();
          return;
        }
        if (best.kind === 'neighbor_help') {
          renderer.triggerSquash(best.id);
          const res = sim.helpVisitedNeighborBuilding(best.id);
          if (res.ok) {
            renderer.notifyJuice('harvest', best.sx, best.sy);
            notifyHpvnVisitHelpIfRealPlayer(best.id);
          } else {
            hud.showToast(res.msg, '💧');
          }
          hud.inspectSelection = null;
          hud.refreshAll();
          return;
        }
        if (best.kind === 'home_lantern') {
          const markRef = sim.ensureNeighborSocial().homeLanternMarks.find((m) => m.id === best.id);
          if (markRef) renderer.triggerSquash(markRef.buildingUid);
          const res = sim.claimHomeLanternMark(best.id);
          if (res.ok) {
            renderer.notifyJuice('harvest', best.sx, best.sy);
          } else {
            hud.showToast(res.msg, '🏮');
          }
          hud.inspectSelection = null;
          hud.refreshAll();
          return;
        }
        if (best.kind === 'unveil_building') {
          hayDayOverlay.close();
          hayDayOverlayCamSnap = null;
          sim.unveilBuilding(best.id);
          hud.inspectSelection = null;
          hud.refreshAll();
          return;
        }
        if (best.kind === 'hayday_orchard_revive') {
          hud.clearBuildToolModes();
          hud.closeSeedTray();
          hud.closePastureTray();
          hud.inspectSelection = null;
          sim.audio.playClick();
          hayDayOverlay.openOrchardRevivePopover(best.id, rect.left + best.sx, rect.top + best.sy);
          snapshotOverlayCam();
          hud.refreshAll();
          return;
        }
        if (best.kind === 'hayday_cargo_boat') {
          hayDayOverlay.close();
          hayDayOverlayCamSnap = null;
          hud.clearBuildToolModes();
          hud.closeSeedTray();
          hud.closePastureTray();
          hud.inspectSelection = null;
          sim.audio.playClick();
          // Defer past pointerup/click so native <dialog closedby="any"> does not immediately light-dismiss on the canvas click
          window.setTimeout(() => {
            hud.openWorkshopDialog('cargo');
          }, 0);
          return;
        }
        if (best.kind === 'hayday_visitor') {
          hud.clearBuildToolModes();
          hud.closeSeedTray();
          hud.closePastureTray();
          hud.inspectSelection = null;
          sim.audio.playClick();
          hayDayOverlay.openVisitorPopover(best.id, rect.left + best.sx, rect.top + best.sy);
          snapshotOverlayCam();
          hud.refreshAll();
          return;
        }
        if (best.kind === 'hayday_stand') {
          hayDayOverlay.close();
          hayDayOverlayCamSnap = null;
          hud.clearBuildToolModes();
          hud.closeSeedTray();
          hud.closePastureTray();
          hud.inspectSelection = null;
          sim.audio.playClick();
          // Defer past pointerup/click so native <dialog closedby="any"> does not immediately light-dismiss on the canvas click
          window.setTimeout(() => {
            hud.openWorkshopDialog('stand');
          }, 0);
          return;
        }
        if (best.kind === 'hayday_newspaper') {
          hayDayOverlay.close();
          hayDayOverlayCamSnap = null;
          hud.clearBuildToolModes();
          hud.closeSeedTray();
          hud.closePastureTray();
          hud.inspectSelection = null;
          sim.audio.playMailboxRustle(computeStereoPan(best.sx));
          window.setTimeout(() => {
            hud.openWorkshopDialog('stand');
            scrollDailyProphetIntoView();
          }, 0);
          return;
        }
        if (best.kind === 'bubble') {
          const bubbleB = sim.state.buildings.find((x) => x.uid === best.id);
          const bubbleItem = bubbleB ? getCatalogItem(bubbleB.itemId) : undefined;
          if (
            !sim.isVisitingNeighbor &&
            !sim.strollModeActive &&
            !hud.activeSeedCropId &&
            !hud.activePastureAnimalId &&
            bubbleB &&
            bubbleItem?.isFarmlandPlot &&
            bubbleB.cropId &&
            bubbleB.cropReadyAt &&
            Date.now() >= bubbleB.cropReadyAt
          ) {
            hud.clearBuildToolModes();
            hud.closeSeedTray();
            hud.closePastureTray();
            hud.inspectSelection = null;
            renderer.triggerSquash(bubbleB.uid);
            sim.audio.playTactileWoodTap();
            hayDayOverlay.openPlotWheel(bubbleB.uid, e.clientX, e.clientY);
            snapshotOverlayCam();
            hud.refreshAll();
            return;
          }
          if (
            !sim.isVisitingNeighbor &&
            !sim.strollModeActive &&
            !hud.activeSeedCropId &&
            !hud.activePastureAnimalId &&
            bubbleB &&
            bubbleItem?.isAnimalPasturePlot &&
            bubbleB.pastureAnimalId &&
            bubbleB.pastureReadyAt &&
            Date.now() >= bubbleB.pastureReadyAt
          ) {
            hud.clearBuildToolModes();
            hud.closeSeedTray();
            hud.closePastureTray();
            hud.inspectSelection = null;
            renderer.triggerSquash(bubbleB.uid);
            sim.audio.playTactileWoodTap();
            hayDayOverlay.openPastureWheel(bubbleB.uid, e.clientX, e.clientY);
            snapshotOverlayCam();
            hud.refreshAll();
            return;
          }
          const prevGoods = bubbleB?.readyFarmGoods ? [...bubbleB.readyFarmGoods] : [];
          renderer.triggerSquash(best.id);
          sim.harvestBuildingBubble(best.id);
          if (bubbleB && prevGoods.length > 0) {
            emitWorkshopCollectJuice(
              prevGoods,
              bubbleB.readyFarmGoods?.length ?? 0,
              best.sx,
              best.sy
            );
          }
          hud.inspectSelection = null;
          hud.refreshAll();
          return;
        }
        if (best.kind === 'water_crop') {
          const waterB = sim.state.buildings.find((x) => x.uid === best.id);
          const waterItem = waterB ? getCatalogItem(waterB.itemId) : undefined;
          const nowMs = Date.now();
          if (
            !sim.isVisitingNeighbor &&
            !sim.strollModeActive &&
            !hud.activeSeedCropId &&
            !hud.activePastureAnimalId &&
            !hud.selectedCatalogItem &&
            !hud.bulldozerActive &&
            !hud.pincerActive &&
            !hud.moveModeActive &&
            waterB &&
            waterItem?.isFarmlandPlot &&
            nowMs >= waterB.constructEndsAt &&
            waterB.cropId &&
            waterB.cropReadyAt &&
            nowMs < waterB.cropReadyAt &&
            !waterB.cropWateredBoost
          ) {
            renderer.triggerSquash(best.id);
            sim.audio.playTactileWoodTap();
            hud.clearBuildToolModes();
            hud.closeSeedTray();
            hud.closePastureTray();
            hud.inspectSelection = null;
            hayDayOverlay.openPlotWheel(waterB.uid, e.clientX, e.clientY);
            snapshotOverlayCam();
            hud.refreshAll();
            return;
          }
          renderer.triggerSquash(best.id);
          const res = sim.waterCropPlot(best.id);
          if (res.ok) {
            sim.audio.playSwipeSowNote(0, computeStereoPan(best.sx));
            renderer.juiceFx.spawnHarvestBurstRing(best.sx, best.sy, '#38bdf8');
            renderer.juiceFx.emitWaterSplash(best.sx, best.sy);
            renderer.notifyJuice('harvest', best.sx, best.sy);
          } else {
            hud.showToast(res.msg, '💧');
          }
          hud.inspectSelection = null;
          hud.refreshAll();
          return;
        }
        if (best.kind === 'feed_pasture') {
          const feedB = sim.state.buildings.find((x) => x.uid === best.id);
          const feedItem = feedB ? getCatalogItem(feedB.itemId) : undefined;
          if (
            !sim.isVisitingNeighbor &&
            !sim.strollModeActive &&
            !hud.activeSeedCropId &&
            !hud.activePastureAnimalId &&
            !hud.selectedCatalogItem &&
            !hud.bulldozerActive &&
            !hud.pincerActive &&
            !hud.moveModeActive &&
            feedB &&
            feedItem?.isAnimalPasturePlot &&
            Date.now() >= feedB.constructEndsAt &&
            feedB.pastureAnimalId
          ) {
            renderer.triggerSquash(best.id);
            sim.audio.playTactileWoodTap();
            hud.clearBuildToolModes();
            hud.closeSeedTray();
            hud.closePastureTray();
            hud.inspectSelection = null;
            hayDayOverlay.openPastureWheel(feedB.uid, e.clientX, e.clientY);
            snapshotOverlayCam();
            hud.refreshAll();
            return;
          }
          renderer.triggerSquash(best.id);
          const res = sim.feedAnimalPasture(best.id);
          if (res.ok) {
            sim.audio.playSwipeSowNote(0, computeStereoPan(best.sx));
            renderer.juiceFx.emitSeedScatter(best.sx, best.sy, 6);
            renderer.notifyJuice('harvest', best.sx, best.sy);
          } else {
            hud.showToast(res.msg, '🌾');
          }
          hud.inspectSelection = null;
          hud.refreshAll();
          return;
        }
        if (best.kind === 'escaped') {
          sim.catchEscapedCreature(best.id);
          hud.inspectSelection = null;
          hud.refreshAll();
          return;
        }
        if (best.kind === 'zone_plaque') {
          hud.clearBuildToolModes();
          hud.closeSeedTray();
          hud.inspectSelection = { kind: 'zone', zoneId: best.id as ZoneId };
          hud.refreshAll();
          return;
        }
        if (best.kind === 'villager') {
          sim.greetVillager(best.id as ValleyVillagerId);
          hud.refreshAll();
          return;
        }
        if (best.kind === 'building' || best.kind === 'building_cutaway') {
          const b = sim.state.buildings.find((x) => x.uid === best.id);
          if (b) {
            if (!sim.isVisitingNeighbor && b.awaitingUnveil) {
              renderer.triggerSquash(b.uid);
              sim.unveilBuilding(b.uid);
              hud.inspectSelection = null;
              hud.refreshAll();
              return;
            }
            renderer.triggerSquash(best.id);
            if (sim.isVisitingNeighbor) {
              const helpSt = sim.getVisitedBuildingHelpStatus(b);
              if (helpSt.canHelp) {
                const res = sim.helpVisitedNeighborBuilding(b.uid);
                if (res.ok) {
                  renderer.notifyJuice('harvest', best.sx, best.sy);
                  notifyHpvnVisitHelpIfRealPlayer(b.uid);
                } else {
                  hud.showToast(res.msg, '💧');
                }
              } else if (helpSt.existingMark) {
                hud.showToast(
                  `🏮 Đã treo đèn lồng chúc phúc: “${helpSt.existingMark.noteText}”`,
                  '🏮'
                );
              } else {
                const bItem = getCatalogItem(b.itemId);
                const nb = sim.getActiveVisitingNeighbor();
                hud.showToast(
                  `🏡 Đang ngắm "${bItem?.name ?? 'Công trình'}" (${b.stars}★) tại vườn ${nb?.name ?? 'bạn bè'}!`,
                  nb?.avatarEmoji ?? '🏡'
                );
              }
              hud.inspectSelection = null;
              hud.refreshAll();
              return;
            }
            const homeMark = sim
              .ensureNeighborSocial()
              .homeLanternMarks.find((m) => m.buildingUid === b.uid);
            if (homeMark) {
              const res = sim.claimHomeLanternMark(homeMark.id);
              if (res.ok) {
                renderer.notifyJuice('harvest', best.sx, best.sy);
                hud.inspectSelection = null;
                hud.refreshAll();
                return;
              }
            }
            const bItem = getCatalogItem(b.itemId);
            if (bItem?.isFarmlandPlot && Date.now() >= b.constructEndsAt) {
              if (!b.cropId && hud.activeSeedCropId) {
                const activeCrop = hud.activeSeedCropId;
                const sowRes = sim.plantCropOnPlot(b.uid, activeCrop);
                if (sowRes.needSeedAcquire) {
                  hud.activeSeedCropId = null;
                  hud.inspectSelection = null;
                  hud.refreshAll();
                  hud.openSeedQuizDialog(activeCrop, b.uid);
                  return;
                }
                if (!sim.state.sandboxMode && sim.getPlantableSeedCount(activeCrop) <= 0) {
                  hud.activeSeedCropId = null;
                }
                if (sowRes.ok) {
                  const pt = getPlotScreenCenter(b);
                  renderer.triggerSquash(b.uid);
                  sim.audio.playSwipeSowNote(0, computeStereoPan(pt.sx));
                  renderer.juiceFx.spawnHarvestBurstRing(pt.sx, pt.sy, '#4ade80');
                  renderer.juiceFx.emitSeedScatter(pt.sx, pt.sy);
                }
                hud.showToast(sowRes.msg, sowRes.ok ? '🌱' : '🪙');
                hud.inspectSelection = null;
                hud.refreshAll();
                return;
              }
              if (
                !sim.strollModeActive &&
                !hud.activeSeedCropId &&
                !hud.activePastureAnimalId
              ) {
                if (!b.cropId && prevPendingSowPlotUid === b.uid) {
                  hayDayOverlay.close();
                  hayDayOverlayCamSnap = null;
                  sim.audio.playTactileWoodTap();
                  hud.inspectSelection = { kind: 'building', uid: b.uid };
                  hud.refreshAll();
                  return;
                }
                hud.clearBuildToolModes();
                hud.closeSeedTray();
                hud.closePastureTray();
                hud.inspectSelection = null;
                sim.audio.playTactileWoodTap();
                hayDayOverlay.openPlotWheel(b.uid, e.clientX, e.clientY);
                snapshotOverlayCam();
                hud.refreshAll();
                return;
              }
              if (b.cropId && b.cropReadyAt && Date.now() >= b.cropReadyAt) {
                applyHayDayToolToPlot(b, 'sickle', null, 0);
                hud.inspectSelection = null;
                hud.refreshAll();
                return;
              }
              if (b.cropId && b.cropReadyAt && Date.now() < b.cropReadyAt && !b.cropWateredBoost) {
                applyHayDayToolToPlot(b, 'water', null, 0);
                hud.inspectSelection = null;
                hud.refreshAll();
                return;
              }
              if (!b.cropId) {
                sim.audio.playTactileWoodTap();
                hud.openSeedTray(undefined, b.uid);
                return;
              }
            } else if (
              bItem?.isAnimalPasturePlot &&
              b.pastureAnimalId &&
              Date.now() >= b.constructEndsAt
            ) {
              if (
                !sim.strollModeActive &&
                !hud.activeSeedCropId &&
                !hud.activePastureAnimalId
              ) {
                hud.clearBuildToolModes();
                hud.closeSeedTray();
                hud.closePastureTray();
                hud.inspectSelection = null;
                sim.audio.playTactileWoodTap();
                hayDayOverlay.openPastureWheel(b.uid, e.clientX, e.clientY);
                snapshotOverlayCam();
                hud.refreshAll();
                return;
              }
              if (b.pastureReadyAt && Date.now() >= b.pastureReadyAt) {
                applyHayDayToolToPlot(b, 'pasture_harvest', null, 0);
                hud.inspectSelection = null;
                hud.refreshAll();
                return;
              }
              if (b.pastureReadyAt && Date.now() < b.pastureReadyAt && !b.pastureFedBoost) {
                applyHayDayToolToPlot(b, 'feed', null, 0);
                hud.inspectSelection = null;
                hud.refreshAll();
                return;
              }
            } else if (
              bItem?.isAnimalPasturePlot &&
              !b.pastureAnimalId &&
              Date.now() >= b.constructEndsAt
            ) {
              if (hud.activePastureAnimalId) {
                const stockRes = sim.stockAnimalOnPasture(b.uid, hud.activePastureAnimalId);
                if (stockRes.ok) {
                  renderer.triggerSquash(b.uid);
                  sim.audio.playSwipeSowNote(0, computeStereoPan(best.sx));
                }
                hud.showToast(stockRes.msg, stockRes.ok ? '🐾' : '🪙');
                hud.inspectSelection = null;
                hud.refreshAll();
              } else if (prevPendingStockPastureUid === b.uid) {
                sim.audio.playTactileWoodTap();
                hud.inspectSelection = { kind: 'building', uid: b.uid };
                hud.refreshAll();
              } else {
                sim.audio.playTactileWoodTap();
                hud.openPastureTray(undefined, b.uid);
              }
              return;
            } else if (b.storedSickle > 0 || (b.readyFarmGoods && b.readyFarmGoods.length > 0)) {
              const prevGoods = b.readyFarmGoods ? [...b.readyFarmGoods] : [];
              sim.harvestBuildingBubble(b.uid);
              if (prevGoods.length > 0) {
                emitWorkshopCollectJuice(
                  prevGoods,
                  b.readyFarmGoods?.length ?? 0,
                  best.sx,
                  best.sy
                );
              }
            } else {
              sim.audio.playTactileWoodTap();
            }
          }
          const eggB = sim.state.buildings.find((x) => x.uid === best.id);
          const eggItem = eggB ? getCatalogItem(eggB.itemId) : undefined;
          const egg =
            eggB && Date.now() >= eggB.constructEndsAt
              ? sharedMapEasterEggs.triggerLandmarkEasterEgg(
                  eggB.itemId,
                  eggB.gx + (eggItem ? eggItem.width * 0.5 : 1),
                  eggB.gy + (eggItem ? eggItem.height * 0.5 : 1),
                  Date.now()
                )
              : null;
          if (egg?.triggered) {
            if (egg.sfx === 'owl') sim.audio.playOwlHoot(0.08);
            else if (egg.sfx === 'spell') sim.audio.playSpell();
            else sim.audio.playClick();
            if (egg.toastVi) hud.showToast(egg.toastVi, '✨');
          }
          hud.clearBuildToolModes();
          hud.closeSeedTray();
          hud.closePastureTray();
          hud.inspectSelection = { kind: 'building', uid: best.id };
          const cRect = getCachedCanvasRect();
          if (best.sy > cRect.height - 190) {
            cam.y += (best.sy - (cRect.height - 210)) / cam.zoom;
          }
          hud.refreshAll();
          return;
        }
      }
    }

    const clickedTile = sim.grid[gPos.gy]?.[gPos.gx];
    if (
      !sim.isVisitingNeighbor &&
      clickedTile &&
      !sim.state.unlockedZones.includes(clickedTile.zoneId)
    ) {
      hud.clearBuildToolModes();
      hud.closeSeedTray();
      hud.closePastureTray();
      hud.inspectSelection = { kind: 'zone', zoneId: clickedTile.zoneId };
      hud.refreshAll();
      return;
    }

    if (sim.strollModeActive && !sim.isVisitingNeighbor) {
      sim.setStrollDestination(gPos.fgx ?? gPos.gx, gPos.fgy ?? gPos.gy);
      hud.inspectSelection = null;
      hud.refreshAll();
      return;
    }

    if (
      !sim.isVisitingNeighbor &&
      !hud.inspectSelection &&
      clickedTile &&
      !clickedTile.buildingUid &&
      (clickedTile.terrain === 'sea' ||
        (clickedTile.terrain === 'water' && clickedTile.zoneId === 'ho_sen_ngoc'))
    ) {
      hayDayOverlay.close();
      hayDayOverlayCamSnap = null;
      hud.openRiverFishingDialog(clickedTile.terrain === 'sea' ? 'cornish_sea' : 'lotus_lake');
      return;
    }

    hayDayOverlay.close();
    hayDayOverlayCamSnap = null;
    hud.inspectSelection = null;
    hud.refreshAll();
  });

  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      if (hayDayOverlay.isOpen()) {
        hayDayOverlay.close();
        hayDayOverlayCamSnap = null;
      }
      introGlide = null;
      camDirector.cancel();
      const rect = getCachedCanvasRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;

      const beforeWx = (sx - rect.width * 0.5) / cam.zoom + cam.x;
      const beforeWy = (sy - rect.height * 0.5) / cam.zoom + cam.y;

      const factor = e.deltaY < 0 ? 1.1 : 0.91;
      cam.zoom = Math.max(0.32, Math.min(2.15, cam.zoom * factor));

      cam.x = beforeWx - (sx - rect.width * 0.5) / cam.zoom;
      cam.y = beforeWy - (sy - rect.height * 0.5) / cam.zoom;
    },
    { passive: false }
  );

  let lastTime = performance.now();
  let minimapFrame = 0;
  // HPVN: phones draw at most 30 frames a second (battery and heat); a 2 ms slack keeps a 60 Hz screen on every other frame
  const minFrameMs = window.matchMedia?.('(pointer: coarse)').matches ? 1000 / 30 - 2 : 0;
  const gamepad = new GamepadController();
  const telemetry = new ProductionTelemetryCollector();

  // Mount lightweight 8-slice Gamepad Radial Quick Menu overlay (hidden until LB held)
  const radialEl = document.createElement('div');
  radialEl.id = 'gamepadRadialMenu';
  radialEl.className = 'aaa-gamepad-radial';
  radialEl.hidden = true;
  radialEl.innerHTML = `
    <div class="aaa-gamepad-wheel">
      ${RADIAL_QUICK_SLICES.map((s) => {
        const angle = (s.index * Math.PI * 2) / 8;
        const leftPct = 50 + Math.cos(angle) * 37;
        const topPct = 50 + Math.sin(angle) * 37;
        return `<div class="aaa-gamepad-slice" data-radial-idx="${s.index}" style="left:${leftPct.toFixed(1)}%;top:${topPct.toFixed(1)}%;">${s.icon}<br/>${s.labelVi}</div>`;
      }).join('')}
    </div>
  `;
  app.appendChild(radialEl);
  let lastRadialAction: RadialQuickActionId | null = null;
  let wasRadialOpen = false;

  const triggerRadialQuickAction = (action: RadialQuickActionId): void => {
    switch (action) {
      case 'seeds':
        hud.openSeedTray();
        break;
      case 'barn':
        hud.openWorkshopDialog('barn');
        break;
      case 'orders': {
        hud.activeQuestTab = 'orders';
        hud.renderQuestDialog();
        (hud.root.querySelector('#questDialog') as HTMLDialogElement | null)?.showModal();
        break;
      }
      case 'match3':
        hud.openMatch3Dialog();
        break;
      case 'arcade':
        hud.openPuzzleArcadeDialog();
        break;
      case 'seedquiz':
        hud.openSeedQuizDialog();
        break;
      case 'neighbors':
        hud.openNeighborDialog('friends');
        break;
      case 'feast':
        hud.openHarvestFeastDialog();
        break;
    }
  };

  const deviceProfile = getDevicePerfProfile();
  const isTouchDevice = deviceProfile.isTouch || isTouchOrIOSDevice();
  renderer.adaptiveDprCap = Math.min(renderer.adaptiveDprCap, deviceProfile.initialDprCap);
  const match3DlgEl = hud.root.querySelector('#match3Dialog') as HTMLDialogElement | null;
  const puzzleArcadeDlgEl = hud.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
  const seedQuizDlgEl = hud.root.querySelector('#seedQuizDialog') as HTMLDialogElement | null;
  const allModalDialogs = Array.from(hud.root.querySelectorAll<HTMLDialogElement>('dialog'));
  let mainRafId = 0;
  let fullscreenBgTimer = 0;
  let lastWorldRenderMs = 0;
  let fullscreenBgSimAccumSec = 0;
  let soundscapeAccumSec = 0.25;
  let lastDprStepDownMs = 0;
  const DPR_UPWARD_COOLDOWN_MS = 5000;
  const minimapWrapEl = hud.root.querySelector('#minimapWrap') as HTMLElement | null;

  const stopFullscreenBgHeartbeat = (): void => {
    if (fullscreenBgTimer) {
      window.clearInterval(fullscreenBgTimer);
      fullscreenBgTimer = 0;
    }
  };

  const startFullscreenBgHeartbeat = (): void => {
    if (appHardStopped || fullscreenBgTimer || document.hidden) return;
    // Hibernate the 60fps world rAF completely while a fullscreen minigame hall is active,
    // ticking farm timers gently at 1 Hz instead (-98% background main-thread wakeups).
    fullscreenBgTimer = window.setInterval(() => {
      if (appHardStopped || document.hidden || !cachedFullscreenModalOpen) {
        stopFullscreenBgHeartbeat();
        return;
      }
      sim.update(1.0);
    }, 1000);
  };

  const syncOpenDialogFlags = (): void => {
    const prevFullscreen = cachedFullscreenModalOpen;
    cachedFullscreenModalOpen = Boolean(
      match3DlgEl?.open || puzzleArcadeDlgEl?.open || seedQuizDlgEl?.open
    );
    cachedAnyDialogOpen =
      cachedFullscreenModalOpen || allModalDialogs.some((d) => d.open);
    if (cachedAnyDialogOpen && hayDayOverlay.isOpen()) {
      hayDayOverlay.close();
      hayDayOverlayCamSnap = null;
    }
    if (cachedFullscreenModalOpen) {
      if (mainRafId) {
        cancelAnimationFrame(mainRafId);
        mainRafId = 0;
      }
      startFullscreenBgHeartbeat();
    } else {
      stopFullscreenBgHeartbeat();
      if (prevFullscreen && !document.hidden && !mainRafId && !appHardStopped) {
        lastTime = performance.now();
        mainRafId = requestAnimationFrame(frame);
      }
    }
    if (prevFullscreen && !cachedFullscreenModalOpen && pendingUiRefreshAfterFullscreen) {
      pendingUiRefreshAfterFullscreen = false;
      hud.refreshAll();
      accessibility.refresh();
    }
  };
  syncOpenDialogFlags();
  let dlgObserver: MutationObserver | null = null;
  if (typeof MutationObserver !== 'undefined') {
    dlgObserver = new MutationObserver(() => {
      syncOpenDialogFlags();
    });
    for (const d of allModalDialogs) {
      dlgObserver.observe(d, { attributes: true, attributeFilter: ['open'] });
    }
  }
  hud.root.addEventListener('close', syncOpenDialogFlags, true);

  function frame(now: number): void {
    mainRafId = 0;
    if (appHardStopped) return;
    if (document.hidden) {
      lastTime = now;
      return;
    }
    if (cachedFullscreenModalOpen) {
      lastTime = now;
      startFullscreenBgHeartbeat();
      return;
    }
    if (now - lastTime < minFrameMs) {
      mainRafId = requestAnimationFrame(frame);
      return;
    }
    const dt = (now - lastTime) / 1000;
    lastTime = now;

    if (!cachedAnyDialogOpen && dt > 0.002 && dt < 0.5) {
      recordRuntimeFrameMs(dt * 1000);
      telemetry.recordFrameFps(1 / dt);
      if (minimapFrame % 90 === 0 && minimapFrame > 0) {
        const health = telemetry.getHealthReport();
        const targetFps = minFrameMs > 0 ? 30 : 60;
        const nextCap = Math.min(
          deviceProfile.maxDprCap,
          computeAdaptiveDprCap(health.p5LowFps, isTouchDevice, targetFps)
        );
        if (nextCap < renderer.adaptiveDprCap) {
          renderer.adaptiveDprCap = nextCap;
          lastDprStepDownMs = now;
        } else if (
          nextCap > renderer.adaptiveDprCap &&
          now - lastDprStepDownMs >= DPR_UPWARD_COOLDOWN_MS
        ) {
          renderer.adaptiveDprCap = nextCap;
          lastDprStepDownMs = now;
        }
      }
    }

    // Poll Gamepad API (camera pan + 8-slice radial menu + modal cancel)
    const gp = gamepad.poll();
    if (gp.connected) {
      if (gp.panDx !== 0 || gp.panDy !== 0) {
        introGlide = null;
        camDirector.cancel();
        hud.rideCamUid = null;
        const gpSpeed = (380 / cam.zoom) * Math.min(0.05, dt);
        cam.x += gp.panDx * gpSpeed;
        cam.y += gp.panDy * gpSpeed;
      }
      if (gp.radialOpen) {
        radialEl.hidden = false;
        wasRadialOpen = true;
        if (gp.radialActionId) {
          lastRadialAction = gp.radialActionId;
        }
        radialEl.querySelectorAll<HTMLElement>('[data-radial-idx]').forEach((el) => {
          el.dataset.selected = String(Number(el.dataset.radialIdx) === gp.radialSliceIndex);
        });
        if (gp.confirmJustPressed && lastRadialAction) {
          radialEl.hidden = true;
          wasRadialOpen = false;
          triggerRadialQuickAction(lastRadialAction);
          lastRadialAction = null;
        }
      } else if (wasRadialOpen) {
        radialEl.hidden = true;
        wasRadialOpen = false;
        if (lastRadialAction) {
          triggerRadialQuickAction(lastRadialAction);
          lastRadialAction = null;
        }
      }
      if (gp.cancelJustPressed) {
        const openDlgs = allModalDialogs.filter((d) => d.open);
        if (openDlgs.length > 0) {
          openDlgs[openDlgs.length - 1]?.close();
        } else if (hud.hasOpenFloatingTray()) {
          hud.hideOpenFloatingTrays();
        }
      }
    }

    if (
      keysPressed.has('w') ||
      keysPressed.has('arrowup') ||
      keysPressed.has('s') ||
      keysPressed.has('arrowdown') ||
      keysPressed.has('a') ||
      keysPressed.has('arrowleft') ||
      keysPressed.has('d') ||
      keysPressed.has('arrowright')
    ) {
      introGlide = null;
      camDirector.cancel();
    }
    if (introGlide) {
      const gt = Math.min(1, Math.max(0, (now - introGlide.startMs) / introGlide.durationMs));
      const ease = 1 - Math.pow(1 - gt, 3);
      cam.x = introGlide.fromX + (introGlide.toX - introGlide.fromX) * ease;
      cam.y = introGlide.fromY + (introGlide.toY - introGlide.fromY) * ease;
      cam.zoom = introGlide.fromZoom + (introGlide.toZoom - introGlide.fromZoom) * ease;
      if (gt >= 1) {
        introGlide = null;
      }
    } else if (!hud.rideCamUid) {
      camDirector.update(cam, dt);
    }

    const panSpeed = (340 / cam.zoom) * Math.min(0.05, dt);
    if (keysPressed.size > 0 && cachedAnyDialogOpen) {
      keysPressed.clear();
    }
    if (sim.strollModeActive && sim.playerStrollAvatar && !sim.isVisitingNeighbor) {
      let kDx = 0;
      let kDy = 0;
      if (keysPressed.has('w') || keysPressed.has('arrowup')) kDy -= 1;
      if (keysPressed.has('s') || keysPressed.has('arrowdown')) kDy += 1;
      if (keysPressed.has('a') || keysPressed.has('arrowleft')) kDx -= 1;
      if (keysPressed.has('d') || keysPressed.has('arrowright')) kDx += 1;
      if (kDx !== 0 || kDy !== 0) {
        const avScreen = gridToScreen(
          sim.playerStrollAvatar.gx,
          sim.playerStrollAvatar.gy,
          cam,
          window.innerWidth,
          window.innerHeight
        );
        const tgtGrid = screenToGrid(
          avScreen.sx + kDx * 54 * cam.zoom,
          avScreen.sy + kDy * 54 * cam.zoom,
          cam,
          window.innerWidth,
          window.innerHeight
        );
        sim.setStrollDestination(tgtGrid.fgx, tgtGrid.fgy);
      }
      const avWorld = worldIso(sim.playerStrollAvatar.gx, sim.playerStrollAvatar.gy, cam.viewRot ?? 0);
      cam.x += (avWorld.wx - cam.x) * Math.min(1, dt * 6.5);
      cam.y += (avWorld.wy - 14 - cam.y) * Math.min(1, dt * 6.5);
    } else {
      if (keysPressed.has('w') || keysPressed.has('arrowup')) {
        hud.rideCamUid = null;
        cam.y -= panSpeed;
      }
      if (keysPressed.has('s') || keysPressed.has('arrowdown')) {
        hud.rideCamUid = null;
        cam.y += panSpeed;
      }
      if (keysPressed.has('a') || keysPressed.has('arrowleft')) {
        hud.rideCamUid = null;
        cam.x -= panSpeed;
      }
      if (keysPressed.has('d') || keysPressed.has('arrowright')) {
        hud.rideCamUid = null;
        cam.x += panSpeed;
      }
    }

    let runSoundscapeNow = true;
    let soundscapeDt = Math.min(0.1, dt);
    if (cachedFullscreenModalOpen) {
      fullscreenBgSimAccumSec += dt;
      if (fullscreenBgSimAccumSec >= 1.0) {
        const bgDt = Math.min(2.5, fullscreenBgSimAccumSec);
        fullscreenBgSimAccumSec = 0;
        sim.update(bgDt);
        soundscapeDt = Math.min(0.1, bgDt);
      } else {
        runSoundscapeNow = false;
      }
    } else if (fullscreenBgSimAccumSec > 0) {
      const catchupDt = Math.min(2.5, dt + fullscreenBgSimAccumSec);
      fullscreenBgSimAccumSec = 0;
      sim.update(catchupDt);
    } else {
      sim.update(dt);
    }
    sharedMapEasterEggs.update(dt);

    // V3 Ride Cam Lock-On (Smoothly tracks lead coaster car or Gringotts minecart!)
    if (hud.rideCamUid && !cachedFullscreenModalOpen) {
      const rideB = sim.state.buildings.find((x) => x.uid === hud.rideCamUid);
      const circuit = sim.coasterCircuits.get(hud.rideCamUid);
      if (circuit && circuit.waypoints.length >= 3) {
        const cars = sampleCoasterTrainPositions(
          circuit.waypoints,
          circuit.isClosed,
          Date.now() / 1000,
          3
        );
        if (cars.length > 0) {
          const lead = cars[0];
          const wPos = worldIso(lead.gx + 0.5, lead.gy + 0.5, cam.viewRot ?? 0);
          const targetX = wPos.wx;
          const targetY = wPos.wy - (lead.elev * ELEV_PX + 10);
          cam.x += (targetX - cam.x) * Math.min(1, dt * 10);
          cam.y += (targetY - cam.y) * Math.min(1, dt * 10);
          cam.zoom += (1.38 - cam.zoom) * Math.min(1, dt * 5);
          hud.rideCamSpeedText = `${lead.speedKmh} km/h (${lead.onChainLift ? '⛓️ Xích kéo lên đồi' : '🔥 Đang đổ đèo!'})`;
          if (minimapFrame % 8 === 0) hud.refreshFloatingBanner();
        }
      } else if (rideB) {
        const t = Date.now() / 1000;
        const orbitGx = rideB.gx + 2 + Math.cos(t * 2.1) * 1.4;
        const orbitGy = rideB.gy + 2 + Math.sin(t * 2.1) * 1.4;
        const wPos = worldIso(orbitGx, orbitGy, cam.viewRot ?? 0);
        cam.x += (wPos.wx - cam.x) * Math.min(1, dt * 8);
        cam.y += (wPos.wy - 22 - cam.y) * Math.min(1, dt * 8);
        cam.zoom += (1.35 - cam.zoom) * Math.min(1, dt * 5);
        hud.rideCamSpeedText = '58 km/h (🎢 Hầm vàng Gringotts)';
        if (minimapFrame % 12 === 0) hud.refreshFloatingBanner();
      } else {
        hud.rideCamUid = null;
        hud.refreshFloatingBanner();
      }
    }

    // Smooth 60fps BGM crossfade ramp (decoupled from the 4 Hz spatial water/building scan below)
    if (runSoundscapeNow) {
      audio.tickBgmCrossfade(soundscapeDt);
      soundscapeAccumSec += soundscapeDt;
    }
    if (runSoundscapeNow && soundscapeAccumSec >= 0.25) {
      const effectiveSoundDt = Math.min(0.35, soundscapeAccumSec);
      soundscapeAccumSec = 0;
      const period = sim.getRealTimePeriod();
      const curWeather = sim.getCurrentWeather();
      const rot = cam.viewRot ?? 0;
      const stationWorld = worldIso(3, 17, rot);
      const nearStation = Math.hypot(cam.x - stationWorld.wx, cam.y - stationWorld.wy) < 420;
      const focusGrid = screenToGrid(
        window.innerWidth * 0.5,
        window.innerHeight * 0.5,
        cam,
        window.innerWidth,
        window.innerHeight
      );
      const cgx = Math.max(0, Math.min(GRID_SIZE - 1, Math.round(focusGrid.fgx)));
      const cgy = Math.max(0, Math.min(GRID_SIZE - 1, Math.round(focusGrid.fgy)));
      let waterDistPx = Number.POSITIVE_INFINITY;
      for (let dy = -5; dy <= 5; dy++) {
        const row = sim.grid[cgy + dy];
        if (!row) continue;
        for (let dx = -5; dx <= 5; dx++) {
          const cell = row[cgx + dx];
          if (!cell || (cell.terrain !== 'water' && cell.terrain !== 'sea')) continue;
          const wIso = worldIso(cgx + dx + 0.5, cgy + dy + 0.5, rot);
          const d = Math.hypot(cam.x - wIso.wx, cam.y - wIso.wy);
          if (d < waterDistPx) waterDistPx = d;
        }
      }
      let activeWorkshopDistPx = Number.POSITIVE_INFINITY;
      let pastureDistPx = Number.POSITIVE_INFINITY;
      let orchardDistPx = Number.POSITIVE_INFINITY;
      let festiveDistPx = Number.POSITIVE_INFINITY;
      const nowSoundMs = Date.now();
      const hasSupplyBrew = Boolean(
        sim.state.supply.activeBrew && sim.state.supply.activeBrew.endsAt > nowSoundMs
      );
      for (let i = 0; i < sim.state.buildings.length; i++) {
        const b = sim.state.buildings[i];
        if (nowSoundMs < b.constructEndsAt) continue;
        const bItem = getCatalogItem(b.itemId);
        if (!bItem) continue;
        const isActiveWs =
          Boolean(b.workshopQueue && b.workshopQueue.length > 0 && b.workshopQueue[0].endsAt > nowSoundMs) ||
          Boolean(bItem.isWorkshopBrewery && hasSupplyBrew);
        const isStockedPasture = Boolean(bItem.isAnimalPasturePlot && b.pastureAnimalId);
        const isOrchardGarden =
          bItem.id === 'burrow_apple_orchard' ||
          bItem.id === 'burrow_flower_garden' ||
          Boolean(bItem.isFarmlandPlot && b.cropId);
        const isFestiveDecor =
          bItem.id.startsWith('yule_') ||
          bItem.id === 'halloween_arch' ||
          bItem.id === 'burrow_feast_marquee';
        if (!isActiveWs && !isStockedPasture && !isOrchardGarden && !isFestiveDecor) continue;
        const bIso = worldIso(b.gx + 0.5, b.gy + 0.5, rot);
        const dist = Math.hypot(cam.x - bIso.wx, cam.y - bIso.wy);
        if (isActiveWs && dist < activeWorkshopDistPx) activeWorkshopDistPx = dist;
        if (isStockedPasture && dist < pastureDistPx) pastureDistPx = dist;
        if (isOrchardGarden && dist < orchardDistPx) orchardDistPx = dist;
        if (isFestiveDecor && dist < festiveDistPx) festiveDistPx = dist;
      }
      audio.updateSoundscape(
        effectiveSoundDt,
        period === 'night' || period === 'dusk',
        cam.zoom,
        nearStation,
        curWeather.kind,
        sim.getActiveFestival() !== 'none',
        period,
        { waterDistPx, activeWorkshopDistPx, pastureDistPx, orchardDistPx, festiveDistPx }
      );
    }

    // Pause background world canvas completely behind fullscreen minigame halls,
    // and throttle to ~12fps behind smaller modal dialogs so UI & minigames stay silky-smooth.
    const shouldRenderWorld =
      !cachedFullscreenModalOpen && (!cachedAnyDialogOpen || now - lastWorldRenderMs >= 80);

    if (shouldRenderWorld) {
      lastWorldRenderMs = now;
      const effectiveHoverTile = hud.pendingTouchTile
        ? { gx: hud.pendingTouchTile.gx, gy: hud.pendingTouchTile.gy }
        : hoverTile;

      renderer.activeSeedBrushCropId = hud.activeSeedCropId;
      renderer.activePastureBrushAnimalId = hud.activePastureAnimalId;

      if (hayDayOverlay.isOpen() && hayDayOverlayCamSnap) {
        if (
          sim.isVisitingNeighbor ||
          Math.abs(cam.x - hayDayOverlayCamSnap.x) > 2 ||
          Math.abs(cam.y - hayDayOverlayCamSnap.y) > 2 ||
          Math.abs(cam.zoom - hayDayOverlayCamSnap.zoom) > 0.005 ||
          (cam.viewRot ?? 0) !== hayDayOverlayCamSnap.rot
        ) {
          hayDayOverlay.close();
          hayDayOverlayCamSnap = null;
        }
      }

      if (
        !gpuWorldRenderer &&
        !gpuInitFailed &&
        !gpuInitInFlight &&
        (sim.state.settings.rendererMode ?? 'webgl2') !== 'canvas'
      ) {
        void ensureWebGL2Renderer();
      }
      if (directGpuSettings) {
        const wantWebgl2 =
          !gpuInitFailed &&
          Boolean(gpuWorldRenderer && !gpuWorldRenderer.gpuDevice.contextLost) &&
          (sim.state.settings.rendererMode ?? 'webgl2') !== 'canvas';
        const nextMode = wantWebgl2 ? 'webgl2' : 'canvas';
        if (directGpuSettings.mode !== nextMode) {
          directGpuSettings.mode = nextMode;
          if (directGpuCanvas) {
            directGpuCanvas.style.display = wantWebgl2 ? 'block' : 'none';
          }
          if (wantWebgl2) {
            renderer.releaseGroundCache();
            canvas.style.position = 'relative';
            canvas.style.zIndex = '1';
            canvas.style.background = 'transparent';
          } else {
            void sprites.loadDeferredWorldSprites();
            canvas.style.position = '';
            canvas.style.zIndex = '';
            canvas.style.background = '';
          }
        }
      }

      const activeGpuSettings = directGpuSettings;
      const gpuMode =
        gpuWorldRenderer && !gpuWorldRenderer.gpuDevice.contextLost
          ? (activeGpuSettings?.mode ?? 'canvas')
          : 'canvas';
      runtimeRendererMode = gpuMode === 'webgl2' ? 'webgl2' : 'canvas';
      const selectedBuildingUid =
        hud.inspectSelection?.kind === 'building' ? hud.inspectSelection.uid : null;
      if (gpuMode !== 'webgl2') {
        renderer.render(
          sim,
          cam,
          effectiveHoverTile,
          hud.selectedCatalogItem,
          hud.rotation,
          hud.bulldozerActive,
          selectedBuildingUid,
          hud.movingBuildingUid,
          hud.pincerPicked?.label ?? null,
          dt
        );
      }

      if (gpuWorldRenderer && activeGpuSettings && !gpuWorldRenderer.gpuDevice.contextLost) {
        if (gpuMode !== 'canvas') {
          if (gpuPointerClient.moved && !cachedAnyDialogOpen) {
            const viewW = Math.max(1, window.innerWidth);
            const viewH = Math.max(1, window.innerHeight);
            const invZoom = 1 / Math.max(0.15, cam.zoom);
            ptrWorldScratch.wx = (gpuPointerClient.x - viewW * 0.5) * invZoom + cam.x;
            ptrWorldScratch.wy = (gpuPointerClient.y - viewH * 0.5) * invZoom + cam.y;
            ptrWorldScratch.active = true;
          } else {
            ptrWorldScratch.active = false;
          }
          const worldShake = gpuMode === 'webgl2' ? renderer.tickJuice(dt) : ZERO_WORLD_SHAKE;
          gpuWorldRenderer.renderFrame(
            sim,
            cam,
            activeGpuSettings,
            ptrWorldScratch,
            Date.now(),
            {
              hoverTile: effectiveHoverTile,
              selectedCatalogItem: hud.selectedCatalogItem,
              rotation: hud.rotation,
              bulldozerActive: hud.bulldozerActive,
              selectedBuildingUid,
              movingBuildingUid: hud.movingBuildingUid,
              hotspotsOut: gpuMode === 'webgl2' ? renderer.hotspots : undefined,
              skipReadyBubbleSprites: gpuMode === 'webgl2',
              adaptiveDprCap: renderer.adaptiveDprCap,
              squashMap: renderer.squashMap,
              completionPopMap: renderer.completionPopMap,
              shakeX: worldShake.x,
              shakeY: worldShake.y,
            }
          );
          if (gpuMode === 'webgl2') {
            renderer.renderWorldUiOverlays(
              sim,
              cam,
              selectedBuildingUid,
              hud.movingBuildingUid,
              Boolean(hud.movingBuildingUid || hud.selectedCatalogItem || hud.bulldozerActive),
              true,
              effectiveHoverTile,
              hud.selectedCatalogItem,
              hud.rotation,
              hud.bulldozerActive,
              hud.pincerPicked?.label ?? null,
              dt,
              true
            );
          }
        }
      }

      if (longPressMove) {
        const heldMs = now - longPressMove.startMs;
        if (heldMs >= 95) {
          const prog = Math.max(0, Math.min(1, (heldMs - 95) / (LONG_PRESS_MOVE_MS - 95)));
          const overlayCtx = renderer.ctx;
          const dpr = renderer.dpr;
          overlayCtx.save();
          overlayCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          overlayCtx.beginPath();
          overlayCtx.arc(longPressMove.sx, longPressMove.sy - 18, 17, 0, Math.PI * 2);
          overlayCtx.strokeStyle = 'rgba(36, 23, 19, 0.52)';
          overlayCtx.lineWidth = 5;
          overlayCtx.stroke();
          overlayCtx.beginPath();
          overlayCtx.arc(
            longPressMove.sx,
            longPressMove.sy - 18,
            17,
            -Math.PI * 0.5,
            -Math.PI * 0.5 + Math.PI * 2 * prog
          );
          overlayCtx.strokeStyle = '#fde047';
          overlayCtx.lineCap = 'round';
          overlayCtx.lineWidth = 3.5;
          overlayCtx.stroke();
          overlayCtx.restore();
        }
      }

      minimapFrame++;
      if (
        !cachedAnyDialogOpen &&
        minimapFrame % 6 === 0 &&
        !hud.photoModeActive &&
        !hud.minimapCollapsed &&
        minimapWrapEl &&
        !minimapWrapEl.classList.contains('hidden') &&
        !hud.minimapCanvas.classList.contains('hidden')
      ) {
        renderer.renderMinimap(hud.minimapCanvas, sim, cam);
      }
    }

    mainRafId = requestAnimationFrame(frame);
  }

  activeMainLoopStopper = () => {
    if (mainRafId) {
      cancelAnimationFrame(mainRafId);
      mainRafId = 0;
    }
    stopFullscreenBgHeartbeat();
    keysPressed.clear();
    audio.pause();
  };

  if (!cachedFullscreenModalOpen && !document.hidden) {
    mainRafId = requestAnimationFrame(frame);
  } else if (cachedFullscreenModalOpen && !document.hidden) {
    startFullscreenBgHeartbeat();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      keysPressed.clear();
      if (mainRafId) {
        cancelAnimationFrame(mainRafId);
        mainRafId = 0;
      }
      stopFullscreenBgHeartbeat();
      // phones rarely fire beforeunload: save synchronously as the page hides
      sim.saveToStorage();
      void flushFarmSave(true);
      audio.pause();
    } else {
      if (appHardStopped) return;
      lastTime = performance.now();
      audio.resume();
      if (cachedFullscreenModalOpen) {
        startFullscreenBgHeartbeat();
      } else if (!mainRafId) {
        mainRafId = requestAnimationFrame(frame);
      }
    }
  });

  const saveNow = () => { sim.saveToStorage(); void flushFarmSave(true); };
  window.addEventListener('pagehide', saveNow);
  window.addEventListener('pagehide', (ev) => {
    if (!ev.persisted) {
      if (mainRafId) {
        cancelAnimationFrame(mainRafId);
        mainRafId = 0;
      }
      stopFullscreenBgHeartbeat();
      dlgObserver?.disconnect();
      dlgObserver = null;
      gpuWorldRenderer?.destroy();
      gpuWorldRenderer = null;
      renderer.destroy();
    }
  });
  window.addEventListener('beforeunload', saveNow);

}

function showStop(title: string, text: string): void {
  appHardStopped = true;
  activeMainLoopStopper?.();
  document.getElementById('hangsoc-boot-shell')?.remove();
  const existing = document.querySelector('.hpvn-stop') as HTMLDivElement | null;
  const box = existing ?? document.createElement('div');
  box.className = 'hpvn-stop';
  box.setAttribute('role', 'alertdialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', title);
  box.innerHTML = '<div><h2></h2><p></p><button type="button">Tải lại</button></div>';
  box.querySelector('h2')!.textContent = title;
  box.querySelector('p')!.textContent = text;
  const reloadBtn = box.querySelector('button')!;
  reloadBtn.addEventListener('click', () => window.location.reload());
  if (!existing) document.body.appendChild(box);
  reloadBtn.focus();
}

bootstrap().catch((err) => {
  console.error('Lỗi khởi động Trang Trại Hang Sóc:', err);
  if ((err as { hpvn?: boolean })?.hpvn) showStop('Cần mở game từ HPVN', (err as Error).message);
  else showStop('Chưa tải được trang trại', 'Máy chủ HPVN chưa trả lời. Kiểm tra mạng rồi tải lại.');
});
