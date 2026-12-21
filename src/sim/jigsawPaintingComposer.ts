import {
  JIGSAW_PAINTINGS,
  JigsawArtStyle,
  JigsawPaintingDef,
  MAX_MINIGAME_STAGE,
  getMilestoneBossMeta,
  isArcadeSubModeLocked,
} from './puzzleShared';

export type { JigsawArtStyle };

/**
 * 8 trường phái Tranh Sơn Dầu Cổ Điển Châu Âu dùng làm bộ sưu tập chuẩn cho 7.777 màn Tranh Ghép.
 */
export const JIGSAW_ART_STYLE_KEYS: readonly JigsawArtStyle[] = [
  'oil_twilight_castle',
  'oil_candlelight_hall',
  'oil_pastoral_valley',
  'oil_nocturne_moon',
  'oil_winter_impasto',
  'oil_epic_romantic',
  'oil_flemish_stilllife',
  'oil_oldtown_gaslight',
];

const JIGSAW_ART_STYLE_SET = new Set<string>(JIGSAW_ART_STYLE_KEYS);

export type JigsawStageEdition =
  | 'original'
  | 'collector_gold'
  | 'golden_hour'
  | 'candlelight'
  | 'moonlight'
  | 'detail_left'
  | 'detail_right'
  | 'archival_warm';

export interface JigsawOilSchoolMeta {
  id: JigsawArtStyle;
  code: string;
  nameVi: string;
  shortNameVi: string;
  badgeVi: string;
  emoji: string;
  accentColor: string;
  previewImageUrl: string;
  paintingCount: number;
}

/**
 * Thông tin hiển thị 8 Trường Phái Sơn Dầu Cổ Điển.
 * Toàn bộ biểu tượng đều dùng SPRITE-backed HPVN (`🌟 🏮 🍁 🌙 🏡 🐉 📜 🗺`, Boss `🏆`).
 */
export const JIGSAW_OIL_SCHOOLS: readonly JigsawOilSchoolMeta[] = [
  {
    id: 'oil_twilight_castle',
    code: 'O1',
    nameVi: 'Sơn Dầu Hoàng Hôn Cổ Điển',
    shortNameVi: 'Hoàng Hôn Cổ Điển',
    badgeVi: '🌟 Sơn Dầu Hoàng Hôn',
    emoji: '🌟',
    accentColor: '#d97706',
    previewImageUrl: JIGSAW_PAINTINGS[0].imageUrl,
    paintingCount: 5,
  },
  {
    id: 'oil_candlelight_hall',
    code: 'O2',
    nameVi: 'Sơn Dầu Ánh Nến Nội Thất',
    shortNameVi: 'Ánh Nến Nội Thất',
    badgeVi: '🏮 Sơn Dầu Ánh Nến',
    emoji: '🏮',
    accentColor: '#ca8a04',
    previewImageUrl: JIGSAW_PAINTINGS[1].imageUrl,
    paintingCount: 5,
  },
  {
    id: 'oil_pastoral_valley',
    code: 'O3',
    nameVi: 'Sơn Dầu Đồng Quê Anh Quốc',
    shortNameVi: 'Đồng Quê Anh Quốc',
    badgeVi: '🍁 Sơn Dầu Đồng Quê',
    emoji: '🍁',
    accentColor: '#ea580c',
    previewImageUrl: JIGSAW_PAINTINGS[2].imageUrl,
    paintingCount: 5,
  },
  {
    id: 'oil_nocturne_moon',
    code: 'O4',
    nameVi: 'Sơn Dầu Dạ Khúc Ánh Trăng',
    shortNameVi: 'Dạ Khúc Ánh Trăng',
    badgeVi: '🌙 Sơn Dầu Ánh Trăng',
    emoji: '🌙',
    accentColor: '#0284c7',
    previewImageUrl: JIGSAW_PAINTINGS[3].imageUrl,
    paintingCount: 5,
  },
  {
    id: 'oil_winter_impasto',
    code: 'O5',
    nameVi: 'Sơn Dầu Mùa Đông Tuyết Phủ',
    shortNameVi: 'Mùa Đông Tuyết Phủ',
    badgeVi: '🏡 Sơn Dầu Tuyết Đông',
    emoji: '🏡',
    accentColor: '#0ea5e9',
    previewImageUrl: JIGSAW_PAINTINGS[4].imageUrl,
    paintingCount: 5,
  },
  {
    id: 'oil_epic_romantic',
    code: 'O6',
    nameVi: 'Sơn Dầu Lãng Mạn Sử Thi',
    shortNameVi: 'Lãng Mạn Sử Thi',
    badgeVi: '🐉 Sơn Dầu Sử Thi',
    emoji: '🐉',
    accentColor: '#dc2626',
    previewImageUrl: JIGSAW_PAINTINGS[5].imageUrl,
    paintingCount: 5,
  },
  {
    id: 'oil_flemish_stilllife',
    code: 'O7',
    nameVi: 'Sơn Dầu Tĩnh Vật Cổ Điển',
    shortNameVi: 'Tĩnh Vật Cổ Điển',
    badgeVi: '📜 Sơn Dầu Tĩnh Vật',
    emoji: '📜',
    accentColor: '#059669',
    previewImageUrl: JIGSAW_PAINTINGS[6].imageUrl,
    paintingCount: 5,
  },
  {
    id: 'oil_oldtown_gaslight',
    code: 'O8',
    nameVi: 'Sơn Dầu Phố Cổ Đèn Dầu',
    shortNameVi: 'Phố Cổ Đèn Dầu',
    badgeVi: '🗺 Sơn Dầu Phố Cổ',
    emoji: '🗺',
    accentColor: '#7c3aed',
    previewImageUrl: JIGSAW_PAINTINGS[7].imageUrl,
    paintingCount: 5,
  },
];

