/**
 * Khung 150 màn dùng chung cho cả tám minigame: độ khó, chặng, sao và bàn mới mỗi ngày.
 *
 * public/minigames/hs-kit.js giữ cùng công thức cho sáu trò nhúng (trang nhúng không nạp được tệp TypeScript);
 * src/sim/__tests__/minigameKit.test.ts so hai bên với nhau trên cả 150 màn.
 */

export const STAGE_COUNT = 150;

/** Thang độ khó 1..777 mà công thức sinh màn của các trò đang dùng. */
export const TOP_DIFFICULTY_LEVEL = 777;

/** Mốc Vụ Mùa của nông trại là thang riêng, không phải màn chơi, nên không theo trần 150. */
export const FARM_MILESTONE_CAP = 7_777;

/** Trong mỗi chặng 10 màn: vào nhẹ, màn 5 căng, nghỉ một nhịp rồi lên màn trùm. */
const WAVE = [0.82, 0.86, 0.9, 0.94, 1, 0.88, 0.92, 0.96, 1, 1.08] as const;

export function clampStage(raw: unknown): number {
  const n = Math.floor(Number(raw));
  return Number.isFinite(n) ? Math.max(1, Math.min(STAGE_COUNT, n)) : 1;
}

export function difficultyLevel(rawStage: number): number {
  const s = clampStage(rawStage);
  if (s <= 10) return s;
  if (s === STAGE_COUNT) return TOP_DIFFICULTY_LEVEL;
  const x = s - 10;
  const base = 10 + 1.6 * x + 0.0277 * x * x;
  return Math.max(10, Math.min(TOP_DIFFICULTY_LEVEL, Math.round(base * WAVE[(s - 1) % 10])));
}

/** Các màn có rương mốc; cũng là màn trùm có tên. */
export const MILESTONE_STAGES: ReadonlyArray<number> = [10, 25, 50, 75, 100, 125, 150];
const MILESTONE_STAGE_SET = new Set(MILESTONE_STAGES);

export function isMilestoneStage(stage: number): boolean {
  return MILESTONE_STAGE_SET.has(Math.floor(stage));
}

export type StageTier = 'normal' | 'boss' | 'finale';

export function stageTier(rawStage: number): StageTier {
  const s = clampStage(rawStage);
  if (s === STAGE_COUNT) return 'finale';
  return s % 10 === 0 || isMilestoneStage(s) ? 'boss' : 'normal';
}

/** Sao khi qua màn lần đầu: ít hơn hẳn Sao từ đơn cú và vụ mùa (`farmPace.ts`), vì trại mới là nguồn Sao chính. */
export function stageStars(rawStage: number): number {
  const s = clampStage(rawStage);
  if (s === STAGE_COUNT) return 10;
  return stageTier(s) === 'normal' ? 1 : 2;
}

export const STAGES_PER_CHAPTER = 15;

export interface StageChapter {
  index: number;
  nameVi: string;
  first: number;
  last: number;
}

export const STAGE_CHAPTERS: ReadonlyArray<StageChapter> = [
  'Sân nhà Hang Sóc',
  'Ao Ếch & Đầm Lau Sậy',
  'Đồng Cỏ Lùng Nhùng',
  'Làng Hogsmeade',
  'Nhà Kính Bà Sprout',
  'Đồi Cối Xay Gió',
  'Bìa Rừng Bác Hagrid',
  'Vịnh Biển Cornish',
  'Hầm Gringotts',
  'Lâu Đài Hogwarts',
].map((nameVi, index) => ({
  index,
  nameVi,
  first: index * STAGES_PER_CHAPTER + 1,
  last: (index + 1) * STAGES_PER_CHAPTER,
}));

export function hashText(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  return h >>> 0;
}

/**
 * Số hiệu bàn của một màn. Màn chưa qua luôn là bàn 0, giống nhau cho mọi người; màn đã qua đổi bàn mỗi ngày để
 * chơi lại vẫn mới. Hai người chơi lại cùng một màn trong cùng ngày gặp cùng một bàn.
 */
export function boardVariant(gameId: string, stage: number, cleared: boolean, dayKey: string): number {
  return cleared && dayKey ? 1 + (hashText(`${dayKey}:${gameId}:${clampStage(stage)}`) % 9973) : 0;
}
