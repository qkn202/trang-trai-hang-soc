import {
  BONUS_ARCADE_META,
  BONUS_ARCADE_ORDER,
  createBonusArcadeOverallSubmission,
  isBonusArcadeGameId,
} from '../sim/bonusArcadeGames';
import type { ParkSimulation } from '../sim/simulation';
import type { BonusArcadeGameId } from '../types/game';
import { submitBonusArcadeOverallRecord } from '../hpvn/bridge';
import { compactSickle } from '../hpvn/toolIcons';
import { levelBarHtml } from '../hpvn/levelBar';
import { getMaxStageForDiscipline } from '../data/match3Levels';
import {
  getMinigameToolSickleCost,
  MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE,
} from '../data/minigameToolPricing';

export const BONUS_ARCADE_CHANNEL = 'hs-bonus-arcade';

const MOLLY_BOOST_ACK_TIMEOUT_MS = 3000;
const BUBBLE_SHOOTER_SHOP_ITEM_IDS: ReadonlySet<string> = new Set([
  'rainbow',
  'fire',
  'bolt',
  'shots5',
]);

export interface BonusArcadeBridgeCallbacks {
  onParentRefresh: () => void;
  showToast: (msg: string, icon?: string) => void;
}

export interface BonusArcadeViewMarkup {
  levelBarHtml: string;
  stageViewportHtml: string;
  controlsBarHtml: string;
}

type WebOriginInstance = {
  isSameOrigin(other: unknown): boolean;
  opaque?: boolean;
};

type WebOriginConstructor = {
  from(value: unknown): WebOriginInstance;
};

