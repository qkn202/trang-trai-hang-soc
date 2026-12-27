import type {
  BonusArcadeOverallSubmission,
  BonusArcadeRunProofRejectReason,
} from '../sim/bonusArcadeGames';
import type { ProofOfPlayEnvelope } from '../sim/proofOfPlay';
import { acceptServerNow } from './serverClock';
import type { HostFeature } from './serverRules';

// [P1-A6] Break runtime circular import bridge.ts <-> houseCup.ts via callback registration
const BRIDGE_DERBY_MAX_WEEKLY_MEMBER_POINTS = 2500;

export interface HouseCupSyncHandler {
  applyHouseCup: (cup: unknown) => void;
  invalidateHouseCupCache: () => void;
  getActiveHouseCupWeekKey: () => string;
}

let houseCupSyncHandler: HouseCupSyncHandler | null = null;

export function setHouseCupSyncHandler(handler: HouseCupSyncHandler | null): void {
  houseCupSyncHandler = handler;
}

// HPVN Game Zone bridge: the member comes from the parent's identity handoff (never a typed name) and the farm
// is kept by the HPVN server through the parent page (this frame never touches Firebase or another host).
// Outside HPVN (no handoff) the game does not start.
export interface HpvnIdentity { uid: string; displayName: string; house: string; nonce: string; issuedAt: number }

// The page that frames this game: HPVN, on this host or on GAME_ORIGIN, whose CSP lets only the site frame it.
// Enforce HTTPS (HTTP allowed only for loopback dev hosts), reject credentials/opaque origins,
// and honor optional build-time VITE_HPVN_PARENT_HOSTS allowlist when configured.
const LOCAL_STANDALONE_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]', '::1']);
const VALID_STANDALONE_HOUSES = new Set(['gryffindor', 'slytherin', 'ravenclaw', 'hufflepuff', 'none']);

const ALLOWED_PARENT_HOSTS: ReadonlySet<string> | null = (() => {
  const raw = (import.meta.env as Record<string, string | undefined>).VITE_HPVN_PARENT_HOSTS;
  if (typeof raw !== 'string' || !raw.trim()) return null;
  const set = new Set(
    raw
      .split(',')
      .map((h) => h.trim().toLowerCase())
      .filter(Boolean)
  );
  return set.size > 0 ? set : null;
})();

function resolveValidatedParentOrigin(referrer: string): string {
  try {
    if (!referrer) return '';
    const u = new URL(referrer);
    if (!u.origin || u.origin === 'null' || u.username || u.password) return '';
    const host = u.hostname.toLowerCase();
    const isLoopback = LOCAL_STANDALONE_HOSTS.has(host);
    if (u.protocol !== 'https:' && !(u.protocol === 'http:' && isLoopback)) return '';
    if (ALLOWED_PARENT_HOSTS && !isLoopback && !ALLOWED_PARENT_HOSTS.has(host)) return '';
    return u.origin;
  } catch {
    return '';
  }
}

const parent = resolveValidatedParentOrigin(typeof document !== 'undefined' ? document.referrer : '');

export let isStandaloneLocal = false;

function isLocalStandaloneAllowed(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined' || typeof location === 'undefined') {
    return false;
  }
  if (import.meta.env.MODE === 'test') return false;
  return Boolean(import.meta.env.DEV) || LOCAL_STANDALONE_HOSTS.has(String(location.hostname || '').toLowerCase());
}

let handoffHash = '';

function scrubIdentityHashFromUrl(): void {
  try {
    if (typeof window !== 'undefined' && typeof location !== 'undefined' && location.hash) {
      handoffHash = location.hash;
      window.history?.replaceState?.(null, '', `${location.pathname}${location.search}`);
    }
  } catch {
    // Ignore history API restrictions in opaque frames
  }
}

/**
 * Tải lại game từ bên trong khung HPVN. Phần định danh đã bị xoá khỏi địa chỉ nên `location.reload()` một mình sẽ luôn
 * dừng ở màn hình «Cần mở game từ HPVN»: tải lại cả trang HPVN, hoặc gắn lại định danh khi khung ở khác nguồn.
 */
export function reloadGame(): void {
  if (window.parent !== window) {
    try {
      window.parent.location.reload();
      return;
    } catch {
      window.history.replaceState(null, '', `${location.pathname}${location.search}${handoffHash}`);
    }
  }
  location.reload();
}

