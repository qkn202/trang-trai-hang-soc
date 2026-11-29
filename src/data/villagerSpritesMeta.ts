/**
 * Metadata for all 44 new Main-Map Villager sprite assets & the 4 new Canon Harry Potter
 * Valley Villagers (Harry Potter, Luna Lovegood, Neville Longbottom, Gia Tinh Dobby).
 *
 * Strictly canon Lý Lan Vietnamese wording (zero HPVN forbidden tokens).
 *
 * Coordinator integration note for `src/types/game.ts`:
 * Append `| 'harry' | 'luna' | 'neville' | 'dobby'` to `ValleyVillagerId`.
 */

import type { ValleyVillagerProfile } from '../sim/simulationData';
import type { FarmCropId, FarmItemId } from '../types/game';
import {
  ALL_VILLAGER_WALK_SPRITE_KEYS,
  EXTRA_HP_VILLAGER_IDS,
  VILLAGER_WALK_FRAMES,
  type ExtraHpVillagerId,
  type VillagerWalkTuple,
} from '../engine/villagerLocomotion';

/**
 * Exact 44 new WebP sprite keys delivered for `SPRITE_KEYS` (`src/engine/spriteLoader.ts`)
 * and `REQUIRED` (`tools/validate-sprites.mjs`):
 * - 24 smooth 4-frame walk keys for the 6 core villagers (`molly`, `arthur`, `ginny`, `ron`, `hermione`, `hagrid`)
 * - 4 idle + 16 smooth 4-frame walk keys for the 4 new canon HP villagers (`harry`, `luna`, `neville`, `dobby`)
 */
export const NEW_VILLAGER_SPRITE_KEYS: readonly string[] = [
  ...EXTRA_HP_VILLAGER_IDS.map((id) => `villager_${id}_idle`),
  ...ALL_VILLAGER_WALK_SPRITE_KEYS,
];

/**
 * Typed profile for the 4 new canon HP villagers.
 * Structurally compatible with `ValleyVillagerProfile` once `ValleyVillagerId` includes
 * `'harry' | 'luna' | 'neville' | 'dobby'`.
 */
export interface ExtraHpVillagerProfile extends Omit<ValleyVillagerProfile, 'id'> {
  readonly id: ExtraHpVillagerId;
  readonly walkFrames: VillagerWalkTuple;
}

export const EXTRA_HP_VILLAGER_PROFILES: readonly ExtraHpVillagerProfile[] = [
  {
    id: 'harry',
    nameVi: 'Harry Potter',
    titleVi: 'Tầm Thủ Gryffindor & Bạn Thân Hang Sóc',
    idleSprite: 'villager_harry_idle',
    walkSprite: 'villager_harry_walk1',
    walkFrames: VILLAGER_WALK_FRAMES.harry,
    moodBubble: '🦉',
    unlockLevel: 4,
    favoriteItemIds: ['burrow_owl_post', 'burrow_broomsticks_canon', 'black_lake_boats'],
    greetingsVi: [
      'Hedwig vừa mang thư từ Hogwarts về Hang Sóc — mùi bánh táo của bác Molly thơm quá chừng!',
      'Đứng giữa đồng cỏ ngập nắng ở Hang Sóc luôn làm mình thấy ấm áp như ở nhà!',
    ],
  },
  {
    id: 'luna',
    nameVi: 'Luna Lovegood',
    titleVi: 'Nhà Khám Phá Đồi Rookery',
    idleSprite: 'villager_luna_idle',
    walkSprite: 'villager_luna_walk1',
    walkFrames: VILLAGER_WALK_FRAMES.luna,
    moodBubble: '🌙',
    unlockLevel: 6,
    favoriteItemIds: ['thestral_grove', 'burrow_flower_garden', 'unicorn_glade'],
    greetingsVi: [
      'Kính Đa Phổ của mình thấy mấy đàn Cà Chớn Tí Hon đang nhảy múa trên vạt Hoa Ánh Trăng kìa!',
      'Đàn Vong Mã và Kỳ Lân ngoài bìa rừng hiền lắm, tụi nó rất thích mùi mật hoa vườn bạn!',
    ],
  },
  {
    id: 'neville',
    nameVi: 'Neville Longbottom',
    titleVi: 'Bậc Thầy Thảo Dược Học Hogwarts',
    idleSprite: 'villager_neville_idle',
    walkSprite: 'villager_neville_walk1',
    walkFrames: VILLAGER_WALK_FRAMES.neville,
    moodBubble: '🪴',
    unlockLevel: 7,
    favoriteItemIds: ['burrow_greenhouse_canon', 'farmland_plot', 'burrow_pumpkin_gnomes'],
    greetingsVi: [
      'Chậu Nhân Sâm non này lớn phổng phao rồi — đất phù sa sông Ottery màu mỡ tuyệt vời!',
      'Nhớ luân canh cây trồng và bón thêm Phân Ủ Thảo Dược để mùa vụ bội thu nha bạn!',
    ],
  },
  {
    id: 'dobby',
    nameVi: 'Gia Tinh Dobby',
    titleVi: 'Gia Tinh Tự Do & Yêu Đôi Vớ Sọc',
    idleSprite: 'villager_dobby_idle',
    walkSprite: 'villager_dobby_walk1',
    walkFrames: VILLAGER_WALK_FRAMES.dobby,
    moodBubble: '🎁',
    unlockLevel: 8,
    favoriteItemIds: ['owlery_elf_hut', 'molly_apple_bakery', 'burrow_self_knitting_loom'],
    greetingsVi: [
      'Dobby là gia tinh tự do! Dobby rất vui được phụ bạn trông coi nông trại và khoe đôi vớ sọc rực rỡ!',
      'Bếp lửa Hang Sóc ấm áp quá — Dobby sẽ giữ từng luống rau sạch bong sáng bóng!',
    ],
  },
];