const SCHOOL_BY_ID: Readonly<Record<JigsawArtStyle, JigsawOilSchoolMeta>> = JIGSAW_OIL_SCHOOLS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<JigsawArtStyle, JigsawOilSchoolMeta>
);

const PAINTING_BY_ID = new Map<string, JigsawPaintingDef>(
  JIGSAW_PAINTINGS.map((p) => [p.id, p])
);

/**
 * Chuẩn hoá bộ lọc trường phái sơn dầu cổ điển:
 * - Tập rỗng, không hợp lệ hoặc chứa đủ cả 8 trường phái -> chuẩn hoá về `undefined` (Trộn Cả 8 Mặc Định).
 * - Tập con thực sự (1..7 trường phái hợp lệ) -> mảng đã lọc trùng theo thứ tự chuẩn O1..O8.
 */
export function sanitizeJigsawPreferredStyles(raw: unknown): JigsawArtStyle[] | undefined {
  if (!Array.isArray(raw) || raw.length === 0) return undefined;
  const picked = new Set<JigsawArtStyle>();
  for (const item of raw) {
    if (typeof item === 'string' && JIGSAW_ART_STYLE_SET.has(item)) {
      picked.add(item as JigsawArtStyle);
    }
  }
  if (picked.size === 0 || picked.size >= JIGSAW_ART_STYLE_KEYS.length) {
    return undefined;
  }
  return JIGSAW_ART_STYLE_KEYS.filter((k) => picked.has(k));
}

export interface JigsawArtworkOptions {
  preferredStyles?: readonly JigsawArtStyle[];
  lockedArtworkId?: string;
}

export interface JigsawStageArtworkSpec {
  stage: number;
  paintingId: string;
  artStyle: JigsawArtStyle;
  editionVariant: JigsawStageEdition;
  styleBadgeVi: string;
  titleVi: string;
  subtitleVi: string;
  accentColor: string;
  basePainting: JigsawPaintingDef;
  /** Luôn rỗng — tuyệt đối không chèn sprite vẽ tay hay icon nông trại lên tranh sơn dầu cổ điển. */
  spriteKeys: string[];
  houseThemeIdx: number; // 0: Gryffindor, 1: Slytherin, 2: Ravenclaw, 3: Hufflepuff
  cropZoom: number;
  cropPanU: number;
  cropPanV: number;
  signatureKey: string;
}

export interface JigsawArtAssetProvider {
  getPaintingImage(url: string): HTMLImageElement | null;
  getSpriteImage(spriteKey: string): HTMLImageElement | null;
  isPaintingFailed?(url: string): boolean;
}

