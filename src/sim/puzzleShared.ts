// Tách tự động từ src/sim/puzzleArcadeEngine.ts (P0.5 — tách puzzle engine theo môn).
import {
  MAX_MINIGAME_STAGE,
  MilestoneBossMeta,
  getMilestoneBossMeta,
  getMinigameDifficultyTier,
  getStageStarReward,
  isMilestoneBossStage,
} from "../data/match3Levels";
import { JigsawArtStyle, PuzzleArcadeMode, PuzzleArcadeState } from "../types/game";

export {
  MAX_MINIGAME_STAGE,
  getMilestoneBossMeta,
  getMinigameDifficultyTier,
  getStageStarReward,
  isMilestoneBossStage,
};
export type { JigsawArtStyle, MilestoneBossMeta, PuzzleArcadeMode, PuzzleArcadeState };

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
  artStyle: JigsawArtStyle;
}

// 40 kiệt tác Tranh Sơn Dầu Cổ Điển × 8 Trường Phái Sơn Dầu Châu Âu (xếp xen kẽ O1..O8 × 5 vòng).
// 100% chuẩn bản dịch Lý Lan (Bông Thoa, Bằng Mã, Vong Mã, Thần Hộ Mệnh, Chậu Tưởng Ký, Cây Nhân Sâm, Cây Liễu Roi).
export const JIGSAW_PAINTINGS: JigsawPaintingDef[] = [
  // Vòng 1 (#01..#08 — O1..O8)
  {
    id: 'oil_01_twilight_hogwarts',
    title: 'Lâu Đài Hogwarts Lúc Hoàng Hôn',
    subtitle: 'Sơn dầu hoàng hôn kiểu Rembrandt soi bóng tòa lâu đài tháp nhọn trên mặt Hồ Đen và bến đèn đuốc.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/01_oil_twilight_hogwarts.webp',
    accentColor: '#d97706',
    artStyle: 'oil_twilight_castle',
  },
  {
    id: 'oil_02_candle_great_hall',
    title: 'Đại Tiệc Nến Bay Tại Đại Sảnh Đường',
    subtitle: 'Ánh nến vàng ấm thời Hoàng Kim Hà Lan tỏa xuống bốn dãy bàn tiệc gỗ sồi, cờ bốn Nhà và trần sao.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/02_oil_candle_great_hall.webp',
    accentColor: '#ca8a04',
    artStyle: 'oil_candlelight_hall',
  },
  {
    id: 'oil_03_pastoral_burrow_autumn',
    title: 'Trang Trại Hang Sóc Mùa Thu',
    subtitle: 'Phong cảnh đồng quê Anh Quốc kiểu John Constable với ngôi nhà Hang Sóc nghiêng mái, vườn táo chín và lúa mì vàng.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/03_oil_pastoral_burrow_autumn.webp',
    accentColor: '#ea580c',
    artStyle: 'oil_pastoral_valley',
  },
  {
    id: 'oil_04_nocturne_patronus_lake',
    title: 'Rừng Cấm Ánh Trăng, Thần Hộ Mệnh Hươu Bạc & Hồ Đen',
    subtitle: 'Dạ khúc sơn dầu ánh bạc nơi Thần Hộ Mệnh Hươu Bạc tỏa sáng trên bờ Hồ Đen giữa rừng thông huyền bí.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/04_oil_nocturne_patronus_lake.webp',
    accentColor: '#0284c7',
    artStyle: 'oil_nocturne_moon',
  },
  {
    id: 'oil_05_winter_hogsmeade_noel',
    title: 'Làng Tuyết Hogsmeade Đêm Giáng Sinh',
    subtitle: 'Lớp sơn dầu impasto dày dặn vẽ những mái nhà nghiêng phủ tuyết trắng và ô cửa đèn vàng ấm rực rỡ.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/05_oil_winter_hogsmeade_noel.webp',
    accentColor: '#0284c7',
    artStyle: 'oil_winter_impasto',
  },
  {
    id: 'oil_06_epic_express_viaduct',
    title: 'Tàu Tốc Hành Hogwarts Vượt Cầu Cạn Hoàng Hôn',
    subtitle: 'Bức tranh lãng mạn sử thi kiểu Turner với đầu máy hơi nước đỏ phun khói vàng rực băng qua cầu cạn cao nguyên.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/06_oil_epic_express_viaduct.webp',
    accentColor: '#dc2626',
    artStyle: 'oil_epic_romantic',
  },
  {
    id: 'oil_07_flemish_potions_dungeon',
    title: 'Hầm Độc Dược Cổ Điển & Tĩnh Vật Vạc Đồng',
    subtitle: 'Tĩnh vật bậc thầy xứ Flanders với vạc đồng bốc khói lục bảo, hàng trăm lọ thảo dược pha lê và ngọn nến nhỏ.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/07_oil_flemish_potions_dungeon.webp',
    accentColor: '#059669',
    artStyle: 'oil_flemish_stilllife',
  },
  {
    id: 'oil_08_gaslight_diagon_alley',
    title: 'Phố Cổ Hẻm Xéo Đêm Đèn Dầu',
    subtitle: 'Con phố đá cuội ẩm mưa thời Victoria rực ánh đèn dầu vàng hổ phách phản chiếu trước dãy cửa tiệm cổ.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/08_oil_gaslight_diagon_alley.webp',
    accentColor: '#7c3aed',
    artStyle: 'oil_oldtown_gaslight',
  },
  // Vòng 2 (#09..#16 — O1..O8)
  {
    id: 'oil_09_twilight_quidditch_pitch',
    title: 'Sân Đấu Quidditch Dưới Ráng Chiều Vàng',
    subtitle: 'Khán đài bốn Nhà rợp cờ phướn và ba vòng gôn đồng thau lấp lánh dưới tầng mây hoàng hôn rực rỡ.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/09_oil_twilight_quidditch_pitch.webp',
    accentColor: '#dc2626',
    artStyle: 'oil_twilight_castle',
  },
  {
    id: 'oil_10_candle_burrow_kitchen',
    title: 'Gian Bếp Ấm Áp Nhà Hang Sóc',
    subtitle: 'Lò sưởi bập bùng, bàn ăn kẻ sọc, kim đan len tự múa và đồng hồ chín kim ấm cúng nhà Weasley.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/10_oil_candle_burrow_kitchen.webp',
    accentColor: '#d97706',
    artStyle: 'oil_candlelight_hall',
  },
  {
    id: 'oil_11_pastoral_hagrid_pumpkin',
    title: 'Chòi Đá Bác Hagrid & Vườn Bí Ngô Khổng Lồ',
    subtitle: 'Căn chòi đá mái nhọn bên luống bí ngô cam rực, hàng rào gỗ mộc và bóng Bằng Mã Buckbeak dưới nắng sớm.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/11_oil_pastoral_hagrid_pumpkin.webp',
    accentColor: '#65a30d',
    artStyle: 'oil_pastoral_valley',
  },
  {
    id: 'oil_12_nocturne_boat_arrival',
    title: 'Đoàn Thuyền Đèn Bão Vượt Hồ Đen Đêm Khuya',
    subtitle: 'Những chiếc thuyền nhỏ mang ngọn đèn vàng lướt trên mặt nước xanh thẫm hướng về vách đá lâu đài.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/12_oil_nocturne_boat_arrival.webp',
    accentColor: '#2563eb',
    artStyle: 'oil_nocturne_moon',
  },
  {
    id: 'oil_13_winter_yule_ball_hall',
    title: 'Đêm Dạ Vũ Giáng Sinh Cung Băng',
    subtitle: 'Đại Sảnh Đường khoác áo pha lê tuyết, mười hai cây thông lấp lánh đèn tiên và ánh bạc lễ hội mùa đông.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/13_oil_winter_yule_ball_hall.webp',
    accentColor: '#0ea5e9',
    artStyle: 'oil_winter_impasto',
  },
  {
    id: 'oil_14_epic_horntail_tower',
    title: 'Rồng Đuôi Gai Hungary & Đỉnh Tháp Cổ',
    subtitle: 'Con rồng gai sải cánh oai vệ giữa mây bão đỏ rực và tia lửa hắt lên những ngọn tháp đá Hogwarts.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/14_oil_epic_horntail_tower.webp',
    accentColor: '#c2410c',
    artStyle: 'oil_epic_romantic',
  },
  {
    id: 'oil_15_flemish_hogwarts_library',
    title: 'Thư Viện Cổ Hogwarts & Bàn Nghiên Cứu Phép Thuật',
    subtitle: 'Chồng sách da cổ, bút lông ngỗng, đồng hồ cát đồng thau và đèn bàn thủy tinh xanh trong hành lang cổ kính.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/15_oil_flemish_hogwarts_library.webp',
    accentColor: '#a16207',
    artStyle: 'oil_flemish_stilllife',
  },
  {
    id: 'oil_16_gaslight_ollivanders_rain',
    title: 'Tiệm Đũa Phép Ollivanders Trong Mưa Đêm',
    subtitle: 'Khung cửa kính cong loang nước mưa, hàng trăm hộp đũa phép xếp cao và ánh đèn vàng dịu trong ngõ cổ.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/16_oil_gaslight_ollivanders_rain.webp',
    accentColor: '#92400e',
    artStyle: 'oil_oldtown_gaslight',
  },
  // Vòng 3 (#17..#24 — O1..O8)
  {
    id: 'oil_17_twilight_wooden_bridge',
    title: 'Cầu Gỗ Mái Che Vắt Qua Hẻm Núi Hogwarts',
    subtitle: 'Cây cầu gỗ cổ nhuộm nắng chiều hổ phách nối lâu đài đá xuống triền cỏ dốc và thung lũng sương mờ.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/17_oil_twilight_wooden_bridge.webp',
    accentColor: '#b45309',
    artStyle: 'oil_twilight_castle',
  },
  {
    id: 'oil_18_candle_gryffindor_hearth',
    title: 'Phòng Sinh Hoạt Chung Gryffindor Bên Lò Sưởi',
    subtitle: 'Ghế bành nhung đỏ, thảm dệt cổ điển và ánh lửa bập bùng sưởi ấm những đêm ôn bài trên tháp cao.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/18_oil_candle_gryffindor_hearth.webp',
    accentColor: '#b91c1c',
    artStyle: 'oil_candlelight_hall',
  },
  {
    id: 'oil_19_pastoral_herbology_glass',
    title: 'Nhà Kính Thảo Dược Học Ngập Nắng Mai',
    subtitle: 'Vòm kính phủ dây thường xuân, luống Cây Nhân Sâm xanh tươi và bình tưới đồng lấp lánh dưới tia nắng ấm.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/19_oil_pastoral_herbology_glass.webp',
    accentColor: '#16a34a',
    artStyle: 'oil_pastoral_valley',
  },
  {
    id: 'oil_20_nocturne_astronomy_tower',
    title: 'Tháp Thiên Văn Dưới Trời Sao Ngân Hà',
    subtitle: 'Đài quan sát đá cao chót vót với kính thiên văn đồng hướng lên bầu trời trăng lưỡi liềm xanh biếc.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/20_oil_nocturne_astronomy_tower.webp',
    accentColor: '#1d4ed8',
    artStyle: 'oil_nocturne_moon',
  },
  {
    id: 'oil_21_winter_godrics_hollow',
    title: 'Đêm Tuyết Bình Yên Ở Thung Lũng Godric',
    subtitle: 'Ngôi nhà gỗ cổ mái phủ tuyết dày bên hàng rào hoa tầm gửi, chuông nhà thờ và ánh đèn ấm bên cửa sổ.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/21_oil_winter_godrics_hollow.webp',
    accentColor: '#2563eb',
    artStyle: 'oil_winter_impasto',
  },
  {
    id: 'oil_22_epic_gringotts_escape',
    title: 'Rồng Trắng Vượt Mái Kính Ngân Hàng Gringotts',
    subtitle: 'Ánh sáng kịch tính xuyên qua vòm kính vỡ khi rồng bạch tạng vút lên bầu trời London cuộn mây vàng.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/22_oil_epic_gringotts_escape.webp',
    accentColor: '#b91c1c',
    artStyle: 'oil_epic_romantic',
  },
  {
    id: 'oil_23_flemish_founders_relics',
    title: 'Bảo Vật Huyền Thoại Bốn Nhà Sáng Lập',
    subtitle: 'Thanh Gươm Gryffindor nạm hồng ngọc, Vương Miện ngọc bích, mề đay lục bảo và chiếc cúp vàng trên nhung đỏ.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/23_oil_flemish_founders_relics.webp',
    accentColor: '#ca8a04',
    artStyle: 'oil_flemish_stilllife',
  },
  {
    id: 'oil_24_gaslight_honeydukes_shop',
    title: 'Tiệm Kẹo Công Tước Mật Rực Ánh Đèn Khuya',
    subtitle: 'Ô cửa kính trưng bày hũ kẹo đủ màu, Ếch Sô-cô-la và bánh vạc ấm áp tỏa sáng góc phố cổ Hogsmeade.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/24_oil_gaslight_honeydukes_shop.webp',
    accentColor: '#db2777',
    artStyle: 'oil_oldtown_gaslight',
  },
  // Vòng 4 (#25..#32 — O1..O8)
  {
    id: 'oil_25_twilight_boar_gates',
    title: 'Cổng Đá Lợn Rừng Có Cánh Lúc Chạng Vạng',
    subtitle: 'Đôi trụ đá rêu phong và cổng sắt uốn mở ra con đường dẫn về Hogwarts giữa ánh hoàng hôn đỏ thẫm.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/25_oil_twilight_boar_gates.webp',
    accentColor: '#c2410c',
    artStyle: 'oil_twilight_castle',
  },
  {
    id: 'oil_26_candle_three_broomsticks',
    title: 'Quán Ba Cây Chổi & Những Vại Bia Bơ Nóng',
    subtitle: 'Xà gỗ sồi sẫm màu, quầy gỗ đượm hơi ấm và những vại Bia Bơ sủi bọt kem dưới ánh đèn lồng đồng.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/26_oil_candle_three_broomsticks.webp',
    accentColor: '#92400e',
    artStyle: 'oil_candlelight_hall',
  },
  {
    id: 'oil_27_pastoral_ottery_pasture',
    title: 'Đồng Cỏ Ven Suối Ottery & Đàn Bông Thoa',
    subtitle: 'Thảm cỏ mướt ven suối, cầu gỗ bắc qua dòng nước trong, cối xay gió và đàn Bông Thoa tròn xoe gặm nắng.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/27_oil_pastoral_ottery_pasture.webp',
    accentColor: '#15803d',
    artStyle: 'oil_pastoral_valley',
  },
  {
    id: 'oil_28_nocturne_unicorn_glade',
    title: 'Trảng Rừng Kỳ Lân & Đàn Vong Mã Dưới Trăng',
    subtitle: 'Đôi Kỳ Lân trắng muốt và đàn Vong Mã hiền hòa bên dòng suối bạc Rừng Cấm phủ đầy đom đóm đêm.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/28_oil_nocturne_unicorn_glade.webp',
    accentColor: '#4f46e5',
    artStyle: 'oil_nocturne_moon',
  },
  {
    id: 'oil_29_winter_hogsmeade_station',
    title: 'Nhà Ga Hogsmeade Trong Màn Tuyết Rơi',
    subtitle: 'Sân ga hơi nước phủ tuyết trắng, đèn bão treo cột gỗ và làn khói ấm từ toa tàu đêm Giáng Sinh.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/29_oil_winter_hogsmeade_station.webp',
    accentColor: '#0f766e',
    artStyle: 'oil_winter_impasto',
  },
  {
    id: 'oil_30_epic_triwizard_maze',
    title: 'Mê Cung Hàng Rào & Chiếc Cúp Tam Pháp Thuật',
    subtitle: 'Bức tường thường xuân cao vút trong sương gió mở lối tới Chiếc Cúp Tam Pháp Thuật phát sáng lam ngọc.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/30_oil_epic_triwizard_maze.webp',
    accentColor: '#047857',
    artStyle: 'oil_epic_romantic',
  },
  {
    id: 'oil_31_flemish_wizard_chess',
    title: 'Bàn Cờ Phù Thủy Khổng Lồ Ánh Đuốc',
    subtitle: 'Những quân cờ chạm khắc đá cổ đứng đối đầu trên mặt bàn đá cẩm thạch đen trắng sáng rực lửa đuốc.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/31_oil_flemish_wizard_chess.webp',
    accentColor: '#78716c',
    artStyle: 'oil_flemish_stilllife',
  },
  {
    id: 'oil_32_gaslight_weasley_wheezes',
    title: 'Tiệm Giỡn Phù Thủy Nhà Weasley Về Đêm',
    subtitle: 'Mặt tiền rực sắc cam tím với ánh pháo hoa rồng nhỏ và dòng khách tấp nập trên mặt đá ướt Hẻm Xéo.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/32_oil_gaslight_weasley_wheezes.webp',
    accentColor: '#ea580c',
    artStyle: 'oil_oldtown_gaslight',
  },
  // Vòng 5 (#33..#40 — O1..O8)
  {
    id: 'oil_33_twilight_cornish_lighthouse',
    title: 'Hải Đăng Vịnh Cornish & Bến Thuyền Phép',
    subtitle: 'Ngọn hải đăng đá cổ bên ghềnh sóng vàng rực ánh chiều tà cùng thuyền buồm cập bến vùng vịnh Hang Sóc.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/33_oil_twilight_cornish_lighthouse.webp',
    accentColor: '#ea580c',
    artStyle: 'oil_twilight_castle',
  },
  {
    id: 'oil_34_candle_dumbledore_study',
    title: 'Phòng Hiệu Trưởng & Phượng Hoàng Fawkes',
    subtitle: 'Góc nghiên cứu rực ánh nến với tủ sách cổ, bàn thiên văn đồng thau, Chậu Tưởng Ký và Fawkes.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/34_oil_candle_dumbledore_study.webp',
    accentColor: '#b45309',
    artStyle: 'oil_candlelight_hall',
  },
  {
    id: 'oil_35_pastoral_highland_meadow',
    title: 'Thung Lũng Cao Nguyên & Sân Học Cưỡi Chổi',
    subtitle: 'Thành cổ đá vàng bên bãi cỏ rộng mây trắng bồng bềnh nơi diễn ra buổi học cưỡi chổi đầu tiên.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/35_oil_pastoral_highland_meadow.webp',
    accentColor: '#0f766e',
    artStyle: 'oil_pastoral_valley',
  },
  {
    id: 'oil_36_nocturne_ford_anglia_sky',
    title: 'Chiếc Xe Bay Ford Anglia Xuyên Mây Trăng',
    subtitle: 'Chiếc xe xanh lam của ông Arthur lướt qua biển mây bạc dưới vầng trăng tròn trên ngọn Cây Liễu Roi.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/36_oil_nocturne_ford_anglia_sky.webp',
    accentColor: '#0369a1',
    artStyle: 'oil_nocturne_moon',
  },
  {
    id: 'oil_37_winter_burrow_snow_hearth',
    title: 'Nhà Hang Sóc Đêm Đông Rực Ánh Lò Sưởi',
    subtitle: 'Khu vườn Hang Sóc phủ tuyết trắng tinh, ống khói tỏa làn khói trắng và ánh đèn cam ấm áp mời gọi.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/37_oil_winter_burrow_snow_hearth.webp',
    accentColor: '#d97706',
    artStyle: 'oil_winter_impasto',
  },
  {
    id: 'oil_38_epic_chamber_of_secrets',
    title: 'Hành Lang Đá Cổ Phòng Chứa Bí Mật',
    subtitle: 'Hàng cột tượng rắn đồ sộ in bóng xuống mặt nước ngầm dưới luồng sáng lục bảo huyền bí và hùng tráng.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/38_oil_epic_chamber_of_secrets.webp',
    accentColor: '#059669',
    artStyle: 'oil_epic_romantic',
  },
  {
    id: 'oil_39_flemish_sorting_hat_trunk',
    title: 'Chiếc Nón Phân Loại, Đũa Phép & Rương Hành Lý',
    subtitle: 'Tĩnh vật kinh điển với Chiếc Nón Phân Loại, rương da cổ, chồng thư sáp đỏ và chú cú tuyết đậu bên cửa sổ.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/39_oil_flemish_sorting_hat_trunk.webp',
    accentColor: '#92400e',
    artStyle: 'oil_flemish_stilllife',
  },
  {
    id: 'oil_40_gaslight_knight_bus_london',
    title: 'Xe Buýt Hiệp Sĩ Ba Tầng Đêm Sương London',
    subtitle: 'Chiếc xe buýt tím ba tầng sáng đèn chùm lướt qua quảng trường đá cuội London trong làn sương đèn dầu cổ.',
    imageUrl: '/game/trang-trai-hang-soc/paintings/jigsaw-art/40_oil_gaslight_knight_bus_london.webp',
    accentColor: '#6d28d9',
    artStyle: 'oil_oldtown_gaslight',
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