export interface ExtraHpVillagerGiftMeta {
  readonly villagerId: ExtraHpVillagerId;
  readonly favoriteGifts: readonly [FarmItemId, FarmItemId, FarmItemId];
  readonly keepsakeNameVi: string;
  readonly keepsakeBonusVi: string;
  readonly thankFavoriteVi: string;
  readonly thankNormalVi: string;
  readonly rewardSickle: number;
  readonly rewardDew?: number;
  readonly rewardCompost?: number;
  readonly rewardTimeSand?: number;
  readonly rewardSeedCropId?: FarmCropId;
  readonly rewardSeedQty?: number;
  readonly rewardPlug?: number;
  readonly rewardTalisman?: number;
}

/**
 * Optional affection/keepsake metadata matching `VILLAGER_AFFECTION_GIFT_META` in
 * `src/sim/villagerGiftsPetAndStroll.ts` for seamless coordinator integration.
 */
export const EXTRA_HP_VILLAGER_GIFT_META: Readonly<
  Record<ExtraHpVillagerId, ExtraHpVillagerGiftMeta>
> = {
  harry: {
    villagerId: 'harry',
    favoriteGifts: ['cinnamon_apple_pie', 'frothy_butterbeer', 'choc_frog_sweet'],
    keepsakeNameVi: 'Lông Vũ Cú Trắng Hedwig',
    keepsakeBonusVi: '+50 Sickle · +1 🌟 · +1 🔥 Bùa Phượng Hoàng',
    thankFavoriteVi: 'Tuyệt vời! Món này làm mình nhớ ngay những buổi tiệc ấm cúng ở Hang Sóc!',
    thankNormalVi: 'Cảm ơn bồ nhiều lắm, để mình mang một ít ra bến thuyền Hồ Đen chia cho mọi người!',
    rewardSickle: 50,
    rewardTalisman: 1,
  },
  luna: {
    villagerId: 'luna',
    favoriteGifts: ['moonlight_flower', 'blossom_honey_jar', 'floral_bouquet_gift'],
    keepsakeNameVi: 'Kính Đa Phổ Đồi Rookery',
    keepsakeBonusVi: '+50 Sickle · +1 🌟 · +3 hạt Hoa Ánh Trăng',
    thankFavoriteVi: 'Ồ, món quà tỏa ánh sáng dịu kỳ diệu quá — lũ Nargle chạy biến hết rồi!',
    thankNormalVi: 'Cảm ơn bạn nhé, bố mình chắc chắn sẽ viết một bài ngắn trên tờ Kẻ Lý Sự về trang trại này!',
    rewardSickle: 50,
    rewardSeedCropId: 'moonlight_flower',
    rewardSeedQty: 3,
  },
  neville: {
    villagerId: 'neville',
    favoriteGifts: ['baby_mandrake', 'sprout_growth_elixir', 'dried_lavender'],
    keepsakeNameVi: 'Bình Tưới Thảo Dược Nhà Kính',
    keepsakeBonusVi: '+50 Sickle · +1 🌟 · +3 🌿 Phân Ủ',
    thankFavoriteVi: 'Đúng giống thảo dược quý mình đang tìm cho Nhà Kính! Cảm ơn bồ nhiều lắm!',
    thankNormalVi: 'Cây cối vườn bạn xanh tốt thật đấy, cảm ơn món quà tươi ngon này nhé!',
    rewardSickle: 50,
    rewardCompost: 3,
  },
  dobby: {
    villagerId: 'dobby',
    favoriteGifts: ['weasley_sweater_w', 'pumpkin_pie', 'honey_apple_cider'],
    keepsakeNameVi: 'Đôi Vớ Sọc Tự Do Của Dobby',
    keepsakeBonusVi: '+55 Sickle · +1 🌟 · +2 🧪 Bình Sương Mai',
    thankFavoriteVi: 'Ôi, quý quá! Dobby sẽ nâng niu món quà này ngang với đôi vớ yêu thích nhất của Dobby!',
    thankNormalVi: 'Dobby cảm ơn bạn tốt bụng nhiều lắm! Dobby sẽ chăm vườn thật siêng năng!',
    rewardSickle: 55,
    rewardDew: 2,
  },
};