const HOUSE_PALETTES: ReadonlyArray<{
  houseVi: string;
  trimPrimary: string;
  trimHighlight: string;
}> = [
  {
    houseVi: 'Gryffindor',
    trimPrimary: '#b91c1c',
    trimHighlight: '#facc15',
  },
  {
    houseVi: 'Slytherin',
    trimPrimary: '#047857',
    trimHighlight: '#cbd5e1',
  },
  {
    houseVi: 'Ravenclaw',
    trimPrimary: '#1d4ed8',
    trimHighlight: '#d97706',
  },
  {
    houseVi: 'Hufflepuff',
    trimPrimary: '#ca8a04',
    trimHighlight: '#fef08a',
  },
];

// Thứ tự mốc Đại Trùm 25..7777 để gán kiệt tác sưu tập ổn định giữa các phiên chơi
const ORDERED_MILESTONE_BOSS_STAGES: readonly number[] = [
  25, 50, 100, 150, 200, 300, 400, 500, 600, 700, 777,
  1000, 1111, 1500, 2000, 2222, 2500, 3000, 3333, 4000, 4444, 5000, 5555, 6000, 6666, 7000, 7500, 7777,
];

interface OilEditionMeta {
  variant: JigsawStageEdition;
  shortVi: string;
  subtitleHintVi: string;
}

const POST_CATALOG_EDITIONS: readonly OilEditionMeta[] = [
  {
    variant: 'golden_hour',
    shortVi: 'Ánh Vàng Bảo Tàng',
    subtitleHintVi: 'Lớp vec-ni hoàng hôn nhẹ giữ trọn nét cọ sơn dầu cổ điển.',
  },
  {
    variant: 'detail_left',
    shortVi: 'Cận Cảnh Nét Cọ (Trái)',
    subtitleHintVi: 'Góc cận cảnh nhẹ làm nổi bật bố cục kiến trúc bên trái tranh sơn dầu.',
  },
  {
    variant: 'candlelight',
    shortVi: 'Phủ Ánh Nến Ấm',
    subtitleHintVi: 'Sắc ánh nến hổ phách dịu nhẹ nhấn trung tâm bức họa sơn dầu.',
  },
  {
    variant: 'moonlight',
    shortVi: 'Sắc Trăng Bạc Dịu',
    subtitleHintVi: 'Lớp men xanh ánh trăng tinh tế mang hơi thở dạ khúc cao nguyên.',
  },
  {
    variant: 'detail_right',
    shortVi: 'Cận Cảnh Nét Cọ (Phải)',
    subtitleHintVi: 'Góc cận cảnh nhẹ tôn chi tiết chiều sâu bên phải bức tranh sơn dầu.',
  },
  {
    variant: 'archival_warm',
    shortVi: 'Vec-ni Cổ Điển',
    subtitleHintVi: 'Lớp vec-ni lưu trữ bảo tàng ấm áp giữ nguyên độ sắc nét từng mảng màu.',
  },
  {
    variant: 'collector_gold',
    shortVi: 'Bản Sưu Tập Viền Vàng',
    subtitleHintVi: 'Phiên bản trưng bày lồng khung sưu tập viền vàng đồng sang trọng.',
  },
];

// Tham số bước nhảy nguyên tố cùng nhau cho từng kích thước tập con 5k (k = 1..7)
// Đảm bảo 0 trùng ảnh liền kề ở mọi k=1..7 VÀ 0 trùng trường phái liền kề ở k=2..7.
const SUBSET_STRIDE_PARAMS: Readonly<Record<number, { stride: number; shift: number }>> = {
  1: { stride: 2, shift: 1 }, // L = 5
  2: { stride: 3, shift: 2 }, // L = 10
  3: { stride: 4, shift: 1 }, // L = 15
  4: { stride: 7, shift: 2 }, // L = 20
  5: { stride: 7, shift: 1 }, // L = 25
  6: { stride: 7, shift: 2 }, // L = 30
  7: { stride: 3, shift: 1 }, // L = 35
};

const defaultSpecCache = new Map<number, JigsawStageArtworkSpec>();

function computeDefaultNonBossIdx(s: number): number {
  const n = JIGSAW_PAINTINGS.length;
  if (s <= n) return s - 1;
  const cycle = Math.floor((s - 1) / n);
  return ((s - 1) * 7 + cycle * 3) % n;
}