function readIdentity(): HpvnIdentity | null {
  try {
    const params = new URLSearchParams(location.hash.slice(1));
    const data = JSON.parse(params.get('hpvn-handoff') || 'null');
    if (window.parent !== window && parent && data
      && typeof data.uid === 'string' && typeof data.nonce === 'string' && data.nonce === params.get('hpvn-ticket')
      && data.uid.trim().length > 0 && data.uid.length <= 128
      && data.nonce.length >= 8 && data.nonce.length <= 256
      && typeof data.displayName === 'string' && typeof data.house === 'string'
      && typeof data.issuedAt === 'number' && Number.isFinite(data.issuedAt)
      && Math.abs(Date.now() - data.issuedAt) < 10 * 60 * 1000) {
      scrubIdentityHashFromUrl();
      return {
        uid: data.uid.trim(),
        displayName: data.displayName.trim().slice(0, 80) || 'Phù Thủy',
        house: data.house.trim().slice(0, 32),
        nonce: data.nonce,
        issuedAt: data.issuedAt,
      };
    }
  } catch { /* standalone */ }
  if (isLocalStandaloneAllowed()) {
    isStandaloneLocal = true;
    let house = 'gryffindor';
    let displayName = 'Phù Thủy Local';
    try {
      const sp = new URLSearchParams(location.search);
      const rawHouse = String(sp.get('house') || '').trim().toLowerCase();
      if (VALID_STANDALONE_HOUSES.has(rawHouse)) house = rawHouse;
      const rawName = String(sp.get('name') || '').trim().slice(0, 48);
      if (rawName) displayName = rawName;
    } catch { /* fallback defaults */ }
    return {
      uid: 'local-dev-wizard',
      displayName,
      house,
      nonce: 'local-dev-nonce',
      issuedAt: Date.now(),
    };
  }
  return null;
}

export const identity = readIdentity();
const pending = new Map<string, { resolve: (value: any) => void; reject: (error: Error & { code?: string }) => void; timer: number }>();
const newId = () => crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;

if (identity && !isStandaloneLocal) {
  // Khu Vườn Hagrid webapp rule: GameEmbedShell already clears status-bar & side insets, while iOS standalone
  // web apps also pass env(safe-area-inset-*) into the iframe. Zeroing --host-inset-* prevents double insets.
  for (const side of ['top', 'right', 'bottom', 'left'] as const) {
    document.documentElement.style.setProperty(`--host-inset-${side}`, '0px');
  }
  addEventListener('message', (event) => {
    const d = event.data;
    if (!identity || event.source !== window.parent || event.origin !== parent || d?.channel !== 'hpvn-game' || d.nonce !== identity.nonce) return;
    const wait = pending.get(d.id);
    if (!wait) return;
    clearTimeout(wait.timer); pending.delete(d.id);
    if (d.error) wait.reject(Object.assign(new Error(d.error), { code: d.code })); else wait.resolve(d.result);
  });
}

function buildLocalCupStub() {
  const houseMap: Record<string, string> = {
    gryffindor: 'Gryffindor',
    slytherin: 'Slytherin',
    ravenclaw: 'Ravenclaw',
    hufflepuff: 'Hufflepuff',
  };
  const house = houseMap[String(identity?.house || '').toLowerCase()] ?? null;
  const disciplines = {
    sudoku: { Gryffindor: 130, Ravenclaw: 140, Hufflepuff: 115, Slytherin: 125 },
    blocks: { Gryffindor: 120, Ravenclaw: 135, Hufflepuff: 110, Slytherin: 155 },
    block_blast: { Gryffindor: 140, Ravenclaw: 155, Hufflepuff: 115, Slytherin: 130 },
    pvz: { Gryffindor: 125, Ravenclaw: 130, Hufflepuff: 150, Slytherin: 140 },
    screw_jam: { Gryffindor: 135, Ravenclaw: 125, Hufflepuff: 145, Slytherin: 130 },
    spot_diff: { Gryffindor: 130, Ravenclaw: 150, Hufflepuff: 140, Slytherin: 135 },
    magic_coloring: { Gryffindor: 135, Ravenclaw: 145, Hufflepuff: 155, Slytherin: 125 },
    hogwarts_conquest: { Gryffindor: 150, Ravenclaw: 130, Hufflepuff: 120, Slytherin: 145 },
    farm: { Gryffindor: 145, Ravenclaw: 130, Hufflepuff: 175, Slytherin: 120 },
  };
  return {
    weekKey: 'Local',
    mode: 'f2',
    unlimited: true,
    disciplines,
    allianceBalance: {
      windowWeeks: 3,
      rosterFloor: 4,
      multiplierCap: 2.5,
      houseActiveAvg: { Gryffindor: 8, Slytherin: 7, Ravenclaw: 5, Hufflepuff: 3 },
    },
    house,
    memberTodayPoints: 0,
    memberDailyCap: 0,
    memberBank: 0,
    memberTier: 1,
    perTier: 300,
  };
}

export function request<T = unknown>(action: string, data: object = {}): Promise<T> {
  if (!identity) return Promise.reject(new Error('Cần mở game từ HPVN.'));
  if (isStandaloneLocal) {
    if (action === 'nav') return Promise.resolve({ dock: 0, inset: 0 } as T);
    if (action === 'farm-share') return Promise.resolve({} as T);
    if (action === 'farm') {
      switch ((data as { op?: string }).op) {
        case 'load':
          return Promise.resolve({ save: null, inbox: [], cup: buildLocalCupStub() } as T);
        case 'save':
          return Promise.resolve({ inbox: [] } as T);
        case 'cup':
          return Promise.resolve(buildLocalCupStub() as T);
        case 'wallet':
          return Promise.resolve({ enabled: false } as T);
        case 'board':
          return Promise.resolve(
            ((data as { period?: string }).period === 'all_time'
              ? { period: 'all_time', entries: [] }
              : { period: 'weekly', weekKey: houseCupSyncHandler?.getActiveHouseCupWeekKey() ?? 'Local', entries: [] }) as T
          );
        default:
          return Promise.reject(new Error('Tính năng trực tuyến này cần mở trên cổng HPVN.'));
      }
    }
    return Promise.reject(new Error('Tính năng trực tuyến này cần mở trên cổng HPVN.'));
  }
  const id = newId();
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => { pending.delete(id); reject(new Error('Kết nối HPVN hết thời gian chờ.')); }, 30000);
    pending.set(id, { resolve, reject, timer });
    window.parent.postMessage({ ...data, channel: 'hpvn-game', nonce: identity.nonce, id, action }, parent);
  });
}

