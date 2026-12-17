// Tách tự động từ src/sim/puzzleArcadeEngine.ts (P0.5 — tách puzzle engine theo môn).
import {
  MAX_MINIGAME_STAGE,
  MilestoneBossMeta,
  getMilestoneBossMeta,
  getMinigameDifficultyTier,
  getStageStarReward,
  isMilestoneBossStage,
} from "../data/match3Levels";
import { PuzzleArcadeMode, PuzzleArcadeState } from "../types/game";

export {
  MAX_MINIGAME_STAGE,
  getMilestoneBossMeta,
  getMinigameDifficultyTier,
  getStageStarReward,
  isMilestoneBossStage,
};
export type { MilestoneBossMeta, PuzzleArcadeMode, PuzzleArcadeState };

export const JIGSAW_VIRTUAL_W = 692;
export const JIGSAW_VIRTUAL_H = 504;

export type WizardingPortraitKey =
  | 'ron'
  | 'molly'
  | 'arthur'
  | 'hagrid'
  | 'professor'
  | 'deatheater'
  | 'thestral'
  | 'snape'
  | 'bellatrix'
  | 'voldemort';

export interface TurningPointReview {
  mode: 'caro' | 'chess' | 'blocks' | 'jigsaw';
  plyNumber: number;
  outcomeTagVi: string;
  playedCoordVi: string;
  recommendedCoordVi: string;
  summaryVi: string;
  highlightCells: Array<{ r: number; c: number; role: 'played' | 'best' }>;
}

export interface PuzzleRewardSpec {
  stars: number;
  sand: number;
  gold: number;
  xp: number;
  paintingId?: string;
  isMasterpiece?: boolean;
}

export interface JigsawPaintingDef {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  accentColor: string;
}