function computeDefaultPaintingIdx(stage: number, isBoss: boolean): number {
  const n = JIGSAW_PAINTINGS.length;
  if (stage <= n) {
    return stage - 1;
  }
  if (!isBoss) {
    return computeDefaultNonBossIdx(stage);
  }
  // Màn Đại Trùm >= 50: tránh trùng cả tranh lẫn trường phái (cand % 8) với màn kề trước & kề sau
  const prevIdx = computeDefaultNonBossIdx(stage - 1);
  const nextIdx = stage < MAX_MINIGAME_STAGE ? computeDefaultNonBossIdx(stage + 1) : -1;
  const knownOrd = ORDERED_MILESTONE_BOSS_STAGES.indexOf(stage);
  const bossOrd = knownOrd >= 0 ? knownOrd : stage;
  let cand = (bossOrd * 3 + 5) % n;
  for (let guard = 0; guard < n; guard++) {
    const conflictsPrev = cand === prevIdx || cand % 8 === prevIdx % 8;
    const conflictsNext = nextIdx >= 0 && (cand === nextIdx || cand % 8 === nextIdx % 8);
    if (!conflictsPrev && !conflictsNext) break;
    cand = (cand + 1) % n;
  }
  return cand;
}

function computeSubsetNonBossIdx(s: number, poolLen: number, schoolCount: number): number {
  if (s <= poolLen) return s - 1;
  const params = SUBSET_STRIDE_PARAMS[schoolCount] ?? { stride: 2, shift: 1 };
  const cycle = Math.floor((s - 1) / poolLen);
  return ((s - 1) * params.stride + cycle * params.shift) % poolLen;
}

function pickSubsetPainting(
  stage: number,
  isBoss: boolean,
  preferredStyles: readonly JigsawArtStyle[]
): { base: JigsawPaintingDef; poolLen: number } {
  const prefSet = new Set<JigsawArtStyle>(preferredStyles);
  const pool = JIGSAW_PAINTINGS.filter((p) => prefSet.has(p.artStyle));
  const poolLen = pool.length;
  const schoolCount = preferredStyles.length;

  if (stage <= poolLen) {
    return { base: pool[stage - 1], poolLen };
  }
  if (!isBoss) {
    const idx = computeSubsetNonBossIdx(stage, poolLen, schoolCount);
    return { base: pool[idx], poolLen };
  }

  const prevIdx = computeSubsetNonBossIdx(stage - 1, poolLen, schoolCount);
  const nextIdx = stage < MAX_MINIGAME_STAGE ? computeSubsetNonBossIdx(stage + 1, poolLen, schoolCount) : -1;
  const knownOrd = ORDERED_MILESTONE_BOSS_STAGES.indexOf(stage);
  const bossOrd = knownOrd >= 0 ? knownOrd : stage;
  const baseCand = (bossOrd * 3 + 2) % poolLen;

  // Ưu tiên tránh cả trùng ảnh lẫn trùng trường phái kề bên (khi chọn >= 2 trường phái)
  if (schoolCount >= 2) {
    let cand = baseCand;
    for (let guard = 0; guard < poolLen; guard++) {
      const pStyle = pool[cand].artStyle;
      const conflictsPrev = cand === prevIdx || pStyle === pool[prevIdx].artStyle;
      const conflictsNext =
        nextIdx >= 0 && (cand === nextIdx || pStyle === pool[nextIdx].artStyle);
      if (!conflictsPrev && !conflictsNext) {
        return { base: pool[cand], poolLen };
      }
      cand = (cand + 1) % poolLen;
    }
  }

  // Luôn đảm bảo 0 trùng ảnh liền kề ngay cả khi chỉ chọn 1 trường phái (5 tranh)
  let cand = baseCand;
  for (let guard = 0; guard < poolLen; guard++) {
    if (cand !== prevIdx && cand !== nextIdx) {
      return { base: pool[cand], poolLen };
    }
    cand = (cand + 1) % poolLen;
  }
  return { base: pool[baseCand], poolLen };
}

/**
 * Tạo đặc tả kiệt tác Tranh Sơn Dầu Cổ Điển cho từng màn `1..7777`.
 * - Mặc định (Trộn Cả 8 Trường Phái):
 *   - Màn 1..40: lần lượt trình chiếu trọn bộ 40 tranh sơn dầu cổ điển xếp xen kẽ O1..O8 × 5 vòng.
 *   - Màn 41..7777: xoay vòng bước nhảy nguyên tố cùng nhau kèm bảo vệ Đại Trùm -> 0 trùng ảnh VÀ 0 trùng trường phái liền kề.
 * - Khi chọn lọc 1..7 trường phái (`preferredStyles`): lọc pool `5k >= 5` tranh với bước nhảy nguyên tố cùng nhau -> 0 trùng ảnh liền kề.
 * - Khi có `lockedArtworkId` hợp lệ: ghim đúng bức tranh đang ghép dở để tải lại không đổi tranh.
 */
