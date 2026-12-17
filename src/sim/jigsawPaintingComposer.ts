import {
  JIGSAW_PAINTINGS,
  JigsawPaintingDef,
  MAX_MINIGAME_STAGE,
  getMilestoneBossMeta,
  isArcadeSubModeLocked,
} from './puzzleShared';

/**
 * 8 phiên bản điện ảnh thuần nhiếp ảnh (100% dùng ảnh phim trường & ngoại cảnh quay thật Harry Potter).
 * Tuyệt đối không dùng hình tự vẽ Canvas 2D hay ghép sprite nông trại.
 */
export type JigsawArtStyle =
  | 'film_still_original'
  | 'cinema_golden_hour'
  | 'cinema_candlelight'
  | 'cinema_moonlight'
  | 'cinema_vintage_film'
  | 'cinema_detail_left'
  | 'cinema_detail_right'
  | 'cinema_collector_gold';

export interface JigsawStageArtworkSpec {
  stage: number;
  paintingId: string;
  artStyle: JigsawArtStyle;
  styleBadgeVi: string;
  titleVi: string;
  subtitleVi: string;
  accentColor: string;
  basePainting: JigsawPaintingDef;
  /** Luôn rỗng — không chèn sprite vẽ tay hay icon nông trại lên ảnh phim trường. */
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

// Thứ tự mốc Đại Trùm 25..7777 để gán ảnh sưu tập ổn định giữa các phiên chơi
const ORDERED_MILESTONE_BOSS_STAGES: readonly number[] = [
  25, 50, 100, 150, 200, 300, 400, 500, 600, 700, 777,
  1000, 1111, 1500, 2000, 2222, 2500, 3000, 3333, 4000, 4444, 5000, 5555, 6000, 6666, 7000, 7500, 7777,
];

interface CinemaEditionMeta {
  style: JigsawArtStyle;
  badgeVi: string;
  shortVi: string;
  subtitleHintVi: string;
}

const POST_CATALOG_EDITIONS: readonly CinemaEditionMeta[] = [
  {
    style: 'cinema_golden_hour',
    badgeVi: '🌅 Bản Điện Ảnh Hoàng Hôn',
    shortVi: 'Bản Nắng Hoàng Hôn',
    subtitleHintVi: 'Ảnh phim trường thật phủ sắc nắng vàng ấm điện ảnh.',
  },
  {
    style: 'cinema_detail_left',
    badgeVi: '📸 Cận Cảnh Phim Trường (Trái)',
    shortVi: 'Cận Cảnh Góc Trái',
    subtitleHintVi: 'Góc cận cảnh sắc nét chi tiết kiến trúc bên trái ảnh phim trường thật.',
  },
  {
    style: 'cinema_candlelight',
    badgeVi: '🕯️ Bản Ánh Nến Phim Trường',
    shortVi: 'Bản Ánh Nến Ấm',
    subtitleHintVi: 'Ảnh phim trường thật nhấn sáng trung tâm dưới ánh nến hổ phách.',
  },
  {
    style: 'cinema_moonlight',
    badgeVi: '🌙 Bản Đêm Trăng Scotland',
    shortVi: 'Bản Trăng Lam Scotland',
    subtitleHintVi: 'Ảnh phim trường thật mang sắc xanh đêm trăng cao nguyên Scotland.',
  },
  {
    style: 'cinema_detail_right',
    badgeVi: '📸 Cận Cảnh Phim Trường (Phải)',
    shortVi: 'Cận Cảnh Góc Phải',
    subtitleHintVi: 'Góc cận cảnh sắc nét chi tiết kiến trúc bên phải ảnh phim trường thật.',
  },
  {
    style: 'cinema_vintage_film',
    badgeVi: '🎬 Bản Phim Nhựa 35mm',
    shortVi: 'Bản Phim Nhựa Cổ Điển',
    subtitleHintVi: 'Ảnh phim trường thật mang tông màu ấm cổ điển của cuộn phim nhựa 35mm.',
  },
  {
    style: 'cinema_collector_gold',
    badgeVi: '👑 Bản Sưu Tập Viền Vàng',
    shortVi: 'Bản Sưu Tập Điện Ảnh',
    subtitleHintVi: 'Ảnh phim trường thật lồng khung sưu tập viền vàng đồng sang trọng.',
  },
];

const specCache = new Map<number, JigsawStageArtworkSpec>();

/**
 * Tạo đặc tả ảnh phim trường Harry Potter độc bản cho từng màn `1..7777`.
 * - Màn 1..40: lần lượt trình chiếu đủ 40 ảnh phim trường & ngoại cảnh quay thật nguyên bản.
 * - Màn 41..7777: xoay vòng công bằng cả 40 ảnh thật kèm 7 bản màu điện ảnh / cận cảnh kiến trúc / khung sưu tập.
 * Cam kết 7.777/7.777 màn có `paintingId`, `titleVi` và `signatureKey` duy nhất và 100% dùng ảnh thật.
 */
export function getJigsawStageArtworkSpec(rawStage: number): JigsawStageArtworkSpec {
  const stage = Math.max(1, Math.min(MAX_MINIGAME_STAGE, Math.floor(Number(rawStage) || 1)));
  const cached = specCache.get(stage);
  if (cached) return cached;

  const paintingId = `hp_painting_s${String(stage).padStart(3, '0')}`;
  const houseThemeIdx = (stage + Math.floor(stage / 7)) % HOUSE_PALETTES.length;
  const house = HOUSE_PALETTES[houseThemeIdx];
  const isBoss = getMilestoneBossMeta(stage) !== null;

  // 40 màn mở đầu (1..40): trình chiếu trọn bộ 40 ảnh phim trường thật theo thứ tự tuyển chọn
  if (stage <= JIGSAW_PAINTINGS.length) {
    const base = JIGSAW_PAINTINGS[stage - 1];
    const spec: JigsawStageArtworkSpec = {
      stage,
      paintingId,
      artStyle: isBoss ? 'cinema_collector_gold' : 'film_still_original',
      styleBadgeVi: isBoss ? '👑 Bản Sưu Tập Trùm Mốc' : '🎬 Ảnh Phim Trường Nguyên Bản',
      titleVi: isBoss ? `Bản Sưu Tập Mốc ${stage}: ${base.title} (${house.houseVi})` : base.title,
      subtitleVi: base.subtitle,
      accentColor: base.accentColor,
      basePainting: base,
      spriteKeys: [],
      houseThemeIdx,
      cropZoom: 1,
      cropPanU: 0.5,
      cropPanV: 0.5,
      signatureKey: `${isBoss ? 'boss_film' : 'film_orig'}_s${stage}_${base.id}`,
    };
    specCache.set(stage, spec);
    return spec;
  }

  // Các màn Đại Trùm Mốc (50..777 và 1000..7777): ảnh phim trường thật với khung sưu tập mạ vàng
  if (isBoss) {
    const knownOrd = ORDERED_MILESTONE_BOSS_STAGES.indexOf(stage);
    const bossOrd = knownOrd >= 0 ? knownOrd : stage;
    const base = JIGSAW_PAINTINGS[(bossOrd * 3 + 5) % JIGSAW_PAINTINGS.length];
    const spec: JigsawStageArtworkSpec = {
      stage,
      paintingId,
      artStyle: 'cinema_collector_gold',
      styleBadgeVi: '👑 Bản Sưu Tập Trùm Mốc',
      titleVi: `Bản Sưu Tập Mốc ${stage}: ${base.title} (${house.houseVi})`,
      subtitleVi: `${base.subtitle} Phiên bản sưu tập khung vàng Nhà ${house.houseVi}.`,
      accentColor: base.accentColor,
      basePainting: base,
      spriteKeys: [],
      houseThemeIdx,
      cropZoom: 1,
      cropPanU: 0.5,
      cropPanV: 0.5,
      signatureKey: `boss_gold_s${stage}_${base.id}_h${houseThemeIdx}`,
    };
    specCache.set(stage, spec);
    return spec;
  }

  // Từ màn 41..7776 (non-boss): xoay vòng bước nhảy nguyên tố cùng nhau (7 với 40) qua đủ 40 ảnh thật
  const cycleIndex = Math.floor((stage - 1) / JIGSAW_PAINTINGS.length);
  const photoIdx = ((stage - 1) * 7 + cycleIndex * 3) % JIGSAW_PAINTINGS.length;
  const base = JIGSAW_PAINTINGS[photoIdx];
  const edition = POST_CATALOG_EDITIONS[(stage - JIGSAW_PAINTINGS.length - 1) % POST_CATALOG_EDITIONS.length];

  let cropZoom = 1;
  let cropPanU = 0.5;
  let cropPanV = 0.5;

  if (edition.style === 'cinema_detail_left') {
    cropZoom = 1.24;
    cropPanU = 0.14 + ((stage * 11) % 15) / 100;
    cropPanV = 0.36 + ((stage * 17) % 28) / 100;
  } else if (edition.style === 'cinema_detail_right') {
    cropZoom = 1.24;
    cropPanU = 0.72 + ((stage * 13) % 15) / 100;
    cropPanV = 0.36 + ((stage * 19) % 28) / 100;
  } else if (edition.style !== 'cinema_collector_gold') {
    cropZoom = 1.04;
    cropPanU = 0.35 + ((stage * 17) % 31) / 100;
    cropPanV = 0.35 + ((stage * 23) % 31) / 100;
  }

  const spec: JigsawStageArtworkSpec = {
    stage,
    paintingId,
    artStyle: edition.style,
    styleBadgeVi: edition.badgeVi,
    titleVi: `${base.title} — ${edition.shortVi} (#${stage})`,
    subtitleVi: `${base.subtitle} ${edition.subtitleHintVi}`,
    accentColor: base.accentColor,
    basePainting: base,
    spriteKeys: [],
    houseThemeIdx,
    cropZoom,
    cropPanU,
    cropPanV,
    signatureKey: `${edition.style}_s${stage}_${base.id}_z${Math.round(cropZoom * 100)}_u${Math.round(cropPanU * 100)}_h${houseThemeIdx}`,
  };
  specCache.set(stage, spec);
  return spec;
}

// ============================================================================
// TRÌNH DỰNG ẢNH PHIM TRƯỜNG CHUẨN NHIẾP ẢNH (100% ẢNH THẬT, KHÔNG TỰ VẼ)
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

