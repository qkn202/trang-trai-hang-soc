import { getCatalogItem } from '../data/catalog';
import type { CatalogItem, PlacedBuilding } from '../types/game';

/**
 * Bản lưu gọn cho danh sách công trình.
 *
 * Máy chủ chỉ nhận tối đa 1.000.000 byte mỗi trại. Trước đây mỗi viên đá lát tốn khoảng 200–300 byte vì ghi đủ
 * mọi trường, nên trại chạm trần khi mới phủ hơn nửa bản đồ. Ở đây ta bỏ đúng những trường mà
 * `migrateLoadedState()` tự khôi phục lại y như cũ, nên bản lưu cũ và mới đọc được lẫn nhau.
 */

/** Giá trị mà `migrateLoadedState()` (hoặc phép kiểm tra đúng/sai) coi như không ghi gì. */
const RESTORED_VALUES: Partial<Record<keyof PlacedBuilding, number | boolean>> = {
  rotation: 0,
  stars: 1,
  storedSickle: 0,
  storedXp: 0,
  readyBubbles: 0,
  durability: 100,
  visitorsServed: 0,
  isBrokenDown: false,
  isEscaped: false,
  hasBabyOffspring: false,
  isIndestructible: false,
  awaitingUnveil: false,
  cropWateredBoost: false,
  cropRotatedBonus: false,
  cropCompostBoost: false,
  cropFavoriteLock: false,
  cropGeneBoost: false,
  pastureFedBoost: false,
  pastureGourmetBoost: false,
  needsTreeRevival: false,
};

/** Công trình tự sinh Sickle theo chu kỳ: mốc `lastTickAt` quyết định tiền tích luỹ khi vắng nhà, phải giữ. */
function earnsByCycle(item: CatalogItem): boolean {
  return item.cycleSec > 0 && item.baseIncome > 0 && !item.isFarmlandPlot && !item.isAnimalPasturePlot;
}

/** Đồ trang trí 1×1 thuần: không trồng, không nuôi, không sản xuất, không ai tham chiếu tới `uid` của nó. */
function isPlainTile(item: CatalogItem): boolean {
  return (
    item.width === 1 &&
    item.height === 1 &&
    (item.category === 'decor' || item.category === 'path' || item.category === 'terrain') &&
    !item.isFarmlandPlot &&
    !item.isAnimalPasturePlot &&
    !item.isCreatureHabitat &&
    !item.workshopGroupId &&
    !earnsByCycle(item)
  );
}

/** `uid` mà `migrateLoadedState()` tự đặt cho công trình không ghi `uid`. */
function uidFromPosition(b: PlacedBuilding): string {
  return `${b.itemId}_${b.gx}_${b.gy}`;
}

/** Danh sách công trình ở dạng gọn để ghi xuống máy chủ. Không sửa các đối tượng đang chạy trong game. */
export function slimBuildingsForSave(
  buildings: PlacedBuilding[],
  nowMs: number,
  keepUids?: ReadonlySet<string>
): PlacedBuilding[] {
  const takenUids = new Set<string>();
  for (const b of buildings) if (b) takenUids.add(b.uid);

  return buildings.map((b) => {
    const item = b ? getCatalogItem(b.itemId) : undefined;
    if (!item) return b; // công trình của bản game mới hơn: giữ nguyên từng chữ
    const slim: Record<string, unknown> = {};
    const source = b as unknown as Record<string, unknown>;
    for (const key in source) {
      const value = source[key];
      if (value === undefined || value === RESTORED_VALUES[key as keyof PlacedBuilding]) continue;
      slim[key] = value;
    }
    const finished =
      nowMs >= (b.constructEndsAt || 0) && b.constructionNotified !== false && !b.awaitingUnveil;
    if (finished) {
      delete slim.constructEndsAt;
      delete slim.placedAt;
      delete slim.constructionNotified;
      delete slim.buildReducedSec;
      if (!earnsByCycle(item)) delete slim.lastTickAt;
    }
    if (isPlainTile(item) && !keepUids?.has(b.uid)) {
      const nextUid = uidFromPosition(b);
      if (b.uid === nextUid) {
        delete slim.uid;
      } else if (!takenUids.has(nextUid)) {
        takenUids.add(nextUid);
        delete slim.uid;
      }
    }
    return slim as unknown as PlacedBuilding;
  });
}

/** Dựng lại công trình đầy đủ từ bản lưu của người khác (đường ghé thăm không đi qua `migrateLoadedState()`). */
export function expandSavedBuilding(b: PlacedBuilding, nowMs: number): PlacedBuilding {
  return {
    ...b,
    uid: b.uid || uidFromPosition(b),
    rotation: b.rotation ?? 0,
    stars: b.stars ?? 1,
    placedAt: b.placedAt ?? 0,
    constructEndsAt: b.constructEndsAt ?? 0,
    lastTickAt: b.lastTickAt ?? nowMs,
    storedSickle: b.storedSickle ?? 0,
    storedXp: b.storedXp ?? 0,
    readyBubbles: b.readyBubbles ?? 0,
    durability: b.durability ?? 100,
    visitorsServed: b.visitorsServed ?? 0,
  };
}