export function getJigsawStageArtworkSpec(
  rawStage: number,
  opts?: JigsawArtworkOptions
): JigsawStageArtworkSpec {
  const stage = Math.max(1, Math.min(MAX_MINIGAME_STAGE, Math.floor(Number(rawStage) || 1)));
  const normalizedPreferred = sanitizeJigsawPreferredStyles(opts?.preferredStyles);
  const lockedPainting =
    typeof opts?.lockedArtworkId === 'string' && opts.lockedArtworkId.length > 0
      ? (PAINTING_BY_ID.get(opts.lockedArtworkId) ?? null)
      : null;

  const useDefaultCache = !normalizedPreferred && !lockedPainting;
  if (useDefaultCache) {
    const cached = defaultSpecCache.get(stage);
    if (cached) return cached;
  }

  const paintingId = `hp_painting_s${String(stage).padStart(3, '0')}`;
  const houseThemeIdx = (stage + Math.floor(stage / 7)) % HOUSE_PALETTES.length;
  const house = HOUSE_PALETTES[houseThemeIdx];
  const isBoss = getMilestoneBossMeta(stage) !== null;

  let base: JigsawPaintingDef;
  let activePoolLen = JIGSAW_PAINTINGS.length;

  if (lockedPainting) {
    base = lockedPainting;
  } else if (normalizedPreferred) {
    const picked = pickSubsetPainting(stage, isBoss, normalizedPreferred);
    base = picked.base;
    activePoolLen = picked.poolLen;
  } else {
    const idx = computeDefaultPaintingIdx(stage, isBoss);
    base = JIGSAW_PAINTINGS[idx];
  }

  const schoolMeta = SCHOOL_BY_ID[base.artStyle];
  let editionVariant: JigsawStageEdition;
  let styleBadgeVi: string;
  let titleVi: string;
  let subtitleVi: string;
  let cropZoom = 1;
  let cropPanU = 0.5;
  let cropPanV = 0.5;

  if (isBoss) {
    editionVariant = 'collector_gold';
    styleBadgeVi = '🏆 Bản Sưu Tập Trùm Mốc';
    titleVi = `Bản Sưu Tập Mốc ${stage}: ${base.title} (${house.houseVi})`;
    subtitleVi = `${base.subtitle} Phiên bản sơn dầu khung sưu tập Nhà ${house.houseVi}.`;
  } else if (stage <= JIGSAW_PAINTINGS.length) {
    editionVariant = 'original';
    styleBadgeVi = schoolMeta.badgeVi;
    titleVi = stage <= activePoolLen ? base.title : `${base.title} (#${stage})`;
    subtitleVi = base.subtitle;
  } else {
    const edition =
      POST_CATALOG_EDITIONS[(stage - JIGSAW_PAINTINGS.length - 1) % POST_CATALOG_EDITIONS.length];
    editionVariant = edition.variant;
    styleBadgeVi = `${schoolMeta.badgeVi} · ${edition.shortVi}`;
    titleVi = `${base.title} — ${edition.shortVi} (#${stage})`;
    subtitleVi = `${base.subtitle} ${edition.subtitleHintVi}`;

    if (editionVariant === 'detail_left') {
      cropZoom = 1.18;
      cropPanU = 0.14 + ((stage * 11) % 15) / 100;
      cropPanV = 0.36 + ((stage * 17) % 28) / 100;
    } else if (editionVariant === 'detail_right') {
      cropZoom = 1.18;
      cropPanU = 0.72 + ((stage * 13) % 15) / 100;
      cropPanV = 0.36 + ((stage * 19) % 28) / 100;
    } else if (editionVariant !== 'collector_gold') {
      cropZoom = 1.03;
      cropPanU = 0.35 + ((stage * 17) % 31) / 100;
      cropPanV = 0.35 + ((stage * 23) % 31) / 100;
    }
  }

  const spec: JigsawStageArtworkSpec = {
    stage,
    paintingId,
    artStyle: base.artStyle,
    editionVariant,
    styleBadgeVi,
    titleVi,
    subtitleVi,
    accentColor: base.accentColor,
    basePainting: base,
    spriteKeys: [],
    houseThemeIdx,
    cropZoom,
    cropPanU,
    cropPanV,
    signatureKey: `${base.artStyle}_${editionVariant}_s${stage}_${base.id}_z${Math.round(cropZoom * 100)}_u${Math.round(cropPanU * 100)}_h${houseThemeIdx}`,
  };

  if (useDefaultCache) {
    defaultSpecCache.set(stage, spec);
  }
  return spec;
}