  // Subtle gilded corner brackets while the film photograph decodes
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
 * Dựng bức ảnh phim trường Harry Potter của màn `stage` (`1..7777`) lên `ctx` ở kích thước `(w, h)`.
 * Trả về `waitingOnExternalImage = true` khi tệp WebP ảnh phim trường đang tải lần đầu để UI tự re-bake ngay khi ảnh sẵn sàng.
 */
export function renderJigsawStagePainting(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rawStage: number,
  assets?: JigsawArtAssetProvider
): { spec: JigsawStageArtworkSpec; waitingOnExternalImage: boolean } {
  const spec = getJigsawStageArtworkSpec(rawStage);
  let waitingOnExternalImage = false;

  ctx.save();
  ctx.clearRect(0, 0, w, h);

  const img = assets?.getPaintingImage(spec.basePainting.imageUrl) ?? null;
  if (img && img.complete && (img.naturalWidth || img.width) > 0) {
    drawCoverImage(ctx, img, 0, 0, w, h, spec.cropPanU, spec.cropPanV, spec.cropZoom);

    // Chỉnh sắc điện ảnh siêu nhẹ trên ảnh thật — giữ trọn độ nét từng mảnh ghép
    switch (spec.artStyle) {
      case 'cinema_golden_hour': {
        const glaze = ctx.createLinearGradient(0, 0, 0, h);
        glaze.addColorStop(0, 'rgba(245, 158, 11, 0.14)');
        glaze.addColorStop(0.55, 'rgba(251, 146, 60, 0.06)');
        glaze.addColorStop(1, 'rgba(120, 53, 15, 0.16)');
        ctx.fillStyle = glaze;
        ctx.fillRect(0, 0, w, h);
        drawVignette(ctx, w, h, 0.52, 'rgba(38, 18, 6, 0.24)');
        break;
      }
      case 'cinema_candlelight': {
        const glow = ctx.createRadialGradient(w * 0.5, h * 0.48, 8, w * 0.5, h * 0.5, Math.max(w, h) * 0.68);
        glow.addColorStop(0, 'rgba(254, 240, 138, 0.09)');
        glow.addColorStop(0.6, 'rgba(217, 119, 6, 0.05)');
        glow.addColorStop(1, 'rgba(28, 14, 6, 0.34)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);
        break;
      }
      case 'cinema_moonlight': {
        const wash = ctx.createLinearGradient(0, 0, 0, h);
        wash.addColorStop(0, 'rgba(30, 58, 138, 0.18)');
        wash.addColorStop(1, 'rgba(15, 23, 42, 0.14)');
        ctx.fillStyle = wash;
        ctx.fillRect(0, 0, w, h);
        drawVignette(ctx, w, h, 0.48, 'rgba(9, 13, 36, 0.28)');
        break;
      }
      case 'cinema_vintage_film': {
        ctx.fillStyle = 'rgba(161, 98, 7, 0.13)';
        ctx.fillRect(0, 0, w, h);
        drawVignette(ctx, w, h, 0.48, 'rgba(28, 20, 12, 0.26)');
        break;
      }
      case 'cinema_detail_left':
      case 'cinema_detail_right': {
        drawVignette(ctx, w, h, 0.56, 'rgba(18, 12, 8, 0.16)');
        break;
      }
      case 'cinema_collector_gold': {
        drawVignette(ctx, w, h, 0.54, 'rgba(18, 11, 6, 0.2)');
        drawCollectorGoldFrame(ctx, w, h, spec.houseThemeIdx);
        break;
      }
      case 'film_still_original':
      default:
        break;
    }

    // Viền chỉ mảnh sáng nhẹ giúp người chơi nhận diện mảnh viền dễ dàng mà không che chi tiết ảnh
    if (spec.artStyle !== 'cinema_collector_gold') {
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