// ---- Farm save: the server keeps one save per member; this page's nonce is its session (one device at a time).
// Nothing is kept on the device (no draft, no points): an unsent change lives only in this page until it is saved.
// `cup: 2` tells the server this page takes house points and «Cúp Đợt» rewards from it (src/hpvn/houseCup.ts).
type Status = 'saved' | 'error' | 'replaced' | 'too-big';
export type SaveErrorClass = 'replaced' | 'too-big' | 'retryable';
export const MAX_SAVE_BYTES = 1_000_000; // ponytail: one Firestore doc (1 MiB, same cap in the trangTraiHangSoc callable); split buildings into their own docs if farms outgrow it
const MAX_AUTO_RETRIES = 4;
const MAX_PENDING_POPS = 16;
const MAX_POPS_PER_SAVE = 8;

let latest: string | null = null;
let sent: string | null = null;
let timer = 0;
let retryTimer = 0;
let retryAttempt = 0;
let stopped = false;
let flight: Promise<void> = Promise.resolve();
export let onSaveStatus: (status: Status) => void = () => {};
export const setSaveStatusListener = (fn: (status: Status) => void) => { onSaveStatus = fn; };

/** Phân loại lỗi lưu game theo mã lỗi có cấu trúc từ máy chủ (ưu tiên `error.code`, dự phòng regex thông báo). */
export function classifySaveError(error: Partial<Error> & { code?: string } | null | undefined): SaveErrorClass {
  const code = String(error?.code ?? '').trim().toUpperCase().replace(/^FUNCTIONS\//, '');
  if (code === 'REPLACED' || code === 'SESSION_REPLACED') {
    return 'replaced';
  }
  if (code === 'TOO_LARGE' || code === 'PAYLOAD_TOO_LARGE' || code === 'INVALID_ARGUMENT_TOO_LARGE') {
    return 'too-big';
  }
  const msg = String(error?.message ?? '');
  if (/nơi khác|thiết bị khác|session.?replaced/i.test(msg)) return 'replaced';
  if (/quá lớn|too.?large|max_save_bytes|1\s*mib/i.test(msg)) return 'too-big';
  return 'retryable';
}

/** Độ trễ tự động thử lưu lại theo cấp số nhân (4s -> 8s -> 16s -> 32s -> tối đa 60s). */
export function computeSaveRetryDelayMs(attempt: number): number {
  const safe = Math.max(0, Math.min(4, Math.floor(Number.isFinite(attempt) ? attempt : 0)));
  return Math.min(60_000, 4_000 * (2 ** safe));
}

/** Tính năng máy chủ khai báo khi tải trại. Máy chủ cũ không khai báo gì, nên client không gọi thao tác lạ. */
const hostFeatures = new Set<HostFeature>();
export const hostSupports = (feature: HostFeature): boolean => hostFeatures.has(feature);

/**
 * Vé ván chơi: máy chủ phát khi ván bắt đầu và tự ghi giờ. Kết quả chỉ được tính điểm khi nộp kèm vé, nên không thể bịa
 * hàng loạt màn thắng trong một giây. Luật phía máy chủ: src/hpvn/serverRules.ts.
 */
const runTickets = new Map<string, string>();
const runTicketsRequested = new Set<string>();

function askForTicket(gameId: string, message: object, onFailure?: () => void): void {
  runTicketsRequested.add(gameId);
  void request<{ ticket?: string }>('farm', message)
    .then((reply) => {
      if (typeof reply?.ticket === 'string') runTickets.set(gameId, reply.ticket);
    })
    .catch(() => onFailure?.()) // mất mạng: ván vẫn chơi bình thường, chỉ không tính vào bảng xếp hạng
    .finally(() => runTicketsRequested.delete(gameId));
}

/** Báo máy chủ một ván vừa bắt đầu. Gọi lại khi chơi lại màn cũng được: vé đang giữ vẫn dùng tiếp. */
export function openRun(gameId: string): void {
  if (!hostSupports('runs') || runTickets.has(gameId) || runTicketsRequested.has(gameId)) return;
  askForTicket(gameId, { op: 'run-start', gameId });
}

/** Nộp một ván thắng ngay khi nó kết thúc; phản hồi mang theo vé của ván kế tiếp. */
function closeRun(gameId: string, stage: number, score: number): void {
  if (!hostSupports('runs')) return;
  const ticket = runTickets.get(gameId);
  if (!ticket) {
    openRun(gameId);
    return;
  }
  runTickets.delete(gameId);
  askForTicket(gameId, { op: 'run-finish', gameId, ticket, stage, score }, () => runTickets.set(gameId, ticket));
}

// Hàng đợi Proof-of-Play trong RAM (tối đa 16 gói nén < 1.2 KB/gói, khử trùng theo nonce, chỉ giữ tạm trong bộ nhớ).
const pendingProofOfPlays: ProofOfPlayEnvelope[] = [];

export function enqueueProofOfPlay(envelope: ProofOfPlayEnvelope | undefined | null): boolean {
  if (
    !envelope ||
    envelope.v !== 1 ||
    typeof envelope.nonce !== 'string' ||
    envelope.nonce.length < 4 ||
    typeof envelope.packedStepsHex !== 'string' ||
    envelope.packedStepsHex.length === 0
  ) {
    return false;
  }
  if (pendingProofOfPlays.some((e) => e.nonce === envelope.nonce)) {
    return false;
  }
  pendingProofOfPlays.push(envelope);
  closeRun(envelope.gameId, envelope.stage, envelope.sessionScore);
  while (pendingProofOfPlays.length > MAX_PENDING_POPS) {
    pendingProofOfPlays.shift();
  }
  return true;
}

export function getPendingProofOfPlayCount(): number {
  return pendingProofOfPlays.length;
}

export function clearPendingProofOfPlaysForTest(): void {
  pendingProofOfPlays.length = 0;
}

// Diagnostic telemetry rate-limiter (tối đa 5 báo cáo / 60 giây, khử trùng theo chữ ký lỗi)
const diagRecentTimestamps: number[] = [];
const diagSeenAt = new Map<string, number>();

export function shouldAcceptClientDiagnostic(signature: string, nowMs = Date.now()): boolean {
  const windowMs = 60_000;
  while (diagRecentTimestamps.length > 0 && nowMs - diagRecentTimestamps[0] > windowMs) {
    diagRecentTimestamps.shift();
  }
  for (const [k, ts] of diagSeenAt) {
    if (nowMs - ts > windowMs) diagSeenAt.delete(k);
  }
  if (diagRecentTimestamps.length >= 5) return false;
  if (diagSeenAt.has(signature)) return false;
  diagRecentTimestamps.push(nowMs);
  diagSeenAt.set(signature, nowMs);
  return true;
}

export function resetClientDiagnosticStateForTest(): void {
  diagRecentTimestamps.length = 0;
  diagSeenAt.clear();
}

export function reportClientDiagnostic(
  kind: 'error' | 'unhandledrejection' | 'webgl_lost',
  message: string,
  detail?: string
): void {
  const cleanMsg = String(message || 'unknown').slice(0, 240);
  const sig = `${kind}:${cleanMsg}`;
  if (!shouldAcceptClientDiagnostic(sig)) return;
  if (!identity || isStandaloneLocal) return;
  void request('farm-diag', {
    kind,
    message: cleanMsg,
    detail: detail ? String(detail).slice(0, 400) : undefined,
    ts: Date.now(),
  }).catch(() => {
    // Host shell may not handle farm-diag yet — swallow cleanly
  });
}

export type BonusArcadeOverallSubmissionInput = Omit<
  BonusArcadeOverallSubmission,
  'houseCupEligible'
> & {
  houseCupEligible?: boolean;
};

export interface BonusArcadeOverallSubmitResult {
  ok: boolean;
  synced: boolean;
  reason?:
    | BonusArcadeRunProofRejectReason
    | 'standalone'
    | 'host-unsupported';
  houseCupEligible: boolean;
}

const MAX_SUBMITTED_BONUS_ARCADE_RUN_IDS = 128;
const submittedBonusArcadeRunIds = new Set<string>();

function rememberSubmittedBonusArcadeRunId(key: string): void {
  submittedBonusArcadeRunIds.add(key);
  if (submittedBonusArcadeRunIds.size > MAX_SUBMITTED_BONUS_ARCADE_RUN_IDS) {
    const oldest = submittedBonusArcadeRunIds.values().next().value;
    if (oldest !== undefined) {
      submittedBonusArcadeRunIds.delete(oldest);
    }
  }
}

export function resetBonusArcadeSubmissionReplayCacheForTest(): void {
  submittedBonusArcadeRunIds.clear();
}

/**
 * Verifies a Bonus Arcade (`block_blast` | `pvz`) leaderboard & House Cup record
 * locally via `verifyBonusArcadeRunProof` (rejecting tampered, out-of-bounds, impossible-duration,
 * or replayed runs before ever hitting the host bridge), then non-blockingly syncs it to the HPVN
 * host via the `bonus-arcade-overall` RPC with `houseCupEligible: true`.
 * Safe against older HPVN hosts that do not handle this action yet.
 */
export async function submitBonusArcadeOverallRecord(
  payload: BonusArcadeOverallSubmissionInput
): Promise<BonusArcadeOverallSubmitResult> {
  if (!payload || typeof payload !== 'object') {
    return { ok: false, synced: false, reason: 'invalid-format', houseCupEligible: false };
  }
  const houseCupEligible = payload.houseCupEligible !== false;

  // Lazy import keeps bridge.ts -> bonusArcadeGames.ts -> minigameLeaderboard.ts -> houseCup.ts -> bridge.ts free of circular init TDZ
  const {
    BONUS_ARCADE_MAX_SINGLE_RUN_SCORE,
    BONUS_ARCADE_MAX_STAGE,
    verifyBonusArcadeRunProof,
  } = await import('../sim/bonusArcadeGames');

  const verification = verifyBonusArcadeRunProof({
    gameId: payload.gameId,
    stage: payload.stage,
    score: payload.score,
    combo: payload.combo,
    runId: payload.runId,
    proofDigest: payload.proofDigest,
    ...(payload.elapsedMs !== undefined ? { elapsedMs: payload.elapsedMs } : {}),
    seenRunIds: submittedBonusArcadeRunIds,
  });

  if (!verification.ok) {
    return {
      ok: false,
      synced: false,
      reason: verification.reason,
      houseCupEligible: false,
    };
  }

  const cleanRunId = payload.runId.trim().slice(0, 120);
  rememberSubmittedBonusArcadeRunId(`${payload.gameId}:${cleanRunId}`);

  if (!identity || isStandaloneLocal) {
    return {
      ok: true,
      synced: false,
      reason: 'standalone',
      houseCupEligible,
    };
  }

  const safeBestScore = Math.max(
    0,
    Math.min(
      BONUS_ARCADE_MAX_SINGLE_RUN_SCORE,
      Math.floor(Number.isFinite(payload.bestScore) ? payload.bestScore : payload.score)
    )
  );
  const safeUnlockedStage = Math.max(
    1,
    Math.min(
      BONUS_ARCADE_MAX_STAGE,
      Math.floor(Number.isFinite(payload.unlockedStage) ? payload.unlockedStage : payload.stage + 1)
    )
  );
  const safeWinsCount = Math.max(
    0,
    Math.min(99999, Math.floor(Number.isFinite(payload.winsCount) ? payload.winsCount : 1))
  );

  const wirePayload = {
    gameId: payload.gameId,
    stage: payload.stage,
    score: payload.score,
    combo: payload.combo,
    bestScore: safeBestScore,
    unlockedStage: safeUnlockedStage,
    winsCount: safeWinsCount,
    runId: cleanRunId,
    proofDigest: payload.proofDigest,
    ...(payload.elapsedMs !== undefined ? { elapsedMs: Math.floor(payload.elapsedMs) } : {}),
    houseCupEligible,
    ts: Date.now(),
  };
  closeRun(payload.gameId, payload.stage, payload.score);

  try {
    await request('bonus-arcade-overall', wirePayload);
    return { ok: true, synced: true, houseCupEligible };
  } catch {
    // Older HPVN hosts may not handle 'bonus-arcade-overall' yet — swallow cleanly without disrupting gameplay
    return { ok: true, synced: false, reason: 'host-unsupported', houseCupEligible };
  }
}

// Helps from other members (src/hpvn/inbox.ts) ride in the load and save replies; held until the farm is running.
let onInbox: ((entries: unknown[]) => void) | null = null;
let heldInbox: unknown[] = [];
/** Hands inbox entries to the farm (held until it runs); src/hpvn/exchange.ts passes its reply here too. */
export const deliverInbox = (entries: unknown) => {
  if (!Array.isArray(entries) || entries.length === 0) return;
  if (onInbox) onInbox(entries); else heldInbox.push(...entries);
};
export function setInboxListener(fn: (entries: unknown[]) => void) {
  onInbox = fn;
  const held = heldInbox; heldInbox = [];
  if (held.length) fn(held);
}

interface FarmLoadReply {
  save?: string | null;
  inbox?: unknown[];
  cup?: unknown;
  serverNow?: number;
  features?: HostFeature[];
  previousSaves?: PreviousSave[];
}

export interface PreviousSave {
  savedAt: number;
  level: number;
}

/** Bản lưu cũ mà máy chủ còn giữ, để mở lại khi bản mới nhất không đọc được. */
export let previousSaves: PreviousSave[] = [];

/** Đưa trại về một bản lưu cũ trên máy chủ; bản đang hỏng do máy chủ cất lại, không bị xoá. */
export async function restorePreviousSave(savedAt: number): Promise<void> {
  await request('farm', { op: 'restore', savedAt });
}

/** The member's farm JSON, or null for a new farm. Claims the farm for this page. */
export async function loadFarm(): Promise<string | null> {
  const result = await request<FarmLoadReply>('farm', { op: 'load' });
  acceptServerNow(result?.serverNow);
  for (const feature of result?.features ?? []) hostFeatures.add(feature);
  previousSaves = hostSupports('restore') && Array.isArray(result?.previousSaves) ? result.previousSaves : [];
  const save: unknown = result?.save;
  // Chỉ `null`/không có mới là trại mới. Kiểu khác là phản hồi hỏng: dừng lại, đừng mở trại trống rồi ghi đè.
  if (save !== undefined && save !== null && typeof save !== 'string') {
    throw new Error(`Phản hồi tải trang trại không hợp lệ (${typeof save})`);
  }
  sent = save ?? null;
  try { localStorage.removeItem(`hpvn-farm-draft:${identity?.uid}`); } catch { /* blocked */ } // the 12/11 draft's leftover; drop this line after 01/2027
  houseCupSyncHandler?.applyHouseCup(result?.cup);
  deliverInbox(result?.inbox);
  return sent;
}

export interface FarmDerbySyncPayload {
  weekKey: string;
  points: number;
  tasksCompleted: number;
}

export interface FarmProgressSyncPayload {
  weekKey: string;
  clearedMilestones: number;
  weeklyMilestonesCleared: number;
  weeklyWeightedScore: number;
  totalSeasonXp: number;
}

const MAX_FARM_DERBY_SYNC_TASKS = 8;
const MAX_FARM_PROGRESS_MILESTONES = 7777;

function readSaveObject(save: string | object): object | null {
  if (typeof save !== 'string') return save;
  try {
    const parsed: unknown = JSON.parse(save);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Trích xuất bản tóm tắt điểm Nông Trại Mốc Vụ Mùa (`farmProgress`) từ chuỗi JSON lưu nông trại
 * để đính kèm vào `op: 'save'` (Môn #7 thống nhất Cúp Nhà & BXH như 6 mini-game).
 */
export function extractFarmProgressSyncPayload(save: string | object): FarmProgressSyncPayload | null {
  const parsed = readSaveObject(save);
  if (!parsed) return null;
  const fs = (parsed as { farmScore?: unknown }).farmScore;
  if (!fs || typeof fs !== 'object') return null;
  const f = fs as Record<string, unknown>;
  const weekKey = typeof f.weeklyWeekKey === 'string' ? f.weeklyWeekKey.trim() : '';
  if (!weekKey || weekKey.length > 32) return null;
  const clearedMilestones = Math.max(
    0,
    Math.min(MAX_FARM_PROGRESS_MILESTONES, Math.floor(Number(f.clearedMilestones) || 0))
  );
  const weeklyMilestonesCleared = Math.max(
    0,
    Math.min(MAX_FARM_PROGRESS_MILESTONES, Math.floor(Number(f.weeklyMilestonesCleared) || 0))
  );
  const weeklyWeightedScore = Math.max(
    0,
    Math.min(MAX_FARM_PROGRESS_MILESTONES * 35, Math.floor(Number(f.weeklyWeightedScore) || 0))
  );
  const totalSeasonXp = Math.max(
    0,
    Math.min(999_999_999, Math.floor(Number(f.totalSeasonXp) || 0))
  );
  if (clearedMilestones <= 0 && weeklyMilestonesCleared <= 0 && totalSeasonXp <= 0) {
    return null;
  }
  return {
    weekKey,
    clearedMilestones,
    weeklyMilestonesCleared,
    weeklyWeightedScore,
    totalSeasonXp,
  };
}

/**
 * Trích xuất bản tóm tắt Derby tuần (`farmDerby`) từ chuỗi JSON lưu nông trại để đính kèm vào `op: 'save'`.
 * Tự kẹp điểm về `0..2500` và số nhiệm vụ về `0..8`; trả `null` an toàn khi save chưa có `weeklyDerby`.
 */
export function extractFarmDerbySyncPayload(save: string | object): FarmDerbySyncPayload | null {
  const parsed = readSaveObject(save);
  if (!parsed) return null;
  const derby = (parsed as { weeklyDerby?: unknown }).weeklyDerby;
  if (!derby || typeof derby !== 'object') return null;
  const d = derby as Record<string, unknown>;
  const weekKey = typeof d.weekKey === 'string' ? d.weekKey.trim() : '';
  if (!weekKey || weekKey.length > 32) return null;
  const hasPoints =
    (typeof d.points === 'number' || (typeof d.points === 'string' && d.points.trim() !== '')) &&
    Number.isFinite(Number(d.points));
  const hasTasks =
    (typeof d.tasksCompleted === 'number' ||
      (typeof d.tasksCompleted === 'string' && d.tasksCompleted.trim() !== '')) &&
    Number.isFinite(Number(d.tasksCompleted));
  if (!hasPoints && !hasTasks) return null;
  const points = hasPoints
    ? Math.max(0, Math.min(BRIDGE_DERBY_MAX_WEEKLY_MEMBER_POINTS, Math.floor(Number(d.points))))
    : 0;
  const tasksCompleted = hasTasks
    ? Math.max(0, Math.min(MAX_FARM_DERBY_SYNC_TASKS, Math.floor(Number(d.tasksCompleted))))
    : 0;
  return { weekKey, points, tasksCompleted };
}

let inFlightPayload: string | null = null;
let pendingFlushCount = 0;

const SLOW_RETRY_POLL_MS = 60_000;

function flush(urgent = false): Promise<void> {
  clearTimeout(timer); timer = 0;
  clearTimeout(retryTimer); retryTimer = 0;
  if (stopped || latest === null || latest === sent || latest === inFlightPayload) return flight;
  const save = latest;
  if (new TextEncoder().encode(save).length > MAX_SAVE_BYTES) { onSaveStatus('too-big'); return flight; }
  inFlightPayload = save;
  const parsedSave = readSaveObject(save); // bản lưu lớn mất vài mili giây để đọc nên chỉ đọc một lần
  const farmDerby = parsedSave && extractFarmDerbySyncPayload(parsedSave);
  const farmProgress = parsedSave && extractFarmProgressSyncPayload(parsedSave);
  // [P1-A3] Capture proofsBatch INSIDE the serialized flight task (not before chaining!) so concurrent flush() never submits duplicate nonces
  let proofsBatch: ProofOfPlayEnvelope[] = [];
  const dispatchSave = (): Promise<{ inbox?: unknown[]; cup?: unknown; serverNow?: number } | null> => {
    if (stopped) return Promise.resolve(null);
    proofsBatch = pendingProofOfPlays.slice(0, MAX_POPS_PER_SAVE);
    const payload = {
      op: 'save',
      save,
      cup: 2,
      ...(proofsBatch.length > 0 ? { proofOfPlays: proofsBatch } : {}),
      ...(farmProgress ? { farmProgress } : {}),
      ...(farmDerby ? { farmDerby } : {}),
    };
    return request<{ inbox?: unknown[]; cup?: unknown; serverNow?: number }>('farm', payload);
  };
  // Increment synchronously on EVERY enqueue so a same-tick flush(true) after flush(false)
  // never races with the queued microtask or duplicates proofOfPlays nonces.
  pendingFlushCount += 1;
  const canDispatchSync = urgent && pendingFlushCount === 1;
  const runPromise = canDispatchSync
    ? dispatchSave()
    : flight.then(() => dispatchSave());
  flight = runPromise
    .then((result) => {
      if (inFlightPayload === save) inFlightPayload = null;
      if (!result || stopped) return;
      sent = save;
      retryAttempt = 0;
      if (proofsBatch.length > 0) {
        const ackNonces = new Set(proofsBatch.map((p) => p.nonce));
        for (let i = pendingProofOfPlays.length - 1; i >= 0; i--) {
          if (ackNonces.has(pendingProofOfPlays[i].nonce)) {
            pendingProofOfPlays.splice(i, 1);
          }
        }
      }
      onSaveStatus('saved');
      acceptServerNow(result.serverNow);
      if (result?.cup && typeof result.cup === 'object') {
        houseCupSyncHandler?.applyHouseCup(result.cup);
      } else {
        houseCupSyncHandler?.invalidateHouseCupCache();
      }
      deliverInbox(result?.inbox);
      // Nếu người chơi tiếp tục thao tác khi bản trước đang gửi, xếp lịch lưu nối tiếp ngay
      if (latest !== null && latest !== sent && !timer) {
        timer = window.setTimeout(() => { void flush(); }, 2_000);
      }
    }, (error: Error & { code?: string }) => {
      if (inFlightPayload === save) inFlightPayload = null;
      const kind = classifySaveError(error);
      if (kind === 'replaced') {
        stopped = true;
        clearTimeout(retryTimer); retryTimer = 0;
        onSaveStatus('replaced');
      } else if (kind === 'too-big') {
        clearTimeout(retryTimer); retryTimer = 0;
        onSaveStatus('too-big');
      } else {
        onSaveStatus('error');
        if (!stopped && latest !== null && latest !== sent) {
          const delayMs =
            retryAttempt < MAX_AUTO_RETRIES
              ? computeSaveRetryDelayMs(retryAttempt)
              : SLOW_RETRY_POLL_MS;
          retryAttempt = Math.min(MAX_AUTO_RETRIES, retryAttempt + 1);
          clearTimeout(retryTimer);
          retryTimer = window.setTimeout(() => {
            retryTimer = 0;
            void flush();
          }, delayMs);
        }
      }
    })
    .finally(() => {
      pendingFlushCount = Math.max(0, pendingFlushCount - 1);
    });
  return flight;
}

if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  const retryUnsaved = () => {
    if (!stopped && latest !== null && latest !== sent) {
      retryAttempt = 0;
      clearTimeout(retryTimer); retryTimer = 0;
      void flush();
    }
  };
  window.addEventListener('online', retryUnsaved);
  window.addEventListener('focus', retryUnsaved);
  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) retryUnsaved();
    });
  }
}