// ============================================================================
// TRÌNH DỰNG TRANH SƠN DẦU CỔ ĐIỂN (100% TRANH SƠN DẦU, KHÔNG TỰ VẼ SPRITE)
// ============================================================================

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  panU = 0.5,
  panV = 0.5,
  zoom = 1
): void {
  const iw = Math.max(1, img.naturalWidth || img.width);
  const ih = Math.max(1, img.naturalHeight || img.height);
  const scale = Math.max(w / iw, h / ih) * Math.max(1, zoom);
  const sw = w / scale;
  const sh = h / scale;
  const sx = Math.max(0, Math.min(iw - sw, (iw - sw) * panU));
  const sy = Math.max(0, Math.min(ih - sh, (ih - sh) * panV));
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function drawVignette(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  innerStop: number,
  edgeColor: string
): void {
  const cx = w * 0.5;
  const cy = h * 0.5;
  const maxR = Math.hypot(cx, cy);
  const vig = ctx.createRadialGradient(cx, cy, maxR * innerStop, cx, cy, maxR);
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, edgeColor);
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);
}

function drawLoadingPlate(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  accentColor: string
): void {
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#2a1b14');
  bg.addColorStop(0.5, '#1d120e');
  bg.addColorStop(1, '#120b08');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, Math.max(w, h) * 0.55);
  glow.addColorStop(0, `${accentColor}30`);
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Subtle gilded museum corner brackets while the oil painting WebP decodes
  const m = Math.max(10, Math.min(w, h) * 0.032);
  const arm = Math.max(18, Math.min(w, h) * 0.08);
  ctx.strokeStyle = 'rgba(217, 155, 38, 0.58)';
  ctx.lineWidth = Math.max(2, Math.min(w, h) * 0.005);
  ctx.beginPath();
  ctx.moveTo(m, m + arm);
  ctx.lineTo(m, m);
  ctx.lineTo(m + arm, m);
  ctx.moveTo(w - m - arm, m);
  ctx.lineTo(w - m, m);
  ctx.lineTo(w - m, m + arm);
  ctx.moveTo(m, h - m - arm);
  ctx.lineTo(m, h - m);
  ctx.lineTo(m + arm, h - m);
  ctx.moveTo(w - m - arm, h - m);
  ctx.lineTo(w - m, h - m);
  ctx.lineTo(w - m, h - m - arm);
  ctx.stroke();
}

function drawCollectorGoldFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  houseThemeIdx: number
): void {
  const house = HOUSE_PALETTES[houseThemeIdx] ?? HOUSE_PALETTES[0];
  const outer = Math.max(4, Math.min(w, h) * 0.014);
  const inset = outer * 1.75;

  // Crisp dark archival rim + double gilded museum collector border
  ctx.strokeStyle = 'rgba(20, 12, 8, 0.72)';
  ctx.lineWidth = outer * 1.4;
  ctx.strokeRect(outer * 0.7, outer * 0.7, w - outer * 1.4, h - outer * 1.4);

  ctx.strokeStyle = house.trimPrimary;
  ctx.lineWidth = Math.max(2.5, outer * 0.45);
  ctx.strokeRect(outer, outer, w - outer * 2, h - outer * 2);

  ctx.strokeStyle = house.trimHighlight;
  ctx.lineWidth = Math.max(1.5, outer * 0.24);
  ctx.strokeRect(inset, inset, w - inset * 2, h - inset * 2);
}