// 40 ảnh phim trường Warner Bros. Studio Tour London & bối cảnh quay thật Harry Potter (Wikimedia Commons CC BY / CC BY-SA / CC0).
// Xem chi tiết tác giả và giấy phép tại docs/jigsaw-photo-attributions.md.
export const JIGSAW_PAINTINGS: JigsawPaintingDef[] = [
  {
    id: 'hp_film_01_hogwarts_castle_twilight',
    title: 'Lâu Đài Hogwarts Hoàng Hôn',
    subtitle: 'Mô hình quay phim tỷ lệ 1:24 nguyên bản tại phim trường Warner Bros. London.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/01_hogwarts_castle_twilight.webp',
    accentColor: '#d97706',
  },
  {
    id: 'hp_film_02_hogwarts_express_viaduct',
    title: 'Tàu Tốc Hành Hogwarts Vượt Cầu Cạn Glenfinnan',
    subtitle: 'Đoàn tàu hơi nước đỏ phun khói trắng băng qua cầu cạn đá vùng cao nguyên Scotland.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/02_hogwarts_express_viaduct.webp',
    accentColor: '#dc2626',
  },
  {
    id: 'hp_film_03_great_hall_feast',
    title: 'Đại Sảnh Đường Hogwarts',
    subtitle: 'Phim trường nguyên bản với dãy bàn tiệc dài, tường đá cổ và áo choàng bốn Nhà.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/03_great_hall_feast.webp',
    accentColor: '#ca8a04',
  },
  {
    id: 'hp_film_04_dumbledore_office',
    title: 'Phòng Hiệu Trưởng Dumbledore',
    subtitle: 'Phim trường thật với tủ sách cổ, bàn thiên văn đồng thau và phượng hoàng Fawkes.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/04_dumbledore_office.webp',
    accentColor: '#b45309',
  },
  {
    id: 'hp_film_05_burrow_weasley_kitchen',
    title: 'Gian Bếp Nhà Hang Sóc — Gia Đình Weasley',
    subtitle: 'Phim trường thật ngôi nhà Hang Sóc với bàn ăn kẻ sọc và đồng hồ phép 9 kim.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/05_burrow_weasley_kitchen.webp',
    accentColor: '#ea580c',
  },
  {
    id: 'hp_film_06_gryffindor_common_room',
    title: 'Phòng Sinh Hoạt Chung Nhà Gryffindor',
    subtitle: 'Phim trường thật với thảm dệt đỏ thẫm, ghế bành êm ái và lò sưởi ấm cúng.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/06_gryffindor_common_room.webp',
    accentColor: '#dc2626',
  },
  {
    id: 'hp_film_07_snape_potions_dungeon',
    title: 'Hầm Độc Dược Của Giáo Sư Snape',
    subtitle: 'Phim trường thật phòng học Độc Dược cùng vạc đồng và hàng trăm lọ nguyên liệu.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/07_snape_potions_dungeon.webp',
    accentColor: '#059669',
  },
  {
    id: 'hp_film_08_diagon_alley_street',
    title: 'Con Phố Hẻm Xéo Về Đêm',
    subtitle: 'Phim trường thật con phố đá cuội rực rỡ ánh đèn Tiệm Giỡn Phù Thủy Nhà Weasley và Ollivanders.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/08_diagon_alley_street.webp',
    accentColor: '#7c3aed',
  },
  {
    id: 'hp_film_09_privet_drive_letters',
    title: 'Cơn Mưa Thư Nhập Học Tại Số 4 Privet Drive',
    subtitle: 'Phim trường thật phòng khách nhà Dursley ngập tràn lá thư Hogwarts bay lơ lửng.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/09_privet_drive_letters.webp',
    accentColor: '#d97706',
  },
  {
    id: 'hp_film_10_hogwarts_express_5972',
    title: 'Đầu Máy Hơi Nước 5972 Hogwarts Express',
    subtitle: 'Đầu máy đỏ thẫm Olton Hall 5972 nguyên bản nhả làn khói trắng trên đường ray.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/10_hogwarts_express_5972.webp',
    accentColor: '#b91c1c',
  },
  {
    id: 'hp_film_11_duke_humfrey_library',
    title: 'Thư Viện Hogwarts (Duke Humfrey, Oxford)',
    subtitle: 'Bối cảnh quay thật thư viện cổ với trần gỗ vẽ họa tiết và dãy kệ sách hàng trăm năm.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/11_duke_humfrey_library.webp',
    accentColor: '#a16207',
  },
  {
    id: 'hp_film_12_christ_church_great_hall',
    title: 'Sảnh Tiệc Đại Học Christ Church (Oxford)',
    subtitle: 'Bối cảnh nguyên mẫu Đại Sảnh Đường với đèn bàn vàng ấm và hàng chân dung cổ.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/12_christ_church_great_hall.webp',
    accentColor: '#ca8a04',
  },
  {
    id: 'hp_film_13_christ_church_staircase',
    title: 'Cầu Thang Đón Học Sinh Năm Nhất (Oxford)',
    subtitle: 'Bối cảnh quay thật vòm quạt đá cổ nơi Giáo sư McGonagall chào đón tân sinh.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/13_christ_church_staircase.webp',
    accentColor: '#b45309',
  },
  {
    id: 'hp_film_14_hogwarts_castle_night',
    title: 'Lâu Đài Hogwarts Đêm Ánh Trăng Lam',
    subtitle: 'Mô hình lâu đài quay phim 1:24 lung linh ánh đèn cửa sổ dưới màn đêm xanh biếc.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/14_hogwarts_castle_night.webp',
    accentColor: '#2563eb',
  },
  {
    id: 'hp_film_15_flying_ford_anglia',
    title: 'Chiếc Xe Bay Ford Anglia Của Ông Arthur',
    subtitle: 'Đạo cụ xe xanh lam biết bay nguyên bản trong phần Phòng Chứa Bí Mật.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/15_flying_ford_anglia.webp',
    accentColor: '#0284c7',
  },
  {
    id: 'hp_film_16_giant_wizard_chess',
    title: 'Bàn Cờ Phù Thủy Khổng Lồ',
    subtitle: 'Những quân cờ Mã và Xe chạm khắc đá đồ sộ nguyên bản từ phần Hòn Đá Phù Thủy.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/16_giant_wizard_chess.webp',
    accentColor: '#78716c',
  },
  {
    id: 'hp_film_17_gryffindor_dormitory',
    title: 'Phòng Ngủ Nam Sinh Nhà Gryffindor',
    subtitle: 'Phim trường thật ký túc xá tháp Gryffindor với giường bốn trụ rèm nhung đỏ.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/17_gryffindor_dormitory.webp',
    accentColor: '#be123c',
  },
  {
    id: 'hp_film_18_hogwarts_gates_boars',
    title: 'Cổng Sắt Lâu Đài Hogwarts',
    subtitle: 'Phim trường thật đôi trụ đá lợn rừng có cánh canh giữ lối vào khuôn viên trường.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/18_hogwarts_gates_boars.webp',
    accentColor: '#475569',
  },
  {
    id: 'hp_film_19_hungarian_horntail_dragon',
    title: 'Rồng Đuôi Gai Hungary (Chiếc Cốc Lửa)',
    subtitle: 'Mô hình đầu rồng gai sắc nét nguyên bản trong bài thi đầu tiên Tam Pháp Thuật.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/19_hungarian_horntail_dragon.webp',
    accentColor: '#c2410c',
  },
  {
    id: 'hp_film_20_alnwick_castle_flying',
    title: 'Lâu Đài Alnwick — Sân Học Cưỡi Chổi',
    subtitle: 'Bối cảnh quay thật lâu đài đá cổ nơi diễn ra buổi học cưỡi chổi đầu tiên.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/20_alnwick_castle_flying.webp',
    accentColor: '#16a34a',
  },
  {
    id: 'hp_film_21_great_hall_midnight',
    title: 'Đại Sảnh Đường Ánh Sáng Đêm Xanh',
    subtitle: 'Góc nhìn dọc dãy bàn tiệc Đại Sảnh Đường dưới ánh trăng xanh huyền ảo.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/21_great_hall_midnight.webp',
    accentColor: '#3b82f6',
  },
  {
    id: 'hp_film_22_viaduct_panorama_steam',
    title: 'Toàn Cảnh Cầu Cạn Glenfinnan & Khói Tàu',
    subtitle: 'Làn khói trắng tàu tốc hành vắt ngang thung lũng xanh mướt vùng Cao Nguyên.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/22_viaduct_panorama_steam.webp',
    accentColor: '#15803d',
  },
  {
    id: 'hp_film_23_potions_cauldrons_shelves',
    title: 'Bàn Vạc Độc Dược & Ngàn Bình Cổ Ngữ',
    subtitle: 'Góc cận cảnh phim trường Hầm Độc Dược với những chiếc vạc gang đen tự khuấy.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/23_potions_cauldrons_shelves.webp',
    accentColor: '#047857',
  },
  {
    id: 'hp_film_24_sword_of_gryffindor',
    title: 'Thanh Gươm Của Godric Gryffindor',
    subtitle: 'Đạo cụ thanh gươm bạc nạm hồng ngọc nguyên bản trưng bày tại Phòng Hiệu Trưởng.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/24_sword_of_gryffindor.webp',
    accentColor: '#eab308',
  },
  {
    id: 'hp_film_25_umbridge_ministry_office',
    title: 'Văn Phòng Hồng Của Bà Umbridge',
    subtitle: 'Phim trường thật căn phòng tròn phủ sắc hồng đặc trưng tại Bộ Pháp Thuật.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/25_umbridge_ministry_office.webp',
    accentColor: '#db2777',
  },
  {
    id: 'hp_film_26_hagrid_hut_model',
    title: 'Lều Bác Hagrid & Vòng Đá Cổ',
    subtitle: 'Góc mô hình quay phim 1:24 căn lều đá ấm áp của bác Hagrid bên bìa Rừng Cấm.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/26_hagrid_hut_model.webp',
    accentColor: '#65a30d',
  },
  {
    id: 'hp_film_27_hogwarts_wooden_bridge',
    title: 'Cầu Gỗ Hogwarts Vắt Qua Hẻm Núi',
    subtitle: 'Mô hình quay phim 1:24 cây cầu gỗ có mái che nối lâu đài ra sân cỏ.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/27_hogwarts_wooden_bridge.webp',
    accentColor: '#92400e',
  },
  {
    id: 'hp_film_28_godrics_hollow_cottage',
    title: 'Ngôi Nhà Thung Lũng Godric',
    subtitle: 'Phim trường ngoài trời ngôi nhà gỗ cổ kính của gia đình Potter tại Thung Lũng Godric.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/28_godrics_hollow_cottage.webp',
    accentColor: '#9a3412',
  },
  {
    id: 'hp_film_29_cupboard_under_stairs',
    title: 'Gầm Cầu Thang Số 4 Privet Drive',
    subtitle: 'Phim trường thật căn phòng nhỏ dưới gầm cầu thang nơi mở đầu câu chuyện.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/29_cupboard_under_stairs.webp',
    accentColor: '#a16207',
  },
  {
    id: 'hp_film_30_dumbledore_owl_lectern',
    title: 'Bục Giảng Cú Vàng Đại Sảnh Đường',
    subtitle: 'Phim trường thật bục phát biểu hình chim cú vàng của thầy hiệu trưởng Dumbledore.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/30_dumbledore_owl_lectern.webp',
    accentColor: '#d97706',
  },
  {
    id: 'hp_film_31_harry_trunk_hp',
    title: 'Chiếc Rương Da Khắc Chữ "HP"',
    subtitle: 'Đạo cụ rương du hành nguyên bản đặt dưới gầm giường ký túc xá Gryffindor.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/31_harry_trunk_hp.webp',
    accentColor: '#92400e',
  },
  {
    id: 'hp_film_32_basilisk_chamber_secrets',
    title: 'Tử Xà Basilisk Trong Phòng Chứa Bí Mật',
    subtitle: 'Mô hình cơ khí đầu rắn khổng lồ nguyên bản từng xuất hiện trong phần 2.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/32_basilisk_chamber_secrets.webp',
    accentColor: '#9333ea',
  },
  {
    id: 'hp_film_33_horntail_dragon_flight',
    title: 'Rồng Đuôi Gai Sải Cánh Trên Tháp Cao',
    subtitle: 'Mô hình rồng sải cánh uy nghi trưng bày tại trường quay Leavesden.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/33_horntail_dragon_flight.webp',
    accentColor: '#ea580c',
  },
  {
    id: 'hp_film_34_hogwarts_express_plaque',
    title: 'Biểu Tượng Đầu Tàu 5972 Hogwarts Express',
    subtitle: 'Cận cảnh tấm bảng đỏ đồng Hogwarts Express 5972 nguyên bản trên mũi đầu tàu.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/34_hogwarts_express_plaque.webp',
    accentColor: '#dc2626',
  },
  {
    id: 'hp_film_35_leadenhall_diagon_arcade',
    title: 'Chợ Cổ Leadenhall — Lối Vào Quán Cái Vạc Lủng',
    subtitle: 'Bối cảnh quay thật mái vòm kính thời Victoria dẫn vào Hẻm Xéo tại London.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/35_leadenhall_diagon_arcade.webp',
    accentColor: '#b91c1c',
  },
  {
    id: 'hp_film_36_loch_shiel_black_lake',
    title: 'Hồ Đen Hogwarts (Loch Shiel, Scotland)',
    subtitle: 'Bối cảnh quay thật mặt hồ gương phản chiếu dãy núi cao nguyên hùng vĩ.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/36_loch_shiel_black_lake.webp',
    accentColor: '#0284c7',
  },
  {
    id: 'hp_film_37_gloucester_cathedral_cloister',
    title: 'Hành Lang Đá Tu Viện Gloucester',
    subtitle: 'Bối cảnh quay thật ô cửa vòm đá Gothic của hành lang lâu đài Hogwarts.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/37_gloucester_cathedral_cloister.webp',
    accentColor: '#57534e',
  },
  {
    id: 'hp_film_38_lacock_abbey_hogwarts',
    title: 'Tu Viện Cổ Lacock Abbey',
    subtitle: 'Bối cảnh quay thật khu tu viện đá cổ kính dùng làm phòng học phép thuật.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/38_lacock_abbey_hogwarts.webp',
    accentColor: '#64748b',
  },
  {
    id: 'hp_film_39_goathland_hogsmeade_station',
    title: 'Nhà Ga Làng Hogsmeade (Ga Goathland)',
    subtitle: 'Bối cảnh quay thật sân ga hơi nước nơi đón đoàn học sinh tới Hogwarts.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/39_goathland_hogsmeade_station.webp',
    accentColor: '#0f766e',
  },
  {
    id: 'hp_film_40_glencoe_highland_valley',
    title: 'Thung Lũng Cao Nguyên Glen Coe (Scotland)',
    subtitle: 'Bối cảnh quay thật thung lũng xanh thẳm bao quanh lâu đài Hogwarts.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-photos/40_glencoe_highland_valley.webp',
    accentColor: '#15803d',
  },
];

export function isArcadeSubModeLocked(stage: number): boolean {
  return Math.floor(stage) > 10;
}

export const CURRENT_ARCADE_DISCIPLINE_REV = 2;

export function createInitialPuzzleArcadeState(): PuzzleArcadeState {
  return {
    arcadeDisciplineRev: CURRENT_ARCADE_DISCIPLINE_REV,
    activeMode: 'caro',
    sudokuStage: 1,
    caroStage: 1,
    chessStage: 1,
    jigsawStage: 1,
    blockStage: 1,
    tileStage: 1,
    sudokuCleared: 0,
    caroCleared: 0,
    chessCleared: 0,
    jigsawCleared: 0,
    blockCleared: 0,
    featuredWinsCount: 0,
    restoredPaintings: [],
    totalPuzzlesSolved: 0,
    sudokuSession: null,
    caroSession: null,
    chessSession: null,
    minesSession: null,
    fishingSession: null,
    onetSession: null,
    jigsawSession: null,
  };
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

