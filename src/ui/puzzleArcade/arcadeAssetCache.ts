// Image & backdrop cache for Đại Sảnh Khảo Thí Pháp Thuật Hogwarts.

import { SpriteRegistry } from '../../engine/spriteLoader';
import {
  CREATURE_ONET_SPECIES,
  JigsawArtAssetProvider,
} from '../../sim/puzzleArcadeEngine';
import { PORTRAIT_SPRITE_CROPS } from '../puzzleRenderers/sharedCanvasHelpers';

export interface ArcadeAssetCacheCallbacks {
  onRedrawNeeded: () => void;
  onJigsawExternalImageLoaded: () => void;
}

export class ArcadeAssetCache {
  public readonly iconImages = new Map<string, HTMLImageElement>();
  public readonly paintingTokenImages = new Map<string, HTMLImageElement>();
  public readonly chessPieceImages = new Map<string, HTMLImageElement>();
  public readonly jigsawPaintingImages = new Map<string, HTMLImageElement>();
  public readonly failedJigsawPaintingAt = new Map<string, number>();
  public parlorBgImage: HTMLImageElement | null = null;
  public hogwartsMinesBgImage: HTMLImageElement | null = null;
  public blackLakeUnderwaterBgImage: HTMLImageElement | null = null;
  public blackLakeCreaturesAtlas: HTMLImageElement | null = null;
  public cachedFishBgCanvas: HTMLCanvasElement | null = null;
  public cachedFishBgKey = '';
  public lakeBgImage: HTMLImageElement | null = null;
  public unicornLakeBgImage: HTMLImageElement | null = null;
  public yuleArcadeAssetsLoaded = false;
  public readonly yuleSudokuRelicImages = new Map<number, HTMLImageElement>();
  public yuleGreatHallBgImage: HTMLImageElement | null = null;
  public yuleCaroBgImage: HTMLImageElement | null = null;

  constructor(
    private readonly callbacks: ArcadeAssetCacheCallbacks,
    private readonly sprites?: SpriteRegistry
  ) {}

  public preloadAssets(): void {
    const parlorImg = new Image();
    parlorImg.decoding = 'async';
    parlorImg.src = '/game/trang-trai-hang-soc/paintings/burrow_parlor_bg.webp';
    this.parlorBgImage = parlorImg;

    const minesBgImg = new Image();
    minesBgImg.decoding = 'async';
    minesBgImg.onload = () => {
      this.callbacks.onRedrawNeeded();
    };
    minesBgImg.src = '/game/trang-trai-hang-soc/paintings/hogwarts_mines_bg.webp';
    this.hogwartsMinesBgImage = minesBgImg;

    const blackLakeBgImg = new Image();
    blackLakeBgImg.decoding = 'async';
    blackLakeBgImg.onload = () => {
      this.cachedFishBgKey = '';
      this.callbacks.onRedrawNeeded();
    };
    blackLakeBgImg.src = '/game/trang-trai-hang-soc/paintings/black_lake_underwater_bg.webp?v=sea2';
    this.blackLakeUnderwaterBgImage = blackLakeBgImg;

    const blackLakeCreaturesImg = new Image();
    blackLakeCreaturesImg.decoding = 'async';
    blackLakeCreaturesImg.onload = () => {
      this.callbacks.onRedrawNeeded();
    };
    blackLakeCreaturesImg.src = '/game/trang-trai-hang-soc/paintings/black_lake_creatures.webp?v=sea2';
    this.blackLakeCreaturesAtlas = blackLakeCreaturesImg;

    const lakeImg = new Image();
    lakeImg.decoding = 'async';
    lakeImg.src = '/game/trang-trai-hang-soc/paintings/jigsaw_silver_stag_lake.webp';
    this.lakeBgImage = lakeImg;

    const unicornLakeImg = new Image();
    unicornLakeImg.decoding = 'async';
    unicornLakeImg.src = '/game/trang-trai-hang-soc/paintings/p5_unicorn_lake.webp';
    this.unicornLakeBgImage = unicornLakeImg;

    const paintingTokenKeys = [
      'mines_flag',
      'caro/phoenix_seal',
      'caro/dark_mark_seal',
      'caro-yule/phoenix_seal',
      'caro-yule/dark_mark_seal',
      'candy-hogwarts/candy-horcrux',
      'candy-hogwarts/candy-fiendfyre',
    ];
    for (const tk of paintingTokenKeys) {
      const pImg = new Image();
      pImg.decoding = 'async';
      pImg.onload = () => {
        this.callbacks.onRedrawNeeded();
      };
      pImg.src = `/game/trang-trai-hang-soc/paintings/${tk}.webp${tk === 'mines_flag' ? '?v=flag1' : ''}`;
      this.paintingTokenImages.set(tk, pImg);
    }

    const spriteKeys = new Set<string>([
      ...CREATURE_ONET_SPECIES.map((s) => s.spriteKey),
      ...Object.values(PORTRAIT_SPRITE_CROPS)
        .map((v) => v.spriteKey)
        .filter((k): k is string => Boolean(k)),
      'm3_icon_star',
      'm3_sp_bomb',
      'm3_farm_jam_bomb',
      'm3_boost_cannon',
      'm3_sp_snitch',
      'm3_gem_sapphire',
      'ui_lock',
      'ui_icon_hammer_wand',
      'ui_icon_golden_sickle',
    ]);
    for (const key of spriteKeys) {
      const img = new Image();
      img.decoding = 'async';
      img.src = `/game/trang-trai-hang-soc/sprites/${key}.webp`;
      this.iconImages.set(key, img);
    }
  }