/**
 * Dựng bức tranh sơn dầu cổ điển của màn `stageOrSpec` lên `ctx` ở kích thước `(w, h)`.
 * Giữ tương thích hoàn toàn 5 tham số cho cả số màn (`number`) lẫn `JigsawStageArtworkSpec` đã chọn lọc.
 * Trả về `waitingOnExternalImage = true` khi tệp WebP tranh đang tải lần đầu để UI tự re-bake ngay khi sẵn sàng.
 */
export function renderJigsawStagePainting(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  stageOrSpec: number | JigsawStageArtworkSpec,
  assets?: JigsawArtAssetProvider
): { spec: JigsawStageArtworkSpec; waitingOnExternalImage: boolean } {
  const spec =
    typeof stageOrSpec === 'number' ? getJigsawStageArtworkSpec(stageOrSpec) : stageOrSpec;
  let waitingOnExternalImage = false;

  ctx.save();
  ctx.clearRect(0, 0, w, h);

  const img = assets?.getPaintingImage(spec.basePainting.imageUrl) ?? null;
  if (img && img.complete && (img.naturalWidth || img.width) > 0) {
    drawCoverImage(ctx, img, 0, 0, w, h, spec.cropPanU, spec.cropPanV, spec.cropZoom);

    // Lớp men vec-ni sơn dầu siêu dịu (alpha <= 0.12) cho bản sau màn 40 — giữ trọn độ nét từng nét cọ
    switch (spec.editionVariant) {
      case 'golden_hour': {
        const glaze = ctx.createLinearGradient(0, 0, 0, h);
        glaze.addColorStop(0, 'rgba(245, 158, 11, 0.10)');
        glaze.addColorStop(0.55, 'rgba(251, 146, 60, 0.04)');
        glaze.addColorStop(1, 'rgba(120, 53, 15, 0.11)');
        ctx.fillStyle = glaze;
        ctx.fillRect(0, 0, w, h);
        drawVignette(ctx, w, h, 0.56, 'rgba(38, 18, 6, 0.12)');
        break;
      }
      case 'candlelight': {
        const glow = ctx.createRadialGradient(w * 0.5, h * 0.48, 8, w * 0.5, h * 0.5, Math.max(w, h) * 0.68);
        glow.addColorStop(0, 'rgba(254, 240, 138, 0.08)');
        glow.addColorStop(0.6, 'rgba(217, 119, 6, 0.04)');
        glow.addColorStop(1, 'rgba(28, 14, 6, 0.12)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);
        break;
      }
      case 'moonlight': {
        const wash = ctx.createLinearGradient(0, 0, 0, h);
        wash.addColorStop(0, 'rgba(30, 58, 138, 0.11)');
        wash.addColorStop(1, 'rgba(15, 23, 42, 0.09)');
        ctx.fillStyle = wash;
        ctx.fillRect(0, 0, w, h);
        drawVignette(ctx, w, h, 0.54, 'rgba(9, 13, 36, 0.12)');
        break;
      }
      case 'archival_warm': {
        ctx.fillStyle = 'rgba(161, 98, 7, 0.09)';
        ctx.fillRect(0, 0, w, h);
        drawVignette(ctx, w, h, 0.54, 'rgba(28, 20, 12, 0.12)');
        break;
      }
      case 'detail_left':
      case 'detail_right': {
        drawVignette(ctx, w, h, 0.58, 'rgba(18, 12, 8, 0.11)');
        break;
      }
      case 'collector_gold': {
        drawVignette(ctx, w, h, 0.56, 'rgba(18, 11, 6, 0.12)');
        drawCollectorGoldFrame(ctx, w, h, spec.houseThemeIdx);
        break;
      }
      case 'original':
      default:
        break;
    }

    // Viền chỉ vàng mảnh nhẹ giúp người chơi nhận diện mảnh viền dễ dàng mà không che chi tiết tranh
    if (spec.editionVariant !== 'collector_gold') {
      const bw = Math.max(1.5, Math.min(w, h) * 0.004);
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.36)';
      ctx.lineWidth = bw;
      ctx.strokeRect(bw * 0.5, bw * 0.5, w - bw, h - bw);
    }
  } else {
    waitingOnExternalImage =
      Boolean(spec.basePainting.imageUrl) &&
      !(assets?.isPaintingFailed?.(spec.basePainting.imageUrl) ?? false);
    drawLoadingPlate(ctx, w, h, spec.accentColor);
  }

  ctx.restore();
  return { spec, waitingOnExternalImage };
}

export { isArcadeSubModeLocked };