function escapeHtml(val: unknown): string {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getBonusBaseUrl(): string {
  const raw =
    (typeof import.meta !== 'undefined' &&
      (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL) ||
    '/game/trang-trai-hang-soc/';
  const trimmed = String(raw).trim() || '/';
  return trimmed.endsWith('/') ? trimmed : `${trimmed}/`;
}

export function getBonusTargetOrigin(expectedHref?: string): string {
  const href =
    expectedHref ??
    (typeof window !== 'undefined' && window.location ? window.location.href : '');
  try {
    const parsed = new URL(href);
    if (parsed.origin && parsed.origin !== 'null') {
      return parsed.origin;
    }
  } catch {
    // Fall back to window.location.origin or href below
  }
  if (
    typeof window !== 'undefined' &&
    window.location?.origin &&
    window.location.origin !== 'null'
  ) {
    return window.location.origin;
  }
  return href;
}

export function isTrustedSameOriginMessage(
  ev: Pick<MessageEvent, 'origin'>,
  expectedHref?: string
): boolean {
  const href =
    expectedHref ??
    (typeof window !== 'undefined' && window.location ? window.location.href : '');
  if (!href || typeof ev?.origin !== 'string' || !ev.origin || ev.origin === 'null') {
    return false;
  }

  if ('Origin' in globalThis) {
    const OriginCtor = (globalThis as unknown as { Origin?: WebOriginConstructor }).Origin;
    if (OriginCtor && typeof OriginCtor.from === 'function') {
      try {
        const expectedOrigin = OriginCtor.from(href);
        if (expectedOrigin.opaque) return false;
        let eventOrigin: WebOriginInstance;
        try {
          eventOrigin = OriginCtor.from(ev);
        } catch {
          eventOrigin = OriginCtor.from(ev.origin);
        }
        if (eventOrigin.opaque) return false;
        return expectedOrigin.isSameOrigin(eventOrigin);
      } catch {
        return false;
      }
    }
  }

  try {
    const expectedUrl = new URL(href);
    const candidateUrl = new URL(ev.origin);
    return (
      expectedUrl.origin !== 'null' &&
      candidateUrl.origin !== 'null' &&
      candidateUrl.origin === expectedUrl.origin
    );
  } catch {
    return false;
  }
}

export function generateBonusBridgeToken(): string {
  const webCrypto = globalThis.crypto;
  if (webCrypto && typeof webCrypto.randomUUID === 'function') {
    return `hsb_${webCrypto.randomUUID().replace(/-/g, '')}`;
  }
  if (webCrypto && typeof webCrypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(16);
    webCrypto.getRandomValues(bytes);
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    return `hsb_${hex}`;
  }
  throw new Error('Secure Web Crypto API unavailable for bonus bridge token generation');
}

export function buildBonusArcadeTabGroupLabelHtml(labelVi: string, isBonus = false): string {
  return `<span class="pa-tab-group-label${isBonus ? ' is-bonus' : ''}" role="presentation" aria-hidden="true">${escapeHtml(labelVi)}</span>`;
}

export function buildBonusArcadeTabsHtml(
  sim: ParkSimulation,
  activeBonus: BonusArcadeGameId | null
): string {
  return BONUS_ARCADE_ORDER.map((gid) => {
    const bMeta = BONUS_ARCADE_META[gid];
    const bRec = sim.getBonusArcadeRecord(gid);
    const isSelected = activeBonus === gid;
    const clampedStage = Math.max(1, Math.min(getMaxStageForDiscipline(gid), bRec.unlockedStage));
    const lvBadge = `Màn ${clampedStage}`;
    return `
              <button type="button" role="tab" aria-selected="${isSelected}" data-pa-bonus="${gid}" class="pa-mode-tab is-bonus-tab pa-mode-tab-bonus ${isSelected ? 'active' : ''}" title="${escapeHtml(bMeta.titleVi)} • ${escapeHtml(bMeta.specialtyTagVi)}">
                <span class="pa-tab-name"><span class="pa-tab-name-full">${bMeta.icon} ${escapeHtml(bMeta.shortTabVi)}</span><span class="pa-tab-name-short"><span class="pa-tab-ico">${bMeta.icon}</span> ${escapeHtml(bMeta.shortTabVi)}</span></span> <span class="pa-tab-badges"><span class="pa-tab-lv" data-pa-bonus-lv="${gid}">${escapeHtml(lvBadge)}</span></span>
              </button>`;
  }).join('');
}

export function buildBonusArcadeViewMarkup(
  sim: ParkSimulation,
  gameId: BonusArcadeGameId,
  bridgeToken: string,
  iframeReady = false
): BonusArcadeViewMarkup {
  const st = sim.state;
  const meta = BONUS_ARCADE_META[gameId];
  const rec = sim.getBonusArcadeRecord(gameId);
  const supply = sim.getBonusArcadeMollySupply(gameId);
  const baseUrl = getBonusBaseUrl();
  const clampedStage = Math.max(1, Math.min(getMaxStageForDiscipline(gameId), rec.unlockedStage));
  const stageHeading = `${meta.titleVi} · Màn ${clampedStage}`;
  const iframeSrc = `${baseUrl}minigames/${encodeURIComponent(meta.embedFile)}?embed=1&token=${encodeURIComponent(bridgeToken)}`;
  const pieSpriteSrc = `${baseUrl}sprites/ui_icon_pie_ready.webp`;

  const renderedLevelBarHtml = levelBarHtml({
    stage: `<span id="paBonusStageText">${escapeHtml(stageHeading)}</span>`,
    sub: '',
    stats: `<span id="paBonusStatsText" class="pa-bonus-stats-text">Kỷ lục: ${rec.bestScore.toLocaleString('vi-VN')} · Thắng: ${rec.winsCount}</span>`,
  });

  const stageViewportHtml = `
        <div class="pa-stage-viewport pa-bonus-stage-viewport">
          <div class="pa-bonus-iframe-shell">
            <iframe
              id="paBonusGameFrame"
              class="pa-bonus-iframe"
              src="${escapeHtml(iframeSrc)}"
              title="${escapeHtml(meta.titleVi)}"
              sandbox="allow-scripts allow-same-origin"
              allow="autoplay"
            ></iframe>
          </div>
        </div>
      `;

  const controlsBarHtml = `
        <div class="pa-controls-bar pa-bonus-controls-bar pa-bonus-controls-row">
          <button
            id="btnPaBonusMollySupply"
            type="button"
            class="pa-tool-btn gold pa-bonus-molly-btn"
            ${!supply.ready || !iframeReady ? 'disabled' : ''}
            title="${escapeHtml(`${supply.titleVi}: ${supply.descVi} (Kho: ${supply.haveQty} ${supply.itemNameVi})`)}"
          >
            <img src="${escapeHtml(pieSpriteSrc)}" alt="" width="20" height="20" class="aaa-synergy-sprite" />
            <span class="pa-bonus-molly-copy">
              <strong>${escapeHtml(supply.titleVi)}</strong>
              <span id="paBonusMollyQty" class="pa-cost-pill">${st.sandboxMode ? '∞' : `${supply.haveQty}/${supply.qtyNeeded}`}</span>
            </span>
          </button>
          <div class="pa-bonus-specialty-pill pa-bonus-spec-pill" title="${escapeHtml(meta.specialtyDescVi)}">
            <span class="pa-bonus-specialty-tag">${escapeHtml(meta.specialtyTagVi)}</span>
            <span class="pa-bonus-specialty-desc">${escapeHtml(meta.specialtyDescVi)}</span>
          </div>
        </div>
      `;

  return {
    levelBarHtml: renderedLevelBarHtml,
    stageViewportHtml,
    controlsBarHtml,
  };
}

export function scrollActiveArcadeTabIntoView(
  box: HTMLElement | null,
  smooth = true
): void {
  if (!box || typeof box.querySelector !== 'function') return;
  const run = () => {
    const activeTab = box.querySelector(
      '.pa-mode-tabs .pa-mode-tab.active, .pa-mode-tabs .pa-mode-tab[aria-selected="true"]'
    ) as HTMLElement | null;
    if (!activeTab || typeof activeTab.scrollIntoView !== 'function') return;
    try {
      activeTab.scrollIntoView({
        behavior: smooth ? 'smooth' : 'auto',
        block: 'nearest',
        inline: 'center',
      });
    } catch {
      // Fallback for engines without ScrollIntoViewOptions
      try {
        activeTab.scrollIntoView(false);
      } catch {
        // Ignore stub environments
      }
    }
  };
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(run);
  } else {
    run();
  }
}

export class BonusArcadeBridgeController {
  private readonly root: HTMLElement;
  private readonly sim: ParkSimulation;
  private readonly callbacks: BonusArcadeBridgeCallbacks;
  public activeGame: BonusArcadeGameId | null = null;
  public bridgeToken = '';
  private messageListenerAttached = false;
  private iframeReady = false;
  private pendingMollyBoost = false;
  private pendingMollyTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly seenDefeatRunIds = new Set<string>();
  private readonly stageToolPurchases = new Map<string, number>();

  constructor(
    root: HTMLElement,
    sim: ParkSimulation,
    callbacks: BonusArcadeBridgeCallbacks
  ) {
    this.root = root;
    this.sim = sim;
    this.callbacks = callbacks;
  }

  public activate(gameId: BonusArcadeGameId): string {
    this.teardownIframe();
    this.activeGame = gameId;
    this.iframeReady = false;
    this.clearPendingMollyBoost();
    this.bridgeToken = generateBonusBridgeToken();
    this.attachMessageListener();
    return this.bridgeToken;
  }

  public deactivate(): void {
    this.teardownIframe();
    this.activeGame = null;
  }

  public teardownIframe(): void {
    this.detachMessageListener();
    this.iframeReady = false;
    this.clearPendingMollyBoost();
    this.bridgeToken = '';
    const frame = this.getActiveIframe();
    if (frame) {
      try {
        frame.src = 'about:blank';
      } catch {
        // Ignore teardown errors
      }
    }
  }

  public buildTabsHtml(): string {
    return buildBonusArcadeTabsHtml(this.sim, this.activeGame);
  }

  public buildViewMarkup(): BonusArcadeViewMarkup | null {
    if (!this.activeGame) return null;
    return buildBonusArcadeViewMarkup(
      this.sim,
      this.activeGame,
      this.bridgeToken,
      this.iframeReady
    );
  }

  public bindControls(
    box: HTMLElement,
    onSwitchBonusGame: (gameId: BonusArcadeGameId) => void
  ): void {
    box.querySelectorAll<HTMLButtonElement>('[data-pa-bonus]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const raw = btn.dataset.paBonus;
        if (isBonusArcadeGameId(raw) && raw !== this.activeGame) {
          onSwitchBonusGame(raw);
        }
      });
    });

    box.querySelector('#btnPaBonusMollySupply')?.addEventListener('click', () => {
      this.triggerMollySupply(box);
    });
  }

  public triggerMollySupply(box: HTMLElement): void {
    const gid = this.activeGame;
    if (!gid) return;
    const meta = BONUS_ARCADE_META[gid];
    const supply = this.sim.getBonusArcadeMollySupply(gid);
    if (!supply.ready) {
      this.callbacks.showToast(
        `Cần ${supply.qtyNeeded} ${supply.itemNameVi} trong Kho Đỏ (${supply.haveQty}/${supply.qtyNeeded})!`,
        '🥧'
      );
      this.refreshHeaderAndControls(gid);
      return;
    }

    const frame =
      (box.querySelector('#paBonusGameFrame') as HTMLIFrameElement | null) ??
      this.getActiveIframe();
    if (!this.iframeReady || !frame?.contentWindow) {
      this.callbacks.showToast('Đang tải bàn chơi...', '⏳');
      return;
    }
    if (this.pendingMollyBoost) return;

    this.pendingMollyBoost = true;
    this.pendingMollyTimer = setTimeout(() => {
      this.pendingMollyBoost = false;
      this.pendingMollyTimer = null;
      if (this.activeGame) {
        this.refreshHeaderAndControls(this.activeGame);
      }
    }, MOLLY_BOOST_ACK_TIMEOUT_MS);

    this.refreshHeaderAndControls(gid);
    frame.contentWindow.postMessage(
      {
        channel: BONUS_ARCADE_CHANNEL,
        type: 'molly-boost',
        gameId: gid,
        token: this.bridgeToken,
        boostKind: supply.boostKind ?? meta.mollyBoostKind,
      },
      getBonusTargetOrigin()
    );
  }

  public syncWallet(): void {
    const gid = this.activeGame;
    if (!gid || !this.bridgeToken || !this.iframeReady) return;
    const frame = this.getActiveIframe();
    if (!frame?.contentWindow) return;
    frame.contentWindow.postMessage(
      {
        channel: BONUS_ARCADE_CHANNEL,
        type: 'wallet-sync',
        gameId: gid,
        token: this.bridgeToken,
        galleons: this.sim.state.galleons,
        sandboxMode: Boolean(this.sim.state.sandboxMode),
      },
      getBonusTargetOrigin()
    );
  }

  public syncAudio(soundEnabled?: boolean): void {
    const gid = this.activeGame;
    if (!gid || !this.bridgeToken) return;
    const frame = this.getActiveIframe();
    if (!frame?.contentWindow) return;
    const enabled =
      typeof soundEnabled === 'boolean' ? soundEnabled : Boolean(this.sim.audio.enabled);
    frame.contentWindow.postMessage(
      {
        channel: BONUS_ARCADE_CHANNEL,
        type: 'audio-sync',
        gameId: gid,
        token: this.bridgeToken,
        soundEnabled: enabled,
        muted: !enabled,
      },
      getBonusTargetOrigin()
    );
  }

  public sendVisibilityPause(paused: boolean): void {
    const gid = this.activeGame;
    if (!gid || !this.bridgeToken) return;
    const frame = this.getActiveIframe();
    if (!frame?.contentWindow) return;
    frame.contentWindow.postMessage(
      {
        channel: BONUS_ARCADE_CHANNEL,
        type: 'visibility-pause',
        gameId: gid,
        token: this.bridgeToken,
        paused: Boolean(paused),
      },
      getBonusTargetOrigin()
    );
  }

  public refreshHeaderAndControls(gameId: BonusArcadeGameId, refreshRank = false): void {
    const box = this.root.querySelector('#puzzleArcadeDialogContent') as HTMLElement | null;
    if (!box) return;
    const st = this.sim.state;
    const meta = BONUS_ARCADE_META[gameId];
    const rec = this.sim.getBonusArcadeRecord(gameId);
    const supply = this.sim.getBonusArcadeMollySupply(gameId);

    const starsEl = box.querySelector('#paStarsText');
    if (starsEl) starsEl.textContent = st.sandboxMode ? '∞' : compactSickle(st.match3.stars);
    const sandEl = box.querySelector('#paSandText');
    if (sandEl) sandEl.textContent = st.sandboxMode ? '∞' : String(st.timeSand);
    const goldEl = box.querySelector('#paGoldText');
    if (goldEl) goldEl.textContent = st.sandboxMode ? '∞' : compactSickle(st.galleons);
    const talEl = box.querySelector('#paTalismanText');
    if (talEl) talEl.textContent = st.sandboxMode ? '∞' : String(this.sim.getPhoenixTalismanCount());
    if (refreshRank) {
      const rankEl = box.querySelector('#paRankText');
      if (rankEl && typeof this.sim.getPlayerMinigameRank === 'function') {
        rankEl.textContent = `#${compactSickle(this.sim.getPlayerMinigameRank(gameId, 'valley'))}`;
      }
    }

    const clampedStage = Math.max(1, Math.min(getMaxStageForDiscipline(gameId), rec.unlockedStage));
    const stageEl = box.querySelector('#paBonusStageText');
    if (stageEl) {
      stageEl.textContent = `${meta.titleVi} · Màn ${clampedStage}`;
    }
    const statsEl = box.querySelector('#paBonusStatsText');
    if (statsEl) {
      statsEl.textContent = `Kỷ lục: ${rec.bestScore.toLocaleString('vi-VN')} · Thắng: ${rec.winsCount}`;
    }
    const tabLvEl = box.querySelector(`[data-pa-bonus-lv="${gameId}"]`);
    if (tabLvEl) {
      tabLvEl.textContent = `Màn ${clampedStage}`;
    }

    const supplyBtn = box.querySelector('#btnPaBonusMollySupply') as HTMLButtonElement | null;
    if (supplyBtn) {
      supplyBtn.disabled = !supply.ready || !this.iframeReady || this.pendingMollyBoost;
      supplyBtn.title = !this.iframeReady
        ? 'Đang tải bàn chơi...'
        : `${supply.titleVi}: ${supply.descVi} (Kho: ${supply.haveQty} ${supply.itemNameVi})`;
    }
    const qtyEl = box.querySelector('#paBonusMollyQty');
    if (qtyEl) {
      qtyEl.textContent = st.sandboxMode ? '∞' : `${supply.haveQty}/${supply.qtyNeeded}`;
    }
  }

  private clearPendingMollyBoost(): void {
    this.pendingMollyBoost = false;
    if (this.pendingMollyTimer !== null) {
      clearTimeout(this.pendingMollyTimer);
      this.pendingMollyTimer = null;
    }
  }

  private getActiveIframe(): HTMLIFrameElement | null {
    return this.root.querySelector('#paBonusGameFrame') as HTMLIFrameElement | null;
  }

  private attachMessageListener(): void {
    if (this.messageListenerAttached || typeof window === 'undefined') return;
    window.addEventListener('message', this.handleMessage);
    this.messageListenerAttached = true;
  }

  private detachMessageListener(): void {
    if (!this.messageListenerAttached || typeof window === 'undefined') return;
    window.removeEventListener('message', this.handleMessage);
    this.messageListenerAttached = false;
  }

  private readonly handleMessage = (ev: MessageEvent): void => {
    if (!isTrustedSameOriginMessage(ev)) return;
    const frame = this.getActiveIframe();
    if (!frame?.contentWindow || ev.source !== frame.contentWindow) return;

    const data = ev.data as Record<string, unknown> | null | undefined;
    if (!data || typeof data !== 'object') return;
    if (data.channel !== BONUS_ARCADE_CHANNEL) return;
    const gameId = this.activeGame;
    if (!gameId || data.gameId !== gameId) return;
    if (!this.bridgeToken || data.token !== this.bridgeToken) return;

    const meta = BONUS_ARCADE_META[gameId];
    const type = String(data.type ?? '');

    if (type === 'ready') {
      this.iframeReady = true;
      const rec = this.sim.getBonusArcadeRecord(gameId);
      const reducedMotion = Boolean(
        typeof window !== 'undefined' &&
          window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      );
      frame.contentWindow.postMessage(
        {
          channel: BONUS_ARCADE_CHANNEL,
          type: 'init',
          gameId,
          token: this.bridgeToken,
          state: rec,
          record: rec,
          galleons: this.sim.state.galleons,
          sandboxMode: Boolean(this.sim.state.sandboxMode),
          soundEnabled: Boolean(this.sim.audio.enabled),
          reducedMotion,
        },
        getBonusTargetOrigin()
      );
      this.refreshHeaderAndControls(gameId);
      return;
    }

    if (type === 'victory') {
      const outcome = this.sim.completeBonusArcadeVictory(gameId, {
        stage: typeof data.stage === 'number' ? data.stage : undefined,
        score: typeof data.score === 'number' ? data.score : undefined,
        combo: typeof data.combo === 'number' ? data.combo : undefined,
        isBoss: Boolean(data.isBoss),
        runId: typeof data.runId === 'string' ? data.runId : undefined,
        elapsedMs: typeof data.elapsedMs === 'number' ? data.elapsedMs : undefined,
      });
      if (outcome.ok) {
        // Clear per-stage tool purchase counters once that stage is legitimately cleared
        const maxStageForGame = getMaxStageForDiscipline(gameId);
        const clearedStageNum =
          typeof outcome.stage === 'number' && Number.isFinite(outcome.stage)
            ? Math.max(1, Math.min(maxStageForGame, Math.floor(outcome.stage)))
            : null;
        if (clearedStageNum !== null) {
          const stagePrefix = `${gameId}:stage:${clearedStageNum}:`;
          for (const k of [...this.stageToolPurchases.keys()]) {
            if (k.startsWith(stagePrefix)) this.stageToolPurchases.delete(k);
          }
        }
        if (outcome.proofDigest) {
          const submission = createBonusArcadeOverallSubmission(this.sim, gameId, outcome, {
            elapsedMs: typeof data.elapsedMs === 'number' ? data.elapsedMs : undefined,
          });
          if (submission) {
            void submitBonusArcadeOverallRecord(submission);
          }
        }
        frame.contentWindow.postMessage(
          {
            channel: BONUS_ARCADE_CHANNEL,
            type: 'victory-result',
            gameId,
            token: this.bridgeToken,
            stage: outcome.stage,
            sickleEarned: outcome.sickleEarned,
            starsEarned: outcome.starsEarned,
            isFirstClear: Boolean(outcome.isFirstClear),
            galleons: this.sim.state.galleons,
            sandboxMode: Boolean(this.sim.state.sandboxMode),
          },
          getBonusTargetOrigin()
        );
        this.refreshHeaderAndControls(gameId, true);
        this.syncWallet();
        this.callbacks.showToast(outcome.msg, meta.icon);
        this.callbacks.onParentRefresh();
      }
      return;
    }

    if (type === 'defeat') {
      const rawRunId = typeof data.runId === 'string' ? data.runId.trim().slice(0, 120) : '';
      if (rawRunId) {
        const dedupeKey = `${gameId}:${rawRunId}`;
        if (this.seenDefeatRunIds.has(dedupeKey)) return;
        this.seenDefeatRunIds.add(dedupeKey);
        if (this.seenDefeatRunIds.size > 64) {
          const oldest = this.seenDefeatRunIds.values().next().value;
          if (oldest !== undefined) this.seenDefeatRunIds.delete(oldest);
        }
      }
      if (
        !this.sim.isVisitingNeighbor &&
        !this.sim.isHeadmasterPreview &&
        !this.sim.state.sandboxMode &&
        !this.sim.state.sandboxTainted &&
        typeof this.sim.recordMinigamePlay === 'function'
      ) {
        this.sim.recordMinigamePlay(gameId);
        this.callbacks.onParentRefresh();
      }
      return;
    }

    if (type === 'score') {
      this.sim.recordBonusArcadeScore(gameId, {
        bestScore: typeof data.bestScore === 'number' ? data.bestScore : undefined,
        bestCombo: typeof data.bestCombo === 'number' ? data.bestCombo : undefined,
        unlockedStage: typeof data.unlockedStage === 'number' ? data.unlockedStage : undefined,
      });
      this.refreshHeaderAndControls(gameId);
      return;
    }

    if (type === 'audio-sync') {
      if (typeof data.request === 'boolean' && data.request) {
        this.syncAudio();
      }
      return;
    }

    if (type === 'buy-tool') {
      const requestId = typeof data.requestId === 'string' ? data.requestId.slice(0, 80) : '';
      const itemId = typeof data.itemId === 'string' ? data.itemId : '';
      const rawRunId = typeof data.runId === 'string' ? data.runId.trim().slice(0, 120) : '';
      const reply = (payload: {
        ok: boolean;
        purchasesMade: number;
        cost: number;
        msg: string;
      }): void => {
        frame.contentWindow?.postMessage(
          {
            channel: BONUS_ARCADE_CHANNEL,
            type: 'buy-tool-result',
            gameId,
            token: this.bridgeToken,
            requestId,
            itemId,
            ok: payload.ok,
            purchasesMade: payload.purchasesMade,
            cost: payload.cost,
            msg: payload.msg,
            galleons: this.sim.state.galleons,
            sandboxMode: Boolean(this.sim.state.sandboxMode),
          },
          getBonusTargetOrigin()
        );
      };

      if (gameId !== 'bubble_shooter' || !BUBBLE_SHOOTER_SHOP_ITEM_IDS.has(itemId) || !rawRunId) {
        reply({ ok: false, purchasesMade: 0, cost: 0, msg: 'Vật phẩm hỗ trợ không hợp lệ.' });
        return;
      }

      const parsedStageFromRun = rawRunId.match(/^bs_stage_(\d+)_/i);
      const maxStageForGame = getMaxStageForDiscipline(gameId);
      const stageScopeNum =
        typeof data.stage === 'number' && Number.isFinite(data.stage)
          ? Math.max(1, Math.min(maxStageForGame, Math.floor(data.stage)))
          : parsedStageFromRun
            ? Math.max(1, Math.min(maxStageForGame, Math.floor(Number(parsedStageFromRun[1]))))
            : null;
      // Key by stage (not ephemeral runId) so clicking Restart cannot reset the ×1.25 geometric price ramp
      const key =
        stageScopeNum !== null
          ? `${gameId}:stage:${stageScopeNum}:${itemId}`
          : `${gameId}:${rawRunId}:${itemId}`;
      const serverCount = this.stageToolPurchases.get(key) ?? 0;
      const clientCount =
        typeof data.purchasesMade === 'number' && Number.isFinite(data.purchasesMade)
          ? Math.max(0, Math.min(MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE, Math.floor(data.purchasesMade)))
          : 0;
      const boughtCount = Math.max(serverCount, clientCount);

      if (!this.sim.state.sandboxMode && boughtCount >= MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE) {
        const msg = `Màn này đã mua tối đa ${MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE}/${MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE} lượt vật phẩm này!`;
        this.callbacks.showToast(msg, '🪙');
        reply({
          ok: false,
          purchasesMade: boughtCount,
          cost: getMinigameToolSickleCost(boughtCount),
          msg,
        });
        return;
      }

      const authoritativeCost = getMinigameToolSickleCost(boughtCount);
      const pay = this.sim.spendPuzzleHelperGold(authoritativeCost);
      if (!pay.ok) {
        this.callbacks.showToast(pay.msg, '🪙');
        this.refreshHeaderAndControls(gameId);
        reply({
          ok: false,
          purchasesMade: boughtCount,
          cost: authoritativeCost,
          msg: pay.msg,
        });
        return;
      }

      const nextCount = this.sim.state.sandboxMode ? boughtCount : boughtCount + 1;
      if (!this.sim.state.sandboxMode) {
        this.stageToolPurchases.set(key, nextCount);
        if (this.stageToolPurchases.size > 128) {
          const oldest = this.stageToolPurchases.keys().next().value;
          if (oldest !== undefined) this.stageToolPurchases.delete(oldest);
        }
      }
      this.refreshHeaderAndControls(gameId);
      this.callbacks.onParentRefresh();
      reply({
        ok: true,
        purchasesMade: nextCount,
        cost: this.sim.state.sandboxMode ? 0 : authoritativeCost,
        msg: pay.msg,
      });
      return;
    }

    if (type === 'boost-applied') {
      if (!this.pendingMollyBoost) return;
      this.clearPendingMollyBoost();
      if (data.ok === true) {
        const res = this.sim.consumeBonusArcadeMollySupply(gameId);
        if (!res.ok) {
          this.refreshHeaderAndControls(gameId);
          this.callbacks.showToast(res.msg || 'Kho Đỏ không đủ vật phẩm Bà Molly!', '🥧');
          return;
        }
        const msgVi =
          typeof data.msgVi === 'string' && data.msgVi.trim()
            ? data.msgVi.trim()
            : res.msg || `${meta.mollyBoostTitleVi}: ${meta.mollyBoostDescVi}`;
        this.refreshHeaderAndControls(gameId);
        this.callbacks.showToast(msgVi, meta.icon);
        this.callbacks.onParentRefresh();
      } else {
        const msgVi =
          typeof data.msgVi === 'string' && data.msgVi.trim()
            ? data.msgVi.trim()
            : 'Chỉ dùng vật phẩm Bà Molly khi ván đang diễn ra!';
        this.refreshHeaderAndControls(gameId);
        this.callbacks.showToast(msgVi, '🥧');
      }
    }
  };
}