  public ensureYuleArcadeAssetsLoaded(): void {
    if (this.yuleArcadeAssetsLoaded || typeof Image === 'undefined') return;
    this.yuleArcadeAssetsLoaded = true;

    const markReady = () => {
      this.callbacks.onRedrawNeeded();
    };

    const yHall = new Image();
    yHall.decoding = 'async';
    yHall.onload = markReady;
    yHall.src = '/game/trang-trai-hang-soc/paintings/yule_great_hall_chess_bg.webp';
    this.yuleGreatHallBgImage = yHall;

    const yCaroBg = new Image();
    yCaroBg.decoding = 'async';
    yCaroBg.onload = markReady;
    yCaroBg.src = '/game/trang-trai-hang-soc/paintings/yule_caro_bg.webp';
    this.yuleCaroBgImage = yCaroBg;

    for (let d = 1; d <= 9; d++) {
      const rImg = new Image();
      rImg.decoding = 'async';
      rImg.onload = markReady;
      rImg.src = `/game/trang-trai-hang-soc/paintings/sudoku-yule/relic_${d}.webp`;
      this.yuleSudokuRelicImages.set(d, rImg);
    }
  }

  public getSudokuRelicImage(digit: number, isYuleActive: boolean): HTMLImageElement | null {
    if (!isYuleActive) return null;
    this.ensureYuleArcadeAssetsLoaded();
    const img = this.yuleSudokuRelicImages.get(digit);
    if (img && img.complete && img.naturalWidth > 0) return img;
    return null;
  }

  public getSpriteImage(key: string): HTMLImageElement | null {
    const fromReg = this.sprites?.getRaw(key);
    if (fromReg && fromReg.complete && fromReg.naturalWidth > 0) return fromReg;
    let local = this.iconImages.get(key);
    if (!local && typeof Image !== 'undefined') {
      local = new Image();
      local.decoding = 'async';
      local.onload = () => {
        this.callbacks.onRedrawNeeded();
        this.callbacks.onJigsawExternalImageLoaded();
      };
      local.src = `/game/trang-trai-hang-soc/sprites/${key}.webp`;
      this.iconImages.set(key, local);
    }
    if (local && local.complete && local.naturalWidth > 0) return local;
    return null;
  }

  public getPaintingTokenImage(relKey: string): HTMLImageElement | null {
    let img = this.paintingTokenImages.get(relKey);
    if (!img && typeof Image !== 'undefined') {
      img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        this.callbacks.onRedrawNeeded();
      };
      img.src = `/game/trang-trai-hang-soc/paintings/${relKey}.webp`;
      this.paintingTokenImages.set(relKey, img);
    }
    if (img && img.complete && img.naturalWidth > 0) return img;
    return null;
  }

  public getJigsawPaintingImage(url: string): HTMLImageElement | null {
    const failedAt = this.failedJigsawPaintingAt.get(url);
    if (failedAt !== undefined && Date.now() - failedAt >= 15_000) {
      this.failedJigsawPaintingAt.delete(url);
      this.jigsawPaintingImages.delete(url);
    }
    let img = this.jigsawPaintingImages.get(url);
    if (!img && typeof Image !== 'undefined') {
      img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        this.failedJigsawPaintingAt.delete(url);
        this.callbacks.onJigsawExternalImageLoaded();
      };
      img.onerror = () => {
        this.failedJigsawPaintingAt.set(url, Date.now());
        this.callbacks.onJigsawExternalImageLoaded();
      };
      img.src = url;
      this.jigsawPaintingImages.set(url, img);
    }
    if (img && img.complete && img.naturalWidth > 0) return img;
    return null;
  }

  public getJigsawSpriteImage(key: string): HTMLImageElement | null {
    const existing = this.getSpriteImage(key);
    if (existing) return existing;
    if (!this.iconImages.has(key) && typeof Image !== 'undefined') {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        this.callbacks.onJigsawExternalImageLoaded();
      };
      img.src = `/game/trang-trai-hang-soc/sprites/${key}.webp`;
      this.iconImages.set(key, img);
    }
    return null;
  }

  public getJigsawArtAssetProvider(): JigsawArtAssetProvider {
    return {
      getPaintingImage: (url) => this.getJigsawPaintingImage(url),
      getSpriteImage: (spriteKey) => this.getJigsawSpriteImage(spriteKey),
      isPaintingFailed: (url) => {
        const failedAt = this.failedJigsawPaintingAt.get(url);
        return failedAt !== undefined && Date.now() - failedAt < 15_000;
      },
    };
  }
}