/** Called by every save of the simulation; the server gets at most one write every 5 s, and at once when the page hides. */
// ponytail: 5 s debounce = ≤ 12 writes/min a member; batch only the changed buildings if Firestore cost grows
export function queueFarmSave(json: string) {
  latest = json;
  retryAttempt = 0;
  if (!timer) timer = window.setTimeout(() => { void flush(); }, 5_000);
}
export const flushFarmSave = flush;

let gpuBeforeCaptureHook: (() => void) | null = null;

/**
 * Registers a synchronous pre-capture callback so WebGL2 with `preserveDrawingBuffer: false`
 * can redraw a fresh frame immediately before screenshots / Floo postcards read `#gpuWorldCanvas`.
 */
export function registerGpuBeforeCaptureHook(fn: (() => void) | null): void {
  gpuBeforeCaptureHook = fn;
}

export function prepareGpuCanvasForCapture(): void {
  try {
    gpuBeforeCaptureHook?.();
  } catch {
    // Non-fatal: fallback to existing canvas pixels if capture hook throws
  }
}

/** «Khoe lên Mạng Floo»: a ≤ 1080 px picture of the farm prefills Floo (the member presses send). */
export async function shareFarmPhoto(source: HTMLCanvasElement, text: string): Promise<void> {
  const scale = Math.min(1, 1080 / source.width);
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(source.width * scale);
  canvas.height = Math.round(source.height * scale);
  const ctx = canvas.getContext('2d')!;
  // WebGL2 renderer: the ground is on #gpuWorldCanvas under #gameCanvas (both fill the viewport)
  const gpu = source.id === 'gameCanvas' ? (document.getElementById('gpuWorldCanvas') as HTMLCanvasElement | null) : null;
  if (gpu && gpu.style.display !== 'none' && gpu.width > 0 && gpu.height > 0) {
    prepareGpuCanvasForCapture();
    ctx.drawImage(gpu, 0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  const encode = (type: string) => new Promise<Blob | null>((done) => canvas.toBlob(done, type, 0.85));
  let image = await encode('image/webp');
  if (!image || image.type !== 'image/webp') image = await encode('image/jpeg'); // iOS Safari has no WebP encoder
  await request('farm-share', { text, image });
}

/** The HPVN shell's ☰ goes under the farm's top-left HUD and hides while a dialog is open; `overlay` (a dialog, a
 *  minigame or a HUD menu is up) tucks the shell's Floo chat-head into its edge so it covers nothing. The reply carries
 *  the height of the shell's phone dock (`--hpvn-dock`) and the home-bar inset over this frame (`--hpvn-safe-bottom`,
 *  which `env()` reads as 0 inside a frame); the stylesheet keeps every bottom control above both. */
export function placeShellNav(hud: Element) {
  let sent = '';
  let navFrame = 0;
  const px = (n: unknown) => { const v = Math.round(Number(n) || 0); return v > 0 ? v : 0; };
  const isVisible = (el: Element | null): el is HTMLElement => {
    if (!el || el.classList.contains('hidden') || (el as HTMLElement).hidden) return false;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    const r = el.getBoundingClientRect();
    return r.width > 4 && r.height > 4;
  };
  const send = (force = false) => {
    navFrame = 0;
    const hudRoot = document.getElementById('hudRoot');
    const rolledUp = Boolean(
      hudRoot?.classList.contains('hud-building-focus')
      || hudRoot?.classList.contains('hud-compact-rolled')
      || isVisible(document.getElementById('btnHudRoundOrb')),
    );
    const leftItems = ['#btnOpenRoadmap', '.hg-supplies-pill', '#questTrackerPanel', '#visitorBanner']
      .map((sel) => document.querySelector(sel))
      .filter(isVisible);
    const leftBottom = leftItems.length
      ? Math.max(...leftItems.map((el) => el.getBoundingClientRect().bottom))
      : hud.getBoundingClientRect().bottom;
    const top = rolledUp ? 8 : Math.max(8, Math.round(leftBottom + 8));
    let popoverOpen = false;
    try {
      const tut = document.querySelector('#tutorialCoachCard:popover-open');
      popoverOpen = isVisible(tut);
    } catch { /* unsupported */ }
    const covered = popoverOpen || Array.from(document.querySelectorAll(
      'dialog[open], .hud-floating-popover, #seedBrushTray, #pastureBrushTray, #inspectorPanel, #bottomDockWrap.ts-dock-open, #touchConfirmBar, #floatingModeBanner, #photoModeBar',
    )).some(isVisible);
    const key = `${top}|${covered}`;
    if (key === sent && !force) return;
    sent = key;
    request<{ dock?: number; inset?: number }>('nav', { top, hidden: covered, overlay: covered }).then((result) => {
      const dock = px(result?.dock);
      const root = document.documentElement.style;
      root.setProperty('--hpvn-dock', dock ? `${dock + 6}px` : '0px');
      root.setProperty('--hpvn-safe-bottom', `${Math.min(px(result?.inset), 60)}px`);
    }, () => {});
  };
  const soon = () => { if (!navFrame) navFrame = requestAnimationFrame(() => send()); };
  const isIgnoredNavTarget = (node: Node | null): boolean => {
    const el = node instanceof Element ? node : node?.parentElement ?? null;
    if (!el) return false;
    return Boolean(
      el.closest('#a11y-farm-status, #a11y-announcer, [id$="DialogContent"], .pa-board-wrap, .m3-board-wrap')
    );
  };
  const onMutation = (records: MutationRecord[]) => {
    for (let i = 0; i < records.length; i++) {
      const rec = records[i];
      if (isIgnoredNavTarget(rec.target)) continue;
      if (rec.type === 'attributes') {
        soon();
        return;
      }
      if (rec.type === 'childList') {
        for (let j = 0; j < rec.addedNodes.length; j++) {
          if (rec.addedNodes[j].nodeType === 1 && !isIgnoredNavTarget(rec.addedNodes[j])) {
            soon();
            return;
          }
        }
        for (let j = 0; j < rec.removedNodes.length; j++) {
          if (rec.removedNodes[j].nodeType === 1 && !isIgnoredNavTarget(rec.removedNodes[j])) {
            soon();
            return;
          }
        }
      }
    }
  };
  new ResizeObserver(soon).observe(hud);
  addEventListener('resize', () => send(true)); // the dock comes and goes with the shell's width
  new MutationObserver(onMutation).observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['open', 'class', 'hidden'],
  });
  document.addEventListener('toggle', soon, true);
  send(true);
}
