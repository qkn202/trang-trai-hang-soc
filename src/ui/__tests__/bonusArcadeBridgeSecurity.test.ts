import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MagicalAudio } from '../../engine/audio';
import { ParkSimulation } from '../../sim/simulation';
import {
  BONUS_ARCADE_CHANNEL,
  BonusArcadeBridgeController,
  buildBonusArcadeTabGroupLabelHtml,
  buildBonusArcadeViewMarkup,
  generateBonusBridgeToken,
  isTrustedSameOriginMessage,
} from '../bonusArcadeBridge';

type MinimalNodeFs = {
  readFileSync: (p: string, enc: string) => string;
};

async function loadNodeFsAndPath(): Promise<{
  fs: MinimalNodeFs;
  path: { join: (...parts: string[]) => string };
  rootDir: string;
}> {
  const fs = (await import(/* @vite-ignore */ 'node:' + 'fs')) as unknown as MinimalNodeFs;
  const pathMod = (await import(/* @vite-ignore */ 'node:' + 'path')) as {
    join: (...parts: string[]) => string;
  };
  const proc = (globalThis as unknown as { process: { cwd: () => string } }).process;
  return { fs, path: pathMod, rootDir: proc.cwd() };
}

const storageMap = new Map<string, string>();
vi.stubGlobal('localStorage', {
  getItem: (k: string) => storageMap.get(k) ?? null,
  setItem: (k: string, v: string) => storageMap.set(k, String(v)),
  removeItem: (k: string) => storageMap.delete(k),
  clear: () => storageMap.clear(),
});

function createMockAudio(): MagicalAudio {
  return {
    enabled: true,
    bgmEnabled: true,
    playTone: vi.fn(),
    playSfx: vi.fn(),
    playClick: vi.fn(),
    playSpell: vi.fn(),
    playPlace: vi.fn(),
    playHarvestBubble: vi.fn(),
    playBuildComplete: vi.fn(),
    playLevelUp: vi.fn(),
    playCheekyAlert: vi.fn(),
    playOwlHoot: vi.fn(),
    playMatchPop: vi.fn(),
    playPowerupBlast: vi.fn(),
    playThunder: vi.fn(),
    playCardFound: vi.fn(),
    playCoinChime: vi.fn(),
    playWaterSplash: vi.fn(),
    updateSoundscape: vi.fn(),
    pause: vi.fn(),
    resume: vi.fn(),
  } as unknown as MagicalAudio;
}

function createFreshSim(): ParkSimulation {
  const sim = new ParkSimulation(createMockAudio());
  sim.state.sandboxMode = false;
  const barn = sim.ensureFarmBarn();
  for (const k of Object.keys(barn.crops) as Array<keyof typeof barn.crops>) barn.crops[k] = 0;
  for (const k of Object.keys(barn.goods) as Array<keyof typeof barn.goods>) barn.goods[k] = 0;
  return sim;
}

describe('Bonus Arcade Bridge Security, Two-Phase Molly Supply & Embed Guards', () => {
  const listeners = new Map<string, Set<(ev: MessageEvent) => void>>();

  beforeEach(() => {
    storageMap.clear();
    listeners.clear();
    vi.stubGlobal('window', {
      location: {
        href: 'https://hangsoc.example/game/trang-trai-hang-soc/',
        origin: 'https://hangsoc.example',
      },
      matchMedia: () => ({ matches: false }),
      addEventListener: (type: string, fn: (ev: MessageEvent) => void) => {
        let set = listeners.get(type);
        if (!set) {
          set = new Set();
          listeners.set(type, set);
        }
        set.add(fn);
      },
      removeEventListener: (type: string, fn: (ev: MessageEvent) => void) => {
        listeners.get(type)?.delete(fn);
      },
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => storageMap.get(k) ?? null,
      setItem: (k: string, v: string) => storageMap.set(k, String(v)),
      removeItem: (k: string) => storageMap.delete(k),
      clear: () => storageMap.clear(),
    });
  });

  function dispatchWindowMessage(ev: Partial<MessageEvent>): void {
    const handlers = [...(listeners.get('message') ?? [])];
    for (const h of handlers) {
      h(ev as MessageEvent);
    }
  }

  it('renders iframe with sandbox="allow-scripts allow-same-origin", crypto bridge token, and presentation group labels', () => {
    const sim = createFreshSim();
    const tokenA = generateBonusBridgeToken();
    const tokenB = generateBonusBridgeToken();
    expect(tokenA).toMatch(/^hsb_[0-9a-f]{32}$/);
    expect(tokenB).toMatch(/^hsb_[0-9a-f]{32}$/);
    expect(tokenA).not.toBe(tokenB);

    const view = buildBonusArcadeViewMarkup(sim, 'block_blast', tokenA, false);
    expect(view.stageViewportHtml).toContain('sandbox="allow-scripts allow-same-origin"');
    expect(view.stageViewportHtml).toContain(`token=${encodeURIComponent(tokenA)}`);
    expect(view.controlsBarHtml).toContain('disabled');

    const groupLabel = buildBonusArcadeTabGroupLabelHtml('Cúp Nhà Mới (3)', true);
    expect(groupLabel).toContain('role="presentation"');
    expect(groupLabel).toContain('aria-hidden="true"');

    const bsView = buildBonusArcadeViewMarkup(sim, 'bubble_shooter', tokenB, false);
    expect(bsView.stageViewportHtml).toContain('minigames/bubble-shooter.html?embed=1');
    expect(bsView.stageViewportHtml).toContain('sandbox="allow-scripts allow-same-origin"');
  });

  it('validates same-origin strictly and rejects cross-origin, opaque null, and malformed origins', () => {
    const expected = 'https://hangsoc.example/game/trang-trai-hang-soc/';

    expect(isTrustedSameOriginMessage({ origin: 'https://hangsoc.example' }, expected)).toBe(true);
    expect(isTrustedSameOriginMessage({ origin: 'https://evil.example' }, expected)).toBe(false);
    expect(isTrustedSameOriginMessage({ origin: 'http://hangsoc.example' }, expected)).toBe(false);
    expect(isTrustedSameOriginMessage({ origin: 'https://hangsoc.example:8443' }, expected)).toBe(
      false
    );
    expect(isTrustedSameOriginMessage({ origin: 'null' }, expected)).toBe(false);
    expect(isTrustedSameOriginMessage({ origin: 'null' }, 'file:///tmp/index.html')).toBe(false);
    expect(isTrustedSameOriginMessage({ origin: '' }, expected)).toBe(false);
    expect(isTrustedSameOriginMessage({ origin: 'not a valid url' }, expected)).toBe(false);
    expect(isTrustedSameOriginMessage({ origin: 'javascript:alert(1)' }, expected)).toBe(false);

    // Feature-detected globalThis.Origin path (including fallback from Origin.from(ev) -> Origin.from(ev.origin))
    const FakeOrigin = {
      from(input: unknown) {
        if (typeof input !== 'string') {
          throw new TypeError('Synthetic event requires string origin fallback');
        }
        if (input === 'null') {
          return { opaque: true, isSameOrigin: () => false };
        }
        const parsed = new URL(input);
        return {
          opaque: parsed.origin === 'null',
          _origin: parsed.origin,
          isSameOrigin(other: { opaque?: boolean; _origin?: string }) {
            return !other.opaque && parsed.origin !== 'null' && parsed.origin === other._origin;
          },
        };
      },
    };
    (globalThis as Record<string, unknown>).Origin = FakeOrigin;
    try {
      expect(isTrustedSameOriginMessage({ origin: 'https://hangsoc.example' }, expected)).toBe(true);
      expect(isTrustedSameOriginMessage({ origin: 'https://evil.example' }, expected)).toBe(false);
      expect(isTrustedSameOriginMessage({ origin: 'null' }, expected)).toBe(false);
    } finally {
      delete (globalThis as Record<string, unknown>).Origin;
    }
  });

  it('rejects token bypasses and uses 2-phase Molly boost handshake without losing Barn items', () => {
    const sim = createFreshSim();
    sim.addFarmItemToBarn('cinnamon_apple_pie', 1);

    const framePostMessage = vi.fn();
    const fakeContentWindow = { postMessage: framePostMessage } as unknown as Window;
    const supplyBtn = { disabled: true, title: '' } as unknown as HTMLButtonElement;
    const fakeFrame = {
      contentWindow: fakeContentWindow,
      src: 'https://hangsoc.example/game/trang-trai-hang-soc/minigames/block-blast.html?embed=1',
    } as unknown as HTMLIFrameElement;

    const fakeBox = {
      querySelector: (sel: string) => {
        if (sel === '#paBonusGameFrame') return fakeFrame;
        if (sel === '#btnPaBonusMollySupply') return supplyBtn;
        return null;
      },
      querySelectorAll: () => [],
    } as unknown as HTMLElement;

    const fakeRoot = {
      querySelector: (sel: string) => {
        if (sel === '#paBonusGameFrame') return fakeFrame;
        if (sel === '#puzzleArcadeDialogContent') return fakeBox;
        return null;
      },
    } as unknown as HTMLElement;

    const onParentRefresh = vi.fn();
    const showToast = vi.fn();
    const bridge = new BonusArcadeBridgeController(fakeRoot, sim, {
      onParentRefresh,
      showToast,
    });

    const token = bridge.activate('block_blast');

    // 1. Clicking Molly supply BEFORE iframe sends 'ready' must NOT deduct or post boost
    bridge.triggerMollySupply(fakeBox);
    expect(sim.getFarmItemCount('cinnamon_apple_pie')).toBe(1);
    expect(framePostMessage).not.toHaveBeenCalled();
    expect(showToast).toHaveBeenCalledWith('Đang tải bàn chơi...', '⏳');

    // 2. Forged messages (wrong origin, null origin, wrong source, missing/wrong token) are ignored
    dispatchWindowMessage({
      origin: 'https://evil.example',
      source: fakeContentWindow,
      data: { channel: BONUS_ARCADE_CHANNEL, type: 'ready', gameId: 'block_blast', token },
    });
    dispatchWindowMessage({
      origin: 'null',
      source: fakeContentWindow,
      data: { channel: BONUS_ARCADE_CHANNEL, type: 'ready', gameId: 'block_blast', token },
    });
    dispatchWindowMessage({
      origin: 'https://hangsoc.example',
      source: {} as Window,
      data: { channel: BONUS_ARCADE_CHANNEL, type: 'ready', gameId: 'block_blast', token },
    });
    dispatchWindowMessage({
      origin: 'https://hangsoc.example',
      source: fakeContentWindow,
      data: { channel: BONUS_ARCADE_CHANNEL, type: 'ready', gameId: 'block_blast' },
    });
    dispatchWindowMessage({
      origin: 'https://hangsoc.example',
      source: fakeContentWindow,
      data: {
        channel: BONUS_ARCADE_CHANNEL,
        type: 'ready',
        gameId: 'block_blast',
        token: 'hsb_wrong_token',
      },
    });
    expect(framePostMessage).not.toHaveBeenCalled();

    // 3. Valid 'ready' unlocks bridge and sends 'init' with exact targetOrigin (never '*')
    dispatchWindowMessage({
      origin: 'https://hangsoc.example',
      source: fakeContentWindow,
      data: { channel: BONUS_ARCADE_CHANNEL, type: 'ready', gameId: 'block_blast', token },
    });
    expect(framePostMessage).toHaveBeenCalledTimes(1);
    expect(framePostMessage).toHaveBeenLastCalledWith(
      expect.objectContaining({
        channel: BONUS_ARCADE_CHANNEL,
        type: 'init',
        gameId: 'block_blast',
        token,
      }),
      'https://hangsoc.example'
    );
    expect(supplyBtn.disabled).toBe(false);

    // 4. Triggering Molly boost posts message with exact origin and does NOT deduct yet
    bridge.triggerMollySupply(fakeBox);
    expect(sim.getFarmItemCount('cinnamon_apple_pie')).toBe(1);
    expect(framePostMessage).toHaveBeenCalledTimes(2);
    expect(framePostMessage).toHaveBeenLastCalledWith(
      expect.objectContaining({
        channel: BONUS_ARCADE_CHANNEL,
        type: 'molly-boost',
        gameId: 'block_blast',
        token,
        boostKind: 'clear_rescue',
      }),
      'https://hangsoc.example'
    );

    // 5. Iframe rejects boost (e.g. game already won/over) -> Barn item MUST remain untouched!
    showToast.mockClear();
    dispatchWindowMessage({
      origin: 'https://hangsoc.example',
      source: fakeContentWindow,
      data: {
        channel: BONUS_ARCADE_CHANNEL,
        type: 'boost-applied',
        gameId: 'block_blast',
        token,
        ok: false,
        msgVi: 'Chỉ dùng vật phẩm Bà Molly khi ván đang diễn ra!',
      },
    });
    expect(sim.getFarmItemCount('cinnamon_apple_pie')).toBe(1);
    expect(showToast).toHaveBeenCalledWith(
      'Chỉ dùng vật phẩm Bà Molly khi ván đang diễn ra!',
      '🥧'
    );
    expect(onParentRefresh).not.toHaveBeenCalled();

    // 6. Retry while actively playing -> iframe replies ok: true -> Barn item deducted ONCE!
    bridge.triggerMollySupply(fakeBox);
    expect(sim.getFarmItemCount('cinnamon_apple_pie')).toBe(1);
    dispatchWindowMessage({
      origin: 'https://hangsoc.example',
      source: fakeContentWindow,
      data: {
        channel: BONUS_ARCADE_CHANNEL,
        type: 'boost-applied',
        gameId: 'block_blast',
        token,
        ok: true,
        msgVi: 'Bánh Táo Bà Molly đã quét sạch 1 hàng & đổi 3 khối mới!',
      },
    });
    expect(sim.getFarmItemCount('cinnamon_apple_pie')).toBe(0);
    expect(onParentRefresh).toHaveBeenCalledTimes(1);

    // 7. Bridge 'score' before 'victory' must NOT swallow weekly House Cup progress, and 'defeat' increments minigamePlays once per runId
    dispatchWindowMessage({
      origin: 'https://hangsoc.example',
      source: fakeContentWindow,
      data: {
        channel: BONUS_ARCADE_CHANNEL,
        type: 'score',
        gameId: 'block_blast',
        token,
        bestScore: 2600,
        bestCombo: 5,
        unlockedStage: 2,
      },
    });
    dispatchWindowMessage({
      origin: 'https://hangsoc.example',
      source: fakeContentWindow,
      data: {
        channel: BONUS_ARCADE_CHANNEL,
        type: 'victory',
        gameId: 'block_blast',
        token,
        stage: 1,
        score: 2600,
        combo: 5,
        runId: 'bridge_score_before_victory_1',
      },
    });
    expect(sim.state.minigameLeaderboard?.records.block_blast.weekly?.stagesCleared).toBe(1);
    expect(sim.state.minigameLeaderboard?.records.block_blast.weekly?.weightedScore).toBe(20);
    expect(sim.state.minigamePlays?.block_blast).toBe(1);

    dispatchWindowMessage({
      origin: 'https://hangsoc.example',
      source: fakeContentWindow,
      data: {
        channel: BONUS_ARCADE_CHANNEL,
        type: 'defeat',
        gameId: 'block_blast',
        token,
        stage: 2,
        score: 400,
        runId: 'bridge_defeat_1',
      },
    });
    dispatchWindowMessage({
      origin: 'https://hangsoc.example',
      source: fakeContentWindow,
      data: {
        channel: BONUS_ARCADE_CHANNEL,
        type: 'defeat',
        gameId: 'block_blast',
        token,
        stage: 2,
        score: 400,
        runId: 'bridge_defeat_1',
      },
    });
    expect(sim.state.minigamePlays?.block_blast).toBe(2);

    // 8. Visibility auto-pause posts with exact targetOrigin (never '*')
    bridge.sendVisibilityPause(true);
    expect(framePostMessage).toHaveBeenLastCalledWith(
      expect.objectContaining({
        channel: BONUS_ARCADE_CHANNEL,
        type: 'visibility-pause',
        gameId: 'block_blast',
        token,
        paused: true,
      }),
      'https://hangsoc.example'
    );

    bridge.deactivate();
  });

  it('verifies static security and lifecycle invariants across all 3 embedded HTML games and modal sources', async () => {
    const { fs, path, rootDir } = await loadNodeFsAndPath();
    const htmlFiles = ['block-blast.html', 'pvz.html', 'bubble-shooter.html'];

    for (const file of htmlFiles) {
      const html = fs.readFileSync(path.join(rootDir, 'public', 'minigames', file), 'utf8');
      // Zero wildcard postMessage(..., '*')
      expect(html).not.toMatch(/postMessage\s*\([\s\S]{0,300}?,\s*['"]\*['"]\s*\)/);
      // Zero inverted token bypass (data.token && data.token !== EMBED_TOKEN)
      expect(html).not.toMatch(
        /EMBED_TOKEN\s*&&\s*(?:data|msg)\.token\s*&&\s*(?:data|msg)\.token\s*!==\s*EMBED_TOKEN/
      );
      // Strict token comparison + same-origin check + visibility auto-pause + playable-state ok:false guard
      expect(html).toMatch(/EMBED_TOKEN\s*&&\s*(?:data|msg)\.token\s*!==\s*EMBED_TOKEN/);
      expect(html).toContain('isTrustedParentMessage');
      expect(html).toContain('visibility-pause');
      expect(html).toContain('visibilitychange');
      expect(html).toContain('ok: false');
      // Embedded iframe uses sandbox="allow-scripts allow-same-origin" (no allow-forms):
      // ANY <form> (including <form method="dialog">) or type="submit" button would be blocked by the browser!
      expect(html).not.toMatch(/<form\b/i);
      expect(html).not.toMatch(/type\s*=\s*['"]submit['"]/i);
    }

    // Verify Block Blast dialog buttons close via JS dialog.close(action) & handle retry before won-advance
    const bbHtml = fs.readFileSync(
      path.join(rootDir, 'public', 'minigames', 'block-blast.html'),
      'utf8'
    );
    expect(bbHtml).toContain('resultDialog.close(action)');
    const retryBranchIdx = bbHtml.indexOf("else if (action === 'retry')");
    const wonBranchIdx = bbHtml.indexOf("else if (action === 'next' || state.status === 'won')");
    expect(retryBranchIdx).toBeGreaterThan(-1);
    expect(wonBranchIdx).toBeGreaterThan(retryBranchIdx);

    // Bridge source itself must never use wildcard postMessage or Math.random()
    const bridgeSrc = fs.readFileSync(
      path.join(rootDir, 'src', 'ui', 'bonusArcadeBridge.ts'),
      'utf8'
    );
    expect(bridgeSrc).not.toMatch(/postMessage\s*\([\s\S]{0,300}?,\s*['"]\*['"]\s*\)/);
    expect(bridgeSrc).not.toContain('Math.random(');

    // Match-3 surfaces bonus tabs; Puzzle Arcade updated to 10 Môn & presentation labels; Seed Quiz avoids sprite spoiler
    const match3Src = fs.readFileSync(path.join(rootDir, 'src', 'ui', 'match3Modal.ts'), 'utf8');
    expect(match3Src).toContain('buildBonusArcadeTabsHtml');
    expect(match3Src).toContain('[data-pa-bonus]');

    const puzzleSrc = fs.readFileSync(
      path.join(rootDir, 'src', 'ui', 'puzzleArcadeModal.ts'),
      'utf8'
    );
    expect(puzzleSrc).toContain("'10 Môn'");
    expect(puzzleSrc).not.toContain("'9 Môn'");
    expect(puzzleSrc).not.toContain("'7 Môn'");
    expect(puzzleSrc).not.toContain("'6 Môn'");
    expect(puzzleSrc).toContain('sendVisibilityPause');

    const seedQuizSrc = fs.readFileSync(path.join(rootDir, 'src', 'ui', 'seedQuizModal.ts'), 'utf8');
    expect(seedQuizSrc).toContain('sq-prompt-badge');

    // Reduced motion & focus-visible guards (no global 0.01ms)
    for (const cssFile of ['match3Modal.css', 'seedQuizModal.css']) {
      const css = fs.readFileSync(path.join(rootDir, 'src', 'styles', cssFile), 'utf8');
      expect(css).toContain('prefers-reduced-motion: reduce');
      expect(css).not.toContain('0.01ms');
    }
    const seedQuizCss = fs.readFileSync(
      path.join(rootDir, 'src', 'styles', 'seedQuizModal.css'),
      'utf8'
    );
    expect(seedQuizCss).toContain(':focus-visible');
  });
});
