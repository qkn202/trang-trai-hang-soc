import { HarvestFeastTierDef, QuestDef, QuestObjectiveType, TutorialStepDef } from '../types/game';

export const STORY_CHAPTER_TITLES_VI: Record<number, string> = {
  1: 'Chương 1 • Khai Hoang Tổ Ấm Hang Sóc',
  2: 'Chương 2 • Ao Ếch Xanh & Đồng Cỏ Chăn Thả',
  3: 'Chương 3 • Vườn Táo Đỏ & Nhịp Đập Làng Phép',
  4: 'Chương 4 • Rạp Lều Mùa Gặt & Ngõ Đá Hogsmeade',
  5: 'Chương 5 • Cối Xay Đồi Devon & Quán Ba Cây Chổi',
  6: 'Chương 6 • Nhà Kính Thảo Dược & Mạng Lưới Lò Sưởi Floo',
  7: 'Chương 7 • Đêm Đại Tiệc Lụa Sickle & Bìa Rừng Bác Hagrid',
  8: 'Chương 8 • Liễu Roi Cổ Thụ & Quảng Trường Đài Phun Nước',
  9: 'Chương 9 • Suối Bằng Mã, Hồ Đen & Thung Lũng Vọng Âm',
  10: 'Chương 10 • Kỳ Lân Ánh Trăng, Phượng Hoàng & Đỉnh Cao Cấp 100',
  11: 'Chương 11 • Con Đường Hẻm Xéo & Nhà Ga Hogsmeade (Cấp 101–500)',
  12: 'Chương 12 • Kho Báu Gringotts & Tháp Độc Dược (Cấp 501–1.777)',
  13: 'Chương 13 • Giải Quidditch Tứ Đại Nhà & Đỉnh Thiên Văn (Cấp 1.778–4.777)',
  14: 'Chương 14 • Đại Sảnh Đường & Đỉnh Vinh Quang 7.777 (Cấp 4.778–7.777)',
};

export const STORY_QUESTS: Omit<QuestDef, 'progress' | 'completed' | 'claimed'>[] = [
  // ==================== CHƯƠNG 1 (Lv.1–4): KHAI HOANG TỔ ẤM HANG SÓC (6 nhiệm vụ) ====================
  {
    id: 'story_0_burrow_house',
    kind: 'story',
    chapter: 1,
    giverName: 'Molly Weasley',
    giverTitle: 'Bà Chủ Gia Đình Weasley',
    giverEmoji: '🏠',
    title: 'Chương 1.1: Đặt Nền Móng Nhà Hang Sóc 6 Tầng',
    dialogue:
      'Đồi cỏ ven suối Ottery rộng thoáng quá! Con hãy dùng 1 🌟 Sao Phép Thuật đầu tiên tự chọn vị trí đẹp nhất để dựng Nhà Hang Sóc 6 Tầng làm tổ ấm nhé!',
    objectiveType: 'build_item',
    targetId: 'burrow_house_canon',
    targetAmount: 1,
    rewardSickle: 120,
    rewardXp: 60,
    rewardTimeSand: 1,
  },
  {
    id: 'story_0b_molly_bakery',
    kind: 'story',
    chapter: 1,
    giverName: 'Molly Weasley',
    giverTitle: 'Bà Chủ Gian Bếp Hang Sóc',
    giverEmoji: '🥧',
    title: 'Chương 1.2: Nhóm Lửa Lò Nướng Bánh Bà Molly',
    dialogue:
      'Chơi thắng 1 màn Khảo Thí bất kỳ để nhận thêm 🌟 Sao (Môn Đề Cử được x2 🌟 Sao!), rồi dựng Lò Nướng Bánh Táo ngay cạnh sân nhà nha con!',
    objectiveType: 'build_item',
    targetId: 'molly_apple_bakery',
    targetAmount: 1,
    rewardSickle: 140,
    rewardXp: 75,
    rewardTimeSand: 1,
  },
  {
    id: 'story_1_paths',
    kind: 'story',
    chapter: 1,
    giverName: 'Arthur Weasley',
    giverTitle: 'Chủ Trang Trại & Người Mê Đồ Muggle',
    giverEmoji: '🪨',
    title: 'Chương 1.3: Lối Mòn Đá Cuội Nối Sân Vườn',
    dialogue:
      'Hãy lát ít nhất 4 ô Đường Đá Cuội nối từ hiên nhà Hang Sóc ra lò bánh và luống hoa để cả nhà dạo bước quanh sân đỡ lấm bốt nhé!',
    objectiveType: 'place_paths',
    targetAmount: 4,
    rewardSickle: 95,
    rewardXp: 55,
    rewardTimeSand: 1,
  },
  {
    id: 'story_1b_flower_garden',
    kind: 'story',
    chapter: 1,
    giverName: 'Ginny Weasley',
    giverTitle: 'Cô Gái Yêu Hoa Đồng Nội',
    giverEmoji: '🌹',
    title: 'Chương 1.4: Luống Hoa Đồng Nội Ghép Rào Trắng',
    dialogue:
      'Con thích nhất mùi Hoa Hồng Anh và Cúc Trắng trước hiên! Hãy đặt ít nhất 2 Ô Vườn Hoa bên cạnh nhau để hàng rào gỗ tự ghép liền mạch nhé!',
    objectiveType: 'build_item',
    targetId: 'burrow_flower_garden',
    targetAmount: 2,
    rewardSickle: 150,
    rewardXp: 80,
    rewardTimeSand: 1,
  },
  {
    id: 'story_4_coop',
    kind: 'story',
    chapter: 1,
    giverName: 'Ron Weasley',
    giverTitle: 'Người Chăm Sân Vườn Hang Sóc',
    giverEmoji: '🐔',
    title: 'Chương 1.5: Đàn Gà Mái Nâu Cục Tác (Cấp 3)',
    dialogue:
      'Vượt Khảo Thí lên Cấp 3 để mở khóa bản vẽ Chuồng Gà Mái Hang Sóc và dựng ngay bên bãi cỏ lấy trứng tươi làm bánh nha!',
    objectiveType: 'build_item',
    targetId: 'burrow_chicken_coop',
    targetAmount: 1,
    rewardSickle: 180,
    rewardXp: 95,
    rewardTimeSand: 2,
  },
  {
    id: 'story_3_knitting',
    kind: 'story',
    chapter: 1,
    giverName: 'Molly Weasley',
    giverTitle: 'Bà Chủ Gian Bếp Hang Sóc',
    giverEmoji: '🧶',
    title: 'Chương 1.6: Đôi Kim Đan Phép Chữ W (Cấp 4)',
    dialogue:
      'Gió thu thung lũng bắt đầu se lạnh rồi. Đạt Cấp 4 và dựng Khung Đan Áo Len Phép Chữ W ngoài hiên để tự đan áo ấm cho tụi nhỏ nha!',
    objectiveType: 'build_item',
    targetId: 'burrow_self_knitting_loom',
    targetAmount: 1,
    rewardSickle: 210,
    rewardXp: 110,
    rewardTimeSand: 2,
  },

  // ==================== CHƯƠNG 2 (Lv.4–8): AO ẾCH XANH & ĐỒNG CỎ CHĂN THẢ (6 nhiệm vụ) ====================
  {
    id: 'story_6_reed_marsh',
    kind: 'story',
    chapter: 2,
    giverName: 'Arthur Weasley',
    giverTitle: 'Người Gác Guồng Nước Đầm Sậy',
    giverEmoji: '🐸',
    title: 'Chương 2.1: Khơi Dòng Ao Ếch & Đầm Lau Sậy (Cấp 4)',
    dialogue:
      'Đạt Cấp 4 và dùng 🌟 Sao mở khóa vùng đất Ao Ếch Xanh & Đầm Lau Sậy để dẫn dòng nước mát lành về tưới khắp thung lũng nhé!',
    objectiveType: 'unlock_zone',
    targetId: 'bia_rung_cam',
    targetAmount: 1,
    rewardSickle: 320,
    rewardXp: 160,
    rewardTimeSand: 2,
  },
  {
    id: 'story_2_pasture_merge',
    kind: 'story',
    chapter: 2,
    giverName: 'Ginny Weasley',
    giverTitle: 'Người Chăn Cừu Lông Xù & Bò Sữa',
    giverEmoji: '🐑',
    title: 'Chương 2.2: Đồng Cỏ Chăn Thả Ghép Rào Rộng',
    dialogue:
      'Hãy dựng ít nhất 2 Ô Đồng Cỏ Chăn Thả sát cạnh nhau để ghép thành bãi chăn cừu và bò sữa thênh thang giữa nắng ấm!',
    objectiveType: 'build_item',
    targetId: 'burrow_animal_pasture',
    targetAmount: 2,
    rewardSickle: 280,
    rewardXp: 145,
    rewardTimeSand: 2,
  },
  {
    id: 'story_2b_pumpkin_gnomes',
    kind: 'story',
    chapter: 2,
    giverName: 'Ron Weasley',
    giverTitle: 'Đội Trưởng Săn Yêu Tinh Vườn',
    giverEmoji: '🎃',
    title: 'Chương 2.3: Ruộng Bí Ngô & Lũ Yêu Tinh Nghịch Ngợm (Cấp 5)',
    dialogue:
      'Ở Cấp 5, dựng Vườn Bí Ngô & Yêu Tinh Đất ngay rìa hàng rào để vừa thu hoạch bí vàng vừa canh chừng mấy chú gnome lém lỉnh nhé!',
    objectiveType: 'build_item',
    targetId: 'burrow_pumpkin_gnomes',
    targetAmount: 1,
    rewardSickle: 340,
    rewardXp: 175,
    rewardTimeSand: 2,
  },
  {
    id: 'story_2c_owl_post',
    kind: 'story',
    chapter: 2,
    giverName: 'Hermione Granger',
    giverTitle: 'Điều Phối Thư Tín Thung Lũng',
    giverEmoji: '🦉',
    title: 'Chương 2.4: Trạm Bưu Tá Cú Đưa Thư Hang Sóc (Cấp 6)',
    dialogue:
      'Đạt Cấp 6 và dựng Tháp Cú Đưa Thư Hang Sóc để bé Errol và Hedwig bay đi giao bánh táo, mứt dâu mang Sickle & điểm Tiệc Mùa Gặt về nhé!',
    objectiveType: 'build_item',
    targetId: 'burrow_owl_post',
    targetAmount: 1,
    rewardSickle: 390,
    rewardXp: 195,
    rewardTimeSand: 2,
  },
  {
    id: 'story_2d_arthur_shed',
    kind: 'story',
    chapter: 2,
    giverName: 'Arthur Weasley',
    giverTitle: 'Nhà Sưu Tập Phích Cắm Muggle',
    giverEmoji: '🚗',
    title: 'Chương 2.5: Nhà Kho Xe Bay Ford Anglia (Cấp 7)',
    dialogue:
      'Tuyệt phẩm! Lên Cấp 7 dựng ngay Nhà Kho Xe Bay Ford Anglia của bố để cất bộ sưu tập phích cắm điện và vịt cao su vàng nhé!',
    objectiveType: 'build_item',
    targetId: 'arthur_ford_shed',
    targetAmount: 1,
    rewardSickle: 440,
    rewardXp: 215,
    rewardTimeSand: 2,
  },
  {
    id: 'story_2e_reed_mill',
    kind: 'story',
    chapter: 2,
    giverName: 'Arthur Weasley',
    giverTitle: 'Người Gác Guồng Nước Đầm Sậy',
    giverEmoji: '🌊',
    title: 'Chương 2.6: Guồng Nước Đầm Sậy Quay Đều (Cấp 8)',
    dialogue:
      'Đạt Cấp 8 và dựng Hồ Sen Đầm Sậy & Guồng Nước Gỗ để ngắm bánh xe nước gỗ sồi quay rì rào suốt ngày đêm bên cầu gỗ nhỏ!',
    objectiveType: 'build_item',
    targetId: 'burrow_reed_pond_mill',
    targetAmount: 1,
    rewardSickle: 490,
    rewardXp: 240,
    rewardTimeSand: 2,
  },

  // ==================== CHƯƠNG 3 (Lv.8–15): VƯỜN TÁO ĐỎ & NHỊP ĐẬP LÀNG PHÉP (6 nhiệm vụ) ====================
  {
    id: 'story_3a_pasture_zone',
    kind: 'story',
    chapter: 3,
    giverName: 'Ginny Weasley',
    giverTitle: 'Người Bạn Của Quái Lùng Nhùng & Niffler',
    giverEmoji: '🐾',
    title: 'Chương 3.1: Mở Rộng Đồng Cỏ Quái Lùng Nhùng & Niffler (Cấp 8)',
    dialogue:
      'Dùng 🌟 Sao mở khóa vùng Đồng Cỏ Gà Nâu, Quái Lùng Nhùng & Niffler để đàn thú phép có thêm sườn đồi xanh mướt dạo chơi nha!',
    objectiveType: 'unlock_zone',
    targetId: 'ho_den',
    targetAmount: 1,
    rewardSickle: 520,
    rewardXp: 255,
    rewardTimeSand: 2,
  },
  {
    id: 'story_3b_apple_orchard',
    kind: 'story',
    chapter: 3,
    giverName: 'Molly Weasley',
    giverTitle: 'Bà Chủ Gian Bếp Hang Sóc',
    giverEmoji: '🍎',
    title: 'Chương 3.2: Vườn Táo Đỏ Trĩu Quả Đồi Hang Sóc (Cấp 10)',
    dialogue:
      'Đạt Cấp 10 và trồng Vườn Táo Đỏ Cổ Thụ Hang Sóc để lúc nào gian bếp cũng ngập hương táo chín ngọt ngào nhé!',
    objectiveType: 'build_item',
    targetId: 'burrow_apple_orchard',
    targetAmount: 1,
    rewardSickle: 580,
    rewardXp: 285,
    rewardTimeSand: 2,
  },
  {
    id: 'story_3c_niffler_den',
    kind: 'story',
    chapter: 3,
    giverName: 'Rubeus Hagrid',
    giverTitle: 'Giáo Sư Chăm Sóc Sinh Vật Huyền Bí',
    giverEmoji: '🪙',
    title: 'Chương 3.3: Hang Nhím Mỏ Vịt Niffler Lấp Lánh (Cấp 11)',
    dialogue:
      'Ở Cấp 11, hãy dựng Hang Đào Kho Báu Niffler! Nhớ cho tụi nhỏ ăn đầy đủ kẻo chúng lén tha đồng vàng sáng bóng đấy nhé!',
    objectiveType: 'build_item',
    targetId: 'niffler_den',
    targetAmount: 1,
    rewardSickle: 640,
    rewardXp: 310,
    rewardTimeSand: 3,
  },
  {
    id: 'story_5_cider',
    kind: 'story',
    chapter: 3,
    giverName: 'Arthur Weasley',
    giverTitle: 'Chủ Trang Trại Hang Sóc',
    giverEmoji: '🍯',
    title: 'Chương 3.4: Hương Táo Chín & Tổ Ong Vườn Đồi (Cấp 13)',
    dialogue:
      'Đạt Cấp 13 để mở bản vẽ Máy Ép Táo & Tổ Ong Vườn Đồi — ong mật vàng sẽ bay lượn quanh thùng gỗ sồi thơm phức!',
    objectiveType: 'build_item',
    targetId: 'burrow_cider_apiary',
    targetAmount: 1,
    rewardSickle: 700,
    rewardXp: 340,
    rewardTimeSand: 3,
  },
  {
    id: 'story_7_puffskein',
    kind: 'story',
    chapter: 3,
    giverName: 'Ginny Weasley',
    giverTitle: 'Người Yêu Thú Bông Quái Lùng Nhùng',
    giverEmoji: '🌼',
    title: 'Chương 3.5: Bãi Cỏ Thoa Lông Vàng Quái Lùng Nhùng (Cấp 15)',
    dialogue:
      'Đạt Cấp 15 và dựng Đồng Cỏ Quái Lùng Nhùng Bông Xù để mấy bé thú bông tròn xoe lăn tròn sưởi nắng chiều nha!',
    objectiveType: 'build_item',
    targetId: 'burrow_puffskein_pasture',
    targetAmount: 1,
    rewardSickle: 760,
    rewardXp: 370,
    rewardTimeSand: 3,
  },
  {
    id: 'story_3f_trials_12',
    kind: 'story',
    chapter: 3,
    giverName: 'Hermione Granger',
    giverTitle: 'Thủ Lĩnh Học Thuật Khảo Thí',
    giverEmoji: '🪄',
    title: 'Chương 3.6: Chinh Phục 12 Trận Khảo Thí Pháp Thuật',
    dialogue:
      'Tích lũy 12 chiến thắng tại Gác Xép Bùa Gặt Honeydukes hoặc Đại Sảnh Khảo Thí Hogwarts để rèn giũa bản lĩnh phù thủy!',
    objectiveType: 'win_minigame',
    targetAmount: 12,
    rewardSickle: 820,
    rewardXp: 400,
    rewardTimeSand: 3,
  },

  // ==================== CHƯƠNG 4 (Lv.14–21): RẠP LỀU MÙA GẶT & NGÕ ĐÁ HOGSMEADE (6 nhiệm vụ) ====================
  {
    id: 'story_11_orchard_zone',
    kind: 'story',
    chapter: 4,
    giverName: 'Bill & Fleur Weasley',
    giverTitle: 'Ban Tổ Chức Hội Mùa Gặt',
    giverEmoji: '🎪',
    title: 'Chương 4.1: Mở Đồi Rạp Lều Lụa Trắng (Cấp 14)',
    dialogue:
      'Đạt Cấp 14 và dùng 🌟 Sao phá phong ấn Đồi Rạp Lều Lụa Trắng phía Tây Bắc cho mùa lễ hội lớn của hai ngôi làng!',
    objectiveType: 'unlock_zone',
    targetId: 'lang_tuyet',
    targetAmount: 1,
    rewardSickle: 900,
    rewardXp: 430,
    rewardTimeSand: 3,
  },
  {
    id: 'story_4b_honeydukes',
    kind: 'story',
    chapter: 4,
    giverName: 'Fred & George Weasley',
    giverTitle: 'Cặp Đôi Sành Kẹo Phép Thuật',
    giverEmoji: '🍬',
    title: 'Chương 4.2: Tiệm Kẹo Công Tước Mật Honeydukes (Cấp 17)',
    dialogue:
      'Đạt Cấp 17 và dựng Tiệm Kẹo Honeydukes mái hồng xanh rực rỡ — cổng dẫn thẳng lên Gác Xép Bùa Gặt 7.777 màn!',
    objectiveType: 'build_item',
    targetId: 'burrow_honeydukes_canon',
    targetAmount: 1,
    rewardSickle: 980,
    rewardXp: 470,
    rewardTimeSand: 3,
  },
  {
    id: 'story_9_stone_bridge',
    kind: 'story',
    chapter: 4,
    giverName: 'Hermione Granger',
    giverTitle: 'Khách Quý Mùa Hè Hang Sóc',
    giverEmoji: '🌉',
    title: 'Chương 4.3: Cây Cầu Đá Rêu Cổ Hogsmeade (Cấp 19)',
    dialogue:
      'Đạt Cấp 19 và xây Cầu Đá Rêu Cổ Hogsmeade bắc qua dòng suối bạc để nối liền Hang Sóc với khu phố cổ nhé!',
    objectiveType: 'build_item',
    targetId: 'hogsmeade_stone_bridge',
    targetAmount: 1,
    rewardSickle: 1060,
    rewardXp: 510,
    rewardTimeSand: 3,
  },
  {
    id: 'story_4d_upgrade_stars',
    kind: 'story',
    chapter: 4,
    giverName: 'Molly Weasley',
    giverTitle: 'Bà Chủ Điền Trang Trù Phú',
    giverEmoji: '⭐',
    title: 'Chương 4.4: Thăng Hạng Sao Cho 3 Công Trình',
    dialogue:
      'Nâng cấp hạng Sao cho ít nhất 3 công trình trên điền trang để tăng sản lượng vàng và sức chứa thu hoạch nha con!',
    objectiveType: 'upgrade_star',
    targetAmount: 3,
    rewardSickle: 1120,
    rewardXp: 540,
    rewardTimeSand: 3,
  },
  {
    id: 'story_15_hogsmeade_unlock',
    kind: 'story',
    chapter: 4,
    giverName: 'Bà Rosmerta',
    giverTitle: 'Chủ Quán Ba Cây Chổi Hogsmeade',
    giverEmoji: '🍺',
    title: 'Chương 4.5: Mở Ngõ Đá Cuội Hogsmeade (Cấp 21)',
    dialogue:
      'Đạt Cấp 21 và mở khóa vùng Cầu Đá Rêu & Ngõ Đá Cuội Hogsmeade để đón làn gió ấm từ những mái nhà cổ kính!',
    objectiveType: 'unlock_zone',
    targetId: 'vuon_thao_duoc',
    targetAmount: 1,
    rewardSickle: 1250,
    rewardXp: 600,
    rewardTimeSand: 4,
  },
  {
    id: 'story_4f_halloween_arch',
    kind: 'story',
    chapter: 4,
    giverName: 'Luna Lovegood',
    giverTitle: 'Nghệ Sĩ Trang Trí Đèn Bí Đỏ',
    giverEmoji: '🏮',
    title: 'Chương 4.6: Cổng Đá Đèn Bí Mùa Thu (Cấp 21)',
    dialogue:
      'Hãy dựng Cổng Chào Bí Đỏ Lễ Hội ở đầu ngõ đá để ban đêm cả con đường bừng sáng ánh nến cam huyền ảo nhé!',
    objectiveType: 'build_item',
    targetId: 'halloween_arch',
    targetAmount: 1,
    rewardSickle: 1320,
    rewardXp: 640,
    rewardTimeSand: 4,
  },

  // ==================== CHƯƠNG 5 (Lv.22–30): CỐI XAY ĐỒI DEVON & QUÁN BA CÂY CHỔI (6 nhiệm vụ) ====================
  {
    id: 'story_5a_cobble_network',
    kind: 'story',
    chapter: 5,
    giverName: 'Arthur Weasley',
    giverTitle: 'Kiến Trúc Sư Lối Dạo Đá Phiến',
    giverEmoji: '🛤️',
    title: 'Chương 5.1: Mạng Lưới 18 Ô Đường Dạo Thung Lũng',
    dialogue:
      'Lát tổng cộng 18 ô đường đi để đại gia đình Weasley, bác Hagrid và Hermione có thể thong thả tản bộ thăm từng xưởng nghề!',
    objectiveType: 'place_paths',
    targetAmount: 18,
    rewardSickle: 1420,
    rewardXp: 680,
    rewardTimeSand: 4,
  },
  {
    id: 'story_10_windmill',
    kind: 'story',
    chapter: 5,
    giverName: 'Molly Weasley',
    giverTitle: 'Bà Chủ Gian Bếp Hang Sóc',
    giverEmoji: '🌾',
    title: 'Chương 5.2: Cánh Buồm Cối Xay Gió Đồi Devon (Cấp 24)',
    dialogue:
      'Đạt Cấp 24 và dựng Cối Xay Gió Đồi Devon — bốn cánh buồm vải kem sẽ quay đều trong gió sớm xay Bột Mì Mịn thơm lừng!',
    objectiveType: 'build_item',
    targetId: 'burrow_windmill_canon',
    targetAmount: 1,
    rewardSickle: 1580,
    rewardXp: 760,
    rewardTimeSand: 4,
  },
  {
    id: 'story_5c_broomsticks',
    kind: 'story',
    chapter: 5,
    giverName: 'Bà Rosmerta',
    giverTitle: 'Chủ Quán Ba Cây Chổi Hogsmeade',
    giverEmoji: '🍻',
    title: 'Chương 5.3: Quán Ba Cây Chổi Nồng Ấm Bia Bơ (Cấp 27)',
    dialogue:
      'Đạt Cấp 27 và dựng Quán Ba Cây Chổi Hogsmeade để ủ những vại Bia Bơ Sủi Bọt ấm áp chiêu đãi khách phương xa!',
    objectiveType: 'build_item',
    targetId: 'burrow_broomsticks_canon',
    targetAmount: 1,
    rewardSickle: 1760,
    rewardXp: 850,
    rewardTimeSand: 4,
  },
  {
    id: 'story_5d_harvest_gold_5k',
    kind: 'story',
    chapter: 5,
    giverName: 'Bill Weasley',
    giverTitle: 'Cố Vấn Ngân Khố Gringotts',
    giverEmoji: '💰',
    title: 'Chương 5.4: Vụ Mùa Sung Túc 5.000 Sickle',
    dialogue:
      'Tích lũy tổng doanh thu thu hoạch nông trại & cửa hiệu đạt 5.000 Sickle để chứng minh điền trang vận hành trơn tru!',
    objectiveType: 'harvest_galleons',
    targetAmount: 5000,
    rewardSickle: 1850,
    rewardXp: 900,
    rewardTimeSand: 4,
  },
  {
    id: 'story_5e_trials_30',
    kind: 'story',
    chapter: 5,
    giverName: 'Albus Dumbledore',
    giverTitle: 'Giám Khảo Đại Sảnh Khảo Thí',
    giverEmoji: '🔮',
    title: 'Chương 5.5: Tinh Thông 30 Trận Khảo Thí Pháp Thuật',
    dialogue:
      'Hoàn thành 30 chiến thắng Khảo Thí Pháp Thuật (đừng quên thử thách các Màn Thủ Lĩnh ở cột mốc 25 và 50 nhé!).',
    objectiveType: 'win_minigame',
    targetAmount: 30,
    rewardSickle: 1980,
    rewardXp: 960,
    rewardTimeSand: 5,
  },
  {
    id: 'story_5f_greenhouse_zone',
    kind: 'story',
    chapter: 5,
    giverName: 'Giáo sư Pomona Sprout',
    giverTitle: 'Chủ Nhiệm Khoa Thảo Dược Học',
    giverEmoji: '🌱',
    title: 'Chương 5.6: Mở Khu Nhà Kính Thảo Dược Bà Sprout (Cấp 30)',
    dialogue:
      'Đạt Cấp 30 và dùng 🌟 Sao mở khóa Khu Nhà Kính Thảo Dược Bà Sprout ngập nắng ấm để ươm những giống thảo mộc quý hiếm!',
    objectiveType: 'unlock_zone',
    targetId: 'ham_gringotts',
    targetAmount: 1,
    rewardSickle: 2150,
    rewardXp: 1050,
    rewardTimeSand: 5,
  },

  // ==================== CHƯƠNG 6 (Lv.31–39): NHÀ KÍNH THẢO DƯỢC & MẠNG LƯỚI FLOO (6 nhiệm vụ) ====================
  {
    id: 'story_8_greenhouse',
    kind: 'story',
    chapter: 6,
    giverName: 'Giáo sư Pomona Sprout',
    giverTitle: 'Bậc Thầy Thảo Dược Học',
    giverEmoji: '🌿',
    title: 'Chương 6.1: Nhà Kính Thảo Dược Ngọc Lục Bảo (Cấp 31)',
    dialogue:
      'Dựng Nhà Kính Thảo Dược Ngọc Lục Bảo để chưng cất Tinh Dầu Thảo Dược và Trà Hoa Ánh Trăng hảo hạng nhé!',
    objectiveType: 'build_item',
    targetId: 'burrow_greenhouse_canon',
    targetAmount: 1,
    rewardSickle: 2300,
    rewardXp: 1120,
    rewardTimeSand: 5,
  },
  {
    id: 'story_6b_patronus_lantern',
    kind: 'story',
    chapter: 6,
    giverName: 'Remus Lupin',
    giverTitle: 'Người Giữ Ánh Đèn Bảo Hộ',
    giverEmoji: '🦌',
    title: 'Chương 6.2: Trụ Đèn Bạc Thần Hộ Mệnh (Cấp 31)',
    dialogue:
      'Dựng Trụ Đèn Thần Hộ Mệnh tỏa ánh bạc dịu êm giúp bảo vệ khu vườn thảo dược khỏi sương lạnh ban đêm nhé.',
    objectiveType: 'build_item',
    targetId: 'patronus_ward_lantern',
    targetAmount: 1,
    rewardSickle: 2420,
    rewardXp: 1180,
    rewardTimeSand: 5,
  },
  {
    id: 'story_6c_floo_gate',
    kind: 'story',
    chapter: 6,
    giverName: 'Arthur Weasley',
    giverTitle: 'Ủy Viên Mạng Lưới Bột Floo',
    giverEmoji: '🔥',
    title: 'Chương 6.3: Cổng Lò Sưởi Lửa Xanh Bột Floo (Cấp 34)',
    dialogue:
      'Đạt Cấp 34 và xây Cổng Lò Sưởi Mạng Lưới Floo để nối kết giao thông tức thời tới các vùng đất xa của thung lũng!',
    objectiveType: 'build_item',
    targetId: 'floo_fireplace_gate',
    targetAmount: 1,
    rewardSickle: 2650,
    rewardXp: 1280,
    rewardTimeSand: 5,
  },
  {
    id: 'story_6d_bowtruckle',
    kind: 'story',
    chapter: 6,
    giverName: 'Rubeus Hagrid',
    giverTitle: 'Người Trông Cây Hộ Mệnh Pickett',
    giverEmoji: '🌳',
    title: 'Chương 6.4: Gốc Cây Hộ Mệnh Bowtruckle Xanh Biếc (Cấp 37)',
    dialogue:
      'Ở Cấp 37, hãy dựng Gốc Cây Hộ Mệnh Bowtruckle để những chú vệ mộc tí hon chăm sóc từng tán cây cổ thụ nhé!',
    objectiveType: 'build_item',
    targetId: 'hagrid_bowtruckle',
    targetAmount: 1,
    rewardSickle: 2850,
    rewardXp: 1380,
    rewardTimeSand: 5,
  },
  {
    id: 'story_6e_care_creatures_10',
    kind: 'story',
    chapter: 6,
    giverName: 'Luna Lovegood',
    giverTitle: 'Người Chăm Sóc Đàn Thú Phép',
    giverEmoji: '🥕',
    title: 'Chương 6.5: Bữa Ăn Ngon Cho Sinh Vật Huyền Bí',
    dialogue:
      'Cho các sinh vật phép thuật ăn hoặc chăm sóc tổng cộng 10 lần để khu bảo tồn luôn rộn tiếng reo vui!',
    objectiveType: 'feed_creatures',
    targetAmount: 10,
    rewardSickle: 2980,
    rewardXp: 1440,
    rewardTimeSand: 5,
  },
  {
    id: 'story_6f_reach_lv40',
    kind: 'story',
    chapter: 6,
    giverName: 'Molly Weasley',
    giverTitle: 'Trưởng Ban Chuẩn Bị Tiệc Lớn',
    giverEmoji: '🕯️',
    title: 'Chương 6.6: Vươn Tới Cấp Độ 40 Chuẩn Bị Đại Tiệc',
    dialogue:
      'Chạm Cấp Độ 40 để sẵn sàng căng tấm lụa vàng rực rỡ cho đêm Đại Tiệc Mùa Gặt lớn nhất vùng Devon!',
    objectiveType: 'reach_level',
    targetAmount: 40,
    rewardSickle: 3200,
    rewardXp: 1550,
    rewardTimeSand: 6,
  },

  // ==================== CHƯƠNG 7 (Lv.40–50): ĐÊM ĐẠI TIỆC LỤA VÀNG & BÌA RỪNG HAGRID (6 nhiệm vụ) ====================
  {
    id: 'story_12_feast_marquee',
    kind: 'story',
    chapter: 7,
    giverName: 'Bill & Fleur Weasley',
    giverTitle: 'Chủ Nhân Đêm Tiệc Vườn Táo',
    giverEmoji: '🎪',
    title: 'Chương 7.1: Rạp Lều Lụa Vàng Đại Tiệc (Cấp 40)',
    dialogue:
      'Dựng Lều Đại Tiệc Lụa Vàng Nhà Weasley giữa vườn táo để tối nay cả thung lũng quây quần dưới ánh đèn lồng ấm áp nhé!',
    objectiveType: 'build_item',
    targetId: 'burrow_feast_marquee',
    targetAmount: 1,
    rewardSickle: 3450,
    rewardXp: 1680,
    rewardTimeSand: 6,
  },
  {
    id: 'story_7b_windmill_hills_zone',
    kind: 'story',
    chapter: 7,
    giverName: 'Arthur Weasley',
    giverTitle: 'Người Khai Mở Đồi Gió Lúa Mạch',
    giverEmoji: '🌾',
    title: 'Chương 7.2: Mở Đồi Cối Xay Gió & Cánh Đồng Lúa Mạch (Cấp 42)',
    dialogue:
      'Đạt Cấp 42 và mở khóa vùng Đồi Cối Xay Gió & Cánh Đồng Lúa Mạch trải rộng mênh mông ở sườn Đông!',
    objectiveType: 'unlock_zone',
    targetId: 'san_quidditch',
    targetAmount: 1,
    rewardSickle: 3750,
    rewardXp: 1820,
    rewardTimeSand: 6,
  },
  {
    id: 'story_7c_eeylops_owl',
    kind: 'story',
    chapter: 7,
    giverName: 'Hermione Granger',
    giverTitle: 'Khách Thân Thiết Tiệm Cú Eeylops',
    giverEmoji: '🦉',
    title: 'Chương 7.3: Tiệm Cú Đưa Thư Eeylops Danh Tiếng (Cấp 44)',
    dialogue:
      'Đạt Cấp 44 và dựng Tiệm Cú Eeylops để quy tụ những giống cú tuyết và cú nâu thông thái nhất thế giới phù thủy!',
    objectiveType: 'build_item',
    targetId: 'eeylops_owl_emporium',
    targetAmount: 1,
    rewardSickle: 4100,
    rewardXp: 1980,
    rewardTimeSand: 6,
  },
  {
    id: 'story_13_hagrid_hut',
    kind: 'story',
    chapter: 7,
    giverName: 'Rubeus Hagrid',
    giverTitle: 'Người Chăm Bí Ngô Khổng Lồ',
    giverEmoji: '🎃',
    title: 'Chương 7.4: Chòi Đá & Vườn Bí Ngô Bác Hagrid (Cấp 48)',
    dialogue:
      'Bác mới ươm giống bí ngô to bằng cỗ xe ngựa! Đạt Cấp 48 xây Chòi Đá & Bí Ngô Khổng Lồ Bác Hagrid để thắng giải nhất hội mùa nhé!',
    objectiveType: 'build_item',
    targetId: 'hagrid_pumpkin_hut',
    targetAmount: 1,
    rewardSickle: 4500,
    rewardXp: 2180,
    rewardTimeSand: 6,
  },
  {
    id: 'story_7e_upgrade_8_stars',
    kind: 'story',
    chapter: 7,
    giverName: 'Fred & George Weasley',
    giverTitle: 'Chuyên Gia Nâng Cấp Công Xưởng',
    giverEmoji: '🌟',
    title: 'Chương 7.5: Nâng Cấp 8 Hạng Sao Điền Trang',
    dialogue:
      'Tích lũy 8 lần thăng hạng Sao công trình để các lò bánh, khung đan và nhà kính vận hành hết công suất!',
    objectiveType: 'upgrade_star',
    targetAmount: 8,
    rewardSickle: 4800,
    rewardXp: 2320,
    rewardTimeSand: 6,
  },
  {
    id: 'story_7f_trials_65',
    kind: 'story',
    chapter: 7,
    giverName: 'Minerva McGonagall',
    giverTitle: 'Phó Hiệu Trưởng Trường Hogwarts',
    giverEmoji: '🏰',
    title: 'Chương 7.6: Đạt 65 Chiến Thắng Khảo Thí Pháp Thuật',
    dialogue:
      'Vượt mốc 65 trận thắng tại các sảnh Khảo Thí Pháp Thuật với tư duy sắc bén của một bậc thầy chiến thuật!',
    objectiveType: 'win_minigame',
    targetAmount: 65,
    rewardSickle: 5200,
    rewardXp: 2500,
    rewardTimeSand: 7,
  },

  // ==================== CHƯƠNG 8 (Lv.51–62): LIỄU ROI CỔ THỤ & ĐÀI PHUN NƯỚC MÙA MÀNG (6 nhiệm vụ) ====================
  {
    id: 'story_8a_whomping_willow',
    kind: 'story',
    chapter: 8,
    giverName: 'Ron Weasley',
    giverTitle: 'Hoa Tiêu Bất Đắc Dĩ Xe Ford Anglia',
    giverEmoji: '🚙',
    title: 'Chương 8.1: Cây Liễu Roi & Kỷ Niệm Chiếc Xe Bay (Cấp 52)',
    dialogue:
      'Ở Cấp 52, dựng Cây Liễu Roi Cổ Thụ có chiếc xe Ford Anglia xanh nằm vắt vẻo trên tán cây — kỷ niệm nhớ đời của tụi mình đấy!',
    objectiveType: 'build_item',
    targetId: 'whomping_willow',
    targetAmount: 1,
    rewardSickle: 5600,
    rewardXp: 2700,
    rewardTimeSand: 7,
  },
  {
    id: 'story_8b_elf_hut',
    kind: 'story',
    chapter: 8,
    giverName: 'Hermione Granger',
    giverTitle: 'Người Bảo Vệ Quyền Lợi Gia Tinh',
    giverEmoji: '🧹',
    title: 'Chương 8.2: Chòi Tháp Cú & Bếp Ấm Gia Tinh Tự Do (Cấp 56)',
    dialogue:
      'Đạt Cấp 56 và dựng Chòi Tháp Cú & Gia Tinh có trả lương đàng hoàng để các bạn gia tinh phụ giúp thu gom nông sản khi mình vắng nhà nhé!',
    objectiveType: 'build_item',
    targetId: 'owlery_elf_hut',
    targetAmount: 1,
    rewardSickle: 6100,
    rewardXp: 2950,
    rewardTimeSand: 7,
  },
  {
    id: 'story_8c_hagrid_forest_zone',
    kind: 'story',
    chapter: 8,
    giverName: 'Rubeus Hagrid',
    giverTitle: 'Người Giữ Chìa Khóa Rừng Phép',
    giverEmoji: '🌲',
    title: 'Chương 8.3: Mở Bìa Rừng Bác Hagrid & Suối Bằng Mã (Cấp 58)',
    dialogue:
      'Đạt Cấp 58 và dùng 🌟 Sao mở khóa vùng Bìa Rừng Bác Hagrid & Suối Bằng Mã thanh bình dưới bóng đại ngàn!',
    objectiveType: 'unlock_zone',
    targetId: 'thung_lung_rong',
    targetAmount: 1,
    rewardSickle: 6700,
    rewardXp: 3250,
    rewardTimeSand: 7,
  },
  {
    id: 'story_14_harvest_fountain',
    kind: 'story',
    chapter: 8,
    giverName: 'Albus Dumbledore',
    giverTitle: 'Khách Mời Danh Dự Hội Mùa Màng',
    giverEmoji: '⛲',
    title: 'Chương 8.4: Đài Phun Nước Hội Mùa Màng Hogsmeade (Cấp 60)',
    dialogue:
      'Không gì tuyệt vời hơn nhìn hai ngôi làng gắn kết trù phú. Đạt Cấp 60 dựng Đài Phun Nước Hội Mùa Màng làm tâm điểm lễ hội nhé!',
    objectiveType: 'build_item',
    targetId: 'hogsmeade_harvest_fountain',
    targetAmount: 1,
    rewardSickle: 7400,
    rewardXp: 3600,
    rewardTimeSand: 8,
  },
  {
    id: 'story_8e_harvest_25k',
    kind: 'story',
    chapter: 8,
    giverName: 'Molly Weasley',
    giverTitle: 'Bà Chủ Kho Đỏ Bội Thu',
    giverEmoji: '🧺',
    title: 'Chương 8.5: Cột Mốc Mùa Vàng 25.000 Sickle',
    dialogue:
      'Thu hoạch lũy kế 25.000 Sickle từ ruộng vườn, đàn vật nuôi và các xưởng thủ công của Thung Lũng Hang Sóc!',
    objectiveType: 'harvest_galleons',
    targetAmount: 25000,
    rewardSickle: 7900,
    rewardXp: 3850,
    rewardTimeSand: 8,
  },
  {
    id: 'story_8f_paths_36',
    kind: 'story',
    chapter: 8,
    giverName: 'Arthur Weasley',
    giverTitle: 'Người Nối Nhịp Cầu Đá Phép',
    giverEmoji: '🧱',
    title: 'Chương 8.6: Đại Lộ Đá Cuội 36 Ô Xuyên Thung Lũng',
    dialogue:
      'Mở rộng hệ thống đường đá và cầu gỗ đạt 36 ô để nối liền mọi phân khu từ Hang Sóc tới Bìa Rừng Bác Hagrid!',
    objectiveType: 'place_paths',
    targetAmount: 36,
    rewardSickle: 8400,
    rewardXp: 4100,
    rewardTimeSand: 8,
  },

  // ==================== CHƯƠNG 9 (Lv.65–78): SUỐI BẰNG MÃ, HỒ ĐEN & QUẢNG TRƯỜNG LỄ HỘI (6 nhiệm vụ) ====================
  {
    id: 'story_16_buckbeak',
    kind: 'story',
    chapter: 9,
    giverName: 'Luna Lovegood',
    giverTitle: 'Người Bạn Dịu Dàng Của Sinh Vật Huyền Bí',
    giverEmoji: '🦅',
    title: 'Chương 9.1: Trảng Cỏ Bằng Mã Buckbeak Bên Suối (Cấp 65)',
    dialogue:
      'Ở Cấp 65, hãy dựng Trảng Cỏ Bằng Mã Buckbeak yên bình để chú cúi chào lễ phép và sải cánh dạo mát trên đồi cỏ xanh nhé.',
    objectiveType: 'build_item',
    targetId: 'hippogriff_glade',
    targetAmount: 1,
    rewardSickle: 9200,
    rewardXp: 4600,
    rewardTimeSand: 8,
  },
  {
    id: 'story_9b_black_lake_boats',
    kind: 'story',
    chapter: 9,
    giverName: 'Rubeus Hagrid',
    giverTitle: 'Người Chèo Thuyền Đèn Lồng Năm Nhất',
    giverEmoji: '🚣',
    title: 'Chương 9.2: Bến Thuyền Đèn Lồng Mặt Hồ Bạc (Cấp 70)',
    dialogue:
      'Đạt Cấp 70 và dựng Bến Thuyền Đèn Lồng Hồ Đen để hai chiếc thuyền gỗ mang ánh nến vàng lướt êm trên làn nước biếc!',
    objectiveType: 'build_item',
    targetId: 'black_lake_boats',
    targetAmount: 1,
    rewardSickle: 10500,
    rewardXp: 5200,
    rewardTimeSand: 9,
  },
  {
    id: 'story_9c_thestral_grove',
    kind: 'story',
    chapter: 9,
    giverName: 'Luna Lovegood',
    giverTitle: 'Người Thấu Cảm Vong Mã Hiền Hòa',
    giverEmoji: '🦇',
    title: 'Chương 9.3: Rừng Thông Tĩnh Lặng Vong Mã Thestral (Cấp 75)',
    dialogue:
      'Đạt Cấp 75 và dựng Rừng Vong Mã Thestral thanh tịnh — những sinh vật trung thành có khả năng định hướng kỳ diệu nhất!',
    objectiveType: 'build_item',
    targetId: 'thestral_grove',
    targetAmount: 1,
    rewardSickle: 12000,
    rewardXp: 5900,
    rewardTimeSand: 9,
  },
  {
    id: 'story_9d_hogwarts_plaza_zone',
    kind: 'story',
    chapter: 9,
    giverName: 'Albus Dumbledore',
    giverTitle: 'Hiệu Trưởng Trường Pháp Thuật Hogwarts',
    giverEmoji: '🏯',
    title: 'Chương 9.4: Mở Quảng Trường Lễ Hội Mùa Màng Tối Thượng (Cấp 76)',
    dialogue:
      'Đạt Cấp 76 và dùng 🌟 Sao khai mở vùng đất cuối cùng — Quảng Trường Lễ Hội Mùa Màng Hogsmeade dưới chân tháp cổ!',
    objectiveType: 'unlock_zone',
    targetId: 'lau_dai_hogwarts',
    targetAmount: 1,
    rewardSickle: 14000,
    rewardXp: 6800,
    rewardTimeSand: 10,
  },
  {
    id: 'story_9e_trials_110',
    kind: 'story',
    chapter: 9,
    giverName: 'Minerva McGonagall',
    giverTitle: 'Bậc Thầy Khảo Thí & Cổ Ngữ Hogwarts',
    giverEmoji: '👑',
    title: 'Chương 9.5: Danh Hiệu Đại Kiện Tướng 110 Trận Thắng',
    dialogue:
      'Đạt 110 chiến thắng tại Gác Xép Honeydukes và Đại Sảnh Khảo Thí Hogwarts để ghi danh vào bảng vàng học thuật!',
    objectiveType: 'win_minigame',
    targetAmount: 110,
    rewardSickle: 15500,
    rewardXp: 7500,
    rewardTimeSand: 10,
  },
  {
    id: 'story_9f_reach_lv80',
    kind: 'story',
    chapter: 9,
    giverName: 'Gia Đình Weasley',
    giverTitle: 'Hội Đồng Điền Trang Danh Dự',
    giverEmoji: '🌟',
    title: 'Chương 9.6: Chạm Ngưỡng Huyền Thoại Cấp Độ 80',
    dialogue:
      'Đạt Cấp Độ 80 để bước vào chương cuối cùng — nơi Kỳ Lân, Phượng Hoàng Fawkes và Rồng Huyền Thoại hội tụ!',
    objectiveType: 'reach_level',
    targetAmount: 80,
    rewardSickle: 17500,
    rewardXp: 8500,
    rewardTimeSand: 11,
  },

  // ==================== CHƯƠNG 10 (Lv.82–100): KỲ LÂN, PHƯỢNG HOÀNG & ĐỈNH CAO CẤP 100 (6 nhiệm vụ) ====================
  {
    id: 'story_10a_unicorn_glade',
    kind: 'story',
    chapter: 10,
    giverName: 'Luna Lovegood',
    giverTitle: 'Người Gác Suối Bạc Cổ Ngữ',
    giverEmoji: '🦄',
    title: 'Chương 10.1: Thác Nước Cổ Ngữ & Suối Kỳ Lân Bạc (Cấp 82)',
    dialogue:
      'Đạt Cấp 82 và dựng Suối Bạc Kỳ Lân Ánh Trăng — thác nước khắc cổ ngữ vàng ấm soi bóng chú kỳ lân trắng thuần khiết!',
    objectiveType: 'build_item',
    targetId: 'unicorn_glade',
    targetAmount: 1,
    rewardSickle: 21000,
    rewardXp: 10000,
    rewardTimeSand: 12,
  },
  {
    id: 'story_10b_upgrade_15_stars',
    kind: 'story',
    chapter: 10,
    giverName: 'Arthur & Molly Weasley',
    giverTitle: 'Kiến Tạo Gia Điền Trang 5 Sao',
    giverEmoji: '✨',
    title: 'Chương 10.2: Tuyệt Tác Kiến Trúc 15 Lần Nâng Sao',
    dialogue:
      'Hoàn thành tổng cộng 15 lần nâng cấp hạng Sao cho các công trình để cả thung lũng lấp lánh ánh vàng thịnh vượng!',
    objectiveType: 'upgrade_star',
    targetAmount: 15,
    rewardSickle: 25000,
    rewardXp: 12000,
    rewardTimeSand: 12,
  },
  {
    id: 'story_10c_phoenix_perch',
    kind: 'story',
    chapter: 10,
    giverName: 'Albus Dumbledore',
    giverTitle: 'Người Bạn Tri Kỷ Của Fawkes',
    giverEmoji: '🔥',
    title: 'Chương 10.3: Đài Vàng Phượng Hoàng Lửa Fawkes (Cấp 89)',
    dialogue:
      'Đạt Cấp 89 và dựng Đài Đậu Phượng Hoàng Fawkes — tiếng hót chữa lành của Fawkes sẽ mang lại sinh khí ấm áp cho toàn thung lũng!',
    objectiveType: 'build_item',
    targetId: 'phoenix_perch',
    targetAmount: 1,
    rewardSickle: 32000,
    rewardXp: 15000,
    rewardTimeSand: 14,
  },
  {
    id: 'story_10d_harvest_80k',
    kind: 'story',
    chapter: 10,
    giverName: 'Bill Weasley',
    giverTitle: 'Tổng Quản Kho Báu Thung Lũng',
    giverEmoji: '🏆',
    title: 'Chương 10.4: Đại Phú Gia Nông Trang 80.000 Sickle',
    dialogue:
      'Đạt tổng doanh thu thu hoạch 80.000 Sickle để khắc tên Hang Sóc vào biên niên sử những điền trang trù phú nhất nước Anh!',
    objectiveType: 'harvest_galleons',
    targetAmount: 80000,
    rewardSickle: 42000,
    rewardXp: 18500,
    rewardTimeSand: 15,
  },
  {
    id: 'story_10e_dragon_lair',
    kind: 'story',
    chapter: 10,
    giverName: 'Charlie Weasley',
    giverTitle: 'Chuyên Gia Bảo Tồn Rồng Romania',
    giverEmoji: '🐉',
    title: 'Chương 10.5: Đỉnh Đá Khu Bảo Tồn Rồng Norbert (Cấp 96)',
    dialogue:
      'Anh Charlie từ Romania về thăm đây! Đạt Cấp 96 và dựng Khu Bảo Tồn Rồng Huyền Thoại cho bé Norbert sải cánh uy nghi nhé!',
    objectiveType: 'build_item',
    targetId: 'dragon_lair',
    targetAmount: 1,
    rewardSickle: 65000,
    rewardXp: 26000,
    rewardTimeSand: 20,
  },
  {
    id: 'story_17_hogwarts_100',
    kind: 'story',
    chapter: 10,
    giverName: 'Gia Đình Weasley & Cả Thung Lũng',
    giverTitle: 'Huân Chương Vàng Mùa Màng Phép Thuật',
    giverEmoji: '👑',
    title: 'Chương 10.6: Huyền Thoại Điền Trang Hang Sóc Cấp 100',
    dialogue:
      'Chạm mốc Cấp Độ 100 để kích hoạt Hào Quang Bội Thu Toàn Điền Trang (+50% Sản Lượng) và mở cánh cổng bước vào Kỷ Nguyên 7.777 Cấp!',
    objectiveType: 'reach_level',
    targetAmount: 100,
    rewardSickle: 200000,
    rewardXp: 0,
    rewardTimeSand: 30,
  },

  // ==================== CHƯƠNG 11 (Lv.101–500): CON ĐƯỜNG HẺM XÉO & NHÀ GA HOGSMEADE (6 nhiệm vụ) ====================
  {
    id: 'story_11a_reach_lv120',
    kind: 'story',
    chapter: 11,
    giverName: 'Harry Potter',
    giverTitle: 'Người Dẫn Đường Kỷ Nguyên Mới',
    giverEmoji: '🌟',
    title: 'Chương 11.1: Khai Mở Kỷ Nguyên Điền Trang Cấp 120',
    dialogue:
      'Chào mừng bước qua ngưỡng Cấp 100! Chạm Cấp 120 để bắt đầu chuỗi đại công trình huyền thoại nối liền Hang Sóc, Hẻm Xéo và Hogwarts nhé!',
    objectiveType: 'reach_level',
    targetAmount: 120,
    rewardSickle: 75000,
    rewardXp: 30000,
    rewardTimeSand: 8,
  },
  {
    id: 'story_11b_ollivanders',
    kind: 'story',
    chapter: 11,
    giverName: 'Cụ Garrick Ollivander',
    giverTitle: 'Bậc Thầy Chế Tác Đũa Phép từ 382 TCN',
    giverEmoji: '🪄',
    title: 'Chương 11.2: Dựng Tiệm Đũa Phép Ollivanders (Cấp 150)',
    dialogue:
      'Đũa phép luôn tự chọn chủ nhân của mình! Đạt Cấp 150 và dựng Tiệm Đũa Phép Ollivanders ánh nến ấm áp ngay giữa ngõ cổ nhé!',
    objectiveType: 'build_item',
    targetId: 'hp_ollivanders_wand_shop',
    targetAmount: 1,
    rewardSickle: 95000,
    rewardXp: 36000,
    rewardTimeSand: 10,
  },
  {
    id: 'story_11c_craft_25',
    kind: 'story',
    chapter: 11,
    giverName: 'Molly Weasley',
    giverTitle: 'Bếp Trưởng Đại Tiệc Hang Sóc',
    giverEmoji: '🥧',
    title: 'Chương 11.3: Chế Biến 25 Mẻ Đặc Sản Xưởng Phù Thủy',
    dialogue:
      'Khách phương xa tới tiệm Ollivanders đông lắm! Hãy hoàn thành 25 mẻ bánh nướng, áo len hoặc dược thảo từ các xưởng nghề Hang Sóc!',
    objectiveType: 'craft_workshop',
    targetAmount: 25,
    rewardSickle: 105000,
    rewardXp: 40000,
    rewardTimeSand: 10,
  },
  {
    id: 'story_11d_weasley_wheezes',
    kind: 'story',
    chapter: 11,
    giverName: 'Fred & George Weasley',
    giverTitle: 'Nhà Sáng Lập Tiệm Trò Đùa Pháp Thuật',
    giverEmoji: '🎆',
    title: 'Chương 11.4: Khai Trương Tiệm Trò Đùa Nhà Weasley (Cấp 300)',
    dialogue:
      'Đạt Cấp 300 và dựng Tiệm Trò Đùa Pháp Thuật Nhà Weasley với chiếc mũ chóp vàng khổng lồ — bảo đảm cả thung lũng cười vang suốt bốn mùa!',
    objectiveType: 'build_item',
    targetId: 'hp_weasleys_wizard_wheezes',
    targetAmount: 1,
    rewardSickle: 135000,
    rewardXp: 48000,
    rewardTimeSand: 12,
  },
  {
    id: 'story_11e_owl_orders_30',
    kind: 'story',
    chapter: 11,
    giverName: 'Cú Tuyết Hedwig',
    giverTitle: 'Đội Trưởng Bưu Cục Cú Đưa Thư',
    giverEmoji: '🦉',
    title: 'Chương 11.5: Giao 30 Đơn Hàng Cú Liên Thung Lũng',
    dialogue:
      'Những cánh thư đặt bánh táo, mật ong và pháo hoa bay kín bầu trời! Hãy hoàn tất 30 Đơn Hàng Cú Đưa Thư cho cư dân quanh vùng!',
    objectiveType: 'fulfill_owl_order',
    targetAmount: 30,
    rewardSickle: 145000,
    rewardXp: 52000,
    rewardTimeSand: 12,
  },
  {
    id: 'story_11f_express_station',
    kind: 'story',
    chapter: 11,
    giverName: 'Arthur Weasley',
    giverTitle: 'Tổng Công Trình Sư Đường Sắt Phép Thuật',
    giverEmoji: '🚂',
    title: 'Chương 11.6: Khánh Thành Nhà Ga Hogsmeade & Đầu Máy Đỏ Thẫm (Cấp 500)',
    dialogue:
      'Đạt Cấp 500 và dựng Nhà Ga Hogsmeade để đầu máy hơi nước đỏ thẫm Hogwarts Express kéo còi cập bến ngay giữa điền trang!',
    objectiveType: 'build_item',
    targetId: 'hp_hogwarts_express_station',
    targetAmount: 1,
    rewardSickle: 180000,
    rewardXp: 65000,
    rewardTimeSand: 15,
  },

  // ==================== CHƯƠNG 12 (Lv.501–1.777): KHO BÁU GRINGOTTS & THÁP ĐỘC DƯỢC (6 nhiệm vụ) ====================
  {
    id: 'story_12a_reach_lv777',
    kind: 'story',
    chapter: 12,
    giverName: 'Albus Dumbledore',
    giverTitle: 'Hiệu Trưởng Trường Pháp Thuật Hogwarts',
    giverEmoji: '✨',
    title: 'Chương 12.1: Kỳ Tích Thất Tinh — Chạm Mốc Cấp 777',
    dialogue:
      'Con số 777 mang quyền năng phép thuật cổ đại! Chạm Cấp 777 để nâng Hào Quang Bội Thu Toàn Điền Trang lên +65% Sản Lượng!',
    objectiveType: 'reach_level',
    targetAmount: 777,
    rewardSickle: 210000,
    rewardXp: 78000,
    rewardTimeSand: 16,
  },
  {
    id: 'story_12b_harvest_crops_120',
    kind: 'story',
    chapter: 12,
    giverName: 'Neville Longbottom',
    giverTitle: 'Giáo Sư Thảo Dược Học Kế Nhiệm',
    giverEmoji: '🌾',
    title: 'Chương 12.2: Thu Hoạch 120 Thửa Nông Sản & Hoa Quý',
    dialogue:
      'Mùa màng quanh sân ga và vườn đồi đang vào độ chín rộ! Hãy gặt 120 thửa nông sản và hoa cảnh cất vào Kho Đỏ!',
    objectiveType: 'harvest_crops',
    targetAmount: 120,
    rewardSickle: 225000,
    rewardXp: 82000,
    rewardTimeSand: 16,
  },
  {
    id: 'story_12c_gringotts',
    kind: 'story',
    chapter: 12,
    giverName: 'Bill Weasley',
    giverTitle: 'Chuyên Gia Giải Lời Nguyền Gringotts',
    giverEmoji: '🏦',
    title: 'Chương 12.3: Dựng Ngân Hàng Phù Thủy Gringotts (Cấp 1.000)',
    dialogue:
      'Đạt Cấp 1.000 và dựng Ngân Hàng Phù Thủy Gringotts cẩm thạch trắng mái vòm đồng vàng để lưu giữ gia sản huy hoàng của điền trang!',
    objectiveType: 'build_item',
    targetId: 'hp_gringotts_vault_hall',
    targetAmount: 1,
    rewardSickle: 265000,
    rewardXp: 95000,
    rewardTimeSand: 18,
  },
  {
    id: 'story_12d_minigames_250',
    kind: 'story',
    chapter: 12,
    giverName: 'Hermione Granger',
    giverTitle: 'Chủ Tịch Hội Đồng Khảo Thí Hogwarts',
    giverEmoji: '🏆',
    title: 'Chương 12.4: Chinh Phục 250 Trận Thắng Đại Sảnh Khảo Thí',
    dialogue:
      'Đạt tổng 250 chiến thắng across Bùa Gặt Honeydukes và Đại Sảnh Khảo Thí để khẳng định trí tuệ siêu việt của nhà mình!',
    objectiveType: 'win_minigame',
    targetAmount: 250,
    rewardSickle: 120000,
    rewardXp: 105000,
    rewardTimeSand: 18,
  },
  {
    id: 'story_12e_trade_40',
    kind: 'story',
    chapter: 12,
    giverName: 'Luna Lovegood',
    giverTitle: 'Chủ Bút & Chủ Phiên Chợ Sạp Ngõ',
    giverEmoji: '🧺',
    title: 'Chương 12.5: Giao Thương Sầm Uất — 40 Lượt Sạp Ngõ & Chợ Phiên',
    dialogue:
      'Hoàn thành 40 lượt bán hàng qua Sạp Ven Đường, Khách Ghé Vườn hoặc Chợ Phiên để đặc sản Hang Sóc vang danh khắp nước Anh!',
    objectiveType: 'sell_farm_trade',
    targetAmount: 40,
    rewardSickle: 295000,
    rewardXp: 112000,
    rewardTimeSand: 18,
  },
  {
    id: 'story_12f_potions_tower',
    kind: 'story',
    chapter: 12,
    giverName: 'Giáo Sư Sprout',
    giverTitle: 'Chủ Nhiệm Nhà Kính & Dược Thảo Cổ',
    giverEmoji: '🧪',
    title: 'Chương 12.6: Dựng Tháp Độc Dược Slug & Jiggers (Cấp 1.777)',
    dialogue:
      'Đạt Cấp 1.777 và dựng Tháp Độc Dược Slug & Jiggers với vạc ngọc lục bảo sôi sùng sục để chưng cất những tinh chất thượng hạng!',
    objectiveType: 'build_item',
    targetId: 'hp_potions_apothecary_tower',
    targetAmount: 1,
    rewardSickle: 350000,
    rewardXp: 135000,
    rewardTimeSand: 20,
  },

  // ==================== CHƯƠNG 13 (Lv.1.778–4.777): GIẢI QUIDDITCH TỨ ĐẠI NHÀ & ĐỈNH THIÊN VĂN (6 nhiệm vụ) ====================
  {
    id: 'story_13a_upgrade_25',
    kind: 'story',
    chapter: 13,
    giverName: 'Arthur & Molly Weasley',
    giverTitle: 'Kiến Tạo Gia Điền Trang Tinh Hoa',
    giverEmoji: '🌟',
    title: 'Chương 13.1: Tuyệt Tác Kiến Trúc — 25 Lần Nâng Sao Công Trình',
    dialogue:
      'Hoàn tất tổng cộng 25 lần nâng cấp hạng Sao cho các xưởng nghề và đại công trình để mọi mái ngói Hang Sóc đều sáng rực 5 Sao!',
    objectiveType: 'upgrade_star',
    targetAmount: 25,
    rewardSickle: 390000,
    rewardXp: 150000,
    rewardTimeSand: 20,
  },
  {
    id: 'story_13b_pastures_60',
    kind: 'story',
    chapter: 13,
    giverName: 'Ginny Weasley',
    giverTitle: 'Đội Trưởng Quidditch & Đồng Cỏ Chăn Thả',
    giverEmoji: '🥚',
    title: 'Chương 13.2: Bội Thu 60 Mẻ Trứng, Sữa & Lông Đồng Cỏ',
    dialogue:
      'Thu hoạch 60 mẻ sản vật từ đồng cỏ chăn thả để chuẩn bị đại tiệc khao quân trước giờ khai mạc giải Quidditch 4 Nhà!',
    objectiveType: 'harvest_pastures',
    targetAmount: 60,
    rewardSickle: 420000,
    rewardXp: 165000,
    rewardTimeSand: 20,
  },
  {
    id: 'story_13c_quidditch_pavilion',
    kind: 'story',
    chapter: 13,
    giverName: 'Harry & Ginny',
    giverTitle: 'Ngôi Sao Tầm Thủ & Truy Thủ Hogwarts',
    giverEmoji: '🏆',
    title: 'Chương 13.3: Dựng Khán Đài Quidditch 4 Nhà & Vòng Vàng (Cấp 2.777)',
    dialogue:
      'Đạt Cấp 2.777 (kích hoạt Hào Quang +80% Sản Lượng!) và dựng Khán Đài Quidditch 4 Nhà rợp sắc cờ ngay bên bãi cỏ thung lũng!',
    objectiveType: 'build_item',
    targetId: 'hp_quidditch_pitch_pavilion',
    targetAmount: 1,
    rewardSickle: 520000,
    rewardXp: 210000,
    rewardTimeSand: 24,
  },
  {
    id: 'story_13d_river_boat_35',
    kind: 'story',
    chapter: 13,
    giverName: 'Gia Tinh Dobby',
    giverTitle: 'Trợ Lý Chăm Chỉ Bến Tàu & Express',
    giverEmoji: '🧦',
    title: 'Chương 13.4: Chất 35 Kiện Hàng Tàu Sông & Express',
    dialogue:
      'Dobby rất vui được phụ chủ nhân! Hãy chất đủ 35 kiện hàng lên Tàu Sông hoặc Chuyến Tàu Hogwarts Express cho kịp hội mùa!',
    objectiveType: 'load_river_boat',
    targetAmount: 35,
    rewardSickle: 560000,
    rewardXp: 225000,
    rewardTimeSand: 24,
  },
  {
    id: 'story_13e_minigames_500',
    kind: 'story',
    chapter: 13,
    giverName: 'Minerva McGonagall',
    giverTitle: 'Giáo Sư Biến Hình & Trọng Tài Cúp 4 Nhà',
    giverEmoji: '👑',
    title: 'Chương 13.5: Huyền Thoại Học Thuật — 500 Trận Thắng Khảo Thí',
    dialogue:
      'Chạm mốc 500 trận thắng trên các bàn cờ khảo thí Hogwarts để ghi tên vào Sổ Vàng Vĩnh Cửu của bốn nhà!',
    objectiveType: 'win_minigame',
    targetAmount: 500,
    rewardSickle: 260000,
    rewardXp: 260000,
    rewardTimeSand: 25,
  },
  {
    id: 'story_13f_astronomy_tower',
    kind: 'story',
    chapter: 13,
    giverName: 'Luna Lovegood',
    giverTitle: 'Người Quan Sát Tinh Tú Cổ Đại',
    giverEmoji: '🌙',
    title: 'Chương 13.6: Khánh Thành Tháp Thiên Văn Hoàng Kim (Cấp 4.777)',
    dialogue:
      'Đạt Cấp 4.777 và dựng Tháp Thiên Văn vòm đồng chòm sao với kính viễn vọng vàng ròng để ngắm dải ngân hà trên bầu trời Ottery!',
    objectiveType: 'build_item',
    targetId: 'hp_astronomy_observatory_tower',
    targetAmount: 1,
    rewardSickle: 680000,
    rewardXp: 310000,
    rewardTimeSand: 28,
  },

  // ==================== CHƯƠNG 14 (Lv.4.778–7.777): ĐẠI SẢNH ĐƯỜNG & ĐỈNH VINH QUANG 7.777 (6 nhiệm vụ) ====================
  {
    id: 'story_14a_reach_lv6000',
    kind: 'story',
    chapter: 14,
    giverName: 'Albus Dumbledore',
    giverTitle: 'Hội Đồng Phù Thủy Tối Cao',
    giverEmoji: '🌟',
    title: 'Chương 14.1: Thủ Lĩnh Hội Đồng Phù Thủy — Chạm Mốc Cấp 6.000',
    dialogue:
      'Chạm ngưỡng Cấp 6.000 để bước vào chặng đăng quang cuối cùng hướng tới Lâu Đài Hogwarts Huyền Thoại Cấp 7.777!',
    objectiveType: 'reach_level',
    targetAmount: 6000,
    rewardSickle: 780000,
    rewardXp: 360000,
    rewardTimeSand: 30,
  },
  {
    id: 'story_14b_feed_creatures_80',
    kind: 'story',
    chapter: 14,
    giverName: 'Rubeus Hagrid',
    giverTitle: 'Người Giữ Khóa & Bảo Tồn Sinh Vật Huyền Bí',
    giverEmoji: '🐾',
    title: 'Chương 14.2: Chăm Sóc & Bồi Bổ 80 Lượt Đàn Thú Phép Thuật',
    dialogue:
      'Từ chú Buckbeak, Vong Mã, Kỳ Lân tới rồng Norbert đều rất mến tay chăm của con! Bồi bổ 80 lượt cho cả khu bảo tồn nhé!',
    objectiveType: 'feed_creatures',
    targetAmount: 80,
    rewardSickle: 840000,
    rewardXp: 390000,
    rewardTimeSand: 30,
  },
  {
    id: 'story_14c_plant_250',
    kind: 'story',
    chapter: 14,
    giverName: 'Neville & Giáo Sư Sprout',
    giverTitle: 'Hội Thảo Dược Học Hogwarts',
    giverEmoji: '🌱',
    title: 'Chương 14.3: Phủ Xanh 250 Luống Hoa & Nông Sản Hoàng Kim',
    dialogue:
      'Gieo trồng 250 luống hạt và hoa quý để cả thung lũng tỏa hương ngát trời đón ngày khánh thành Lâu Đài Hogwarts!',
    objectiveType: 'plant_crops',
    targetAmount: 250,
    rewardSickle: 920000,
    rewardXp: 420000,
    rewardTimeSand: 32,
  },
  {
    id: 'story_14d_harvest_250k',
    kind: 'story',
    chapter: 14,
    giverName: 'Bill & Arthur Weasley',
    giverTitle: 'Tổng Quản Ngân Khố Thung Lũng',
    giverEmoji: '🏆',
    title: 'Chương 14.4: Đại Tỷ Phú Thung Lũng — 250.000 Sickle',
    dialogue:
      'Tích lũy tổng doanh thu mùa màng & giao thương vượt mốc huyền thoại để ghi danh vào biên niên sử điền trang phép thuật!',
    objectiveType: 'harvest_galleons',
    targetAmount: 250000,
    rewardSickle: 1050000,
    rewardXp: 480000,
    rewardTimeSand: 35,
  },
  {
    id: 'story_14e_hogwarts_castle',
    kind: 'story',
    chapter: 14,
    giverName: 'Albus Dumbledore & Bốn Nhà Hogwarts',
    giverTitle: 'Kỳ Quan Tối Thượng Cấp 7.777',
    giverEmoji: '🏰',
    title: 'Chương 14.5: Dựng Đại Sảnh Đường & Lâu Đài Hogwarts (Cấp 7.777)',
    dialogue:
      'Khoảnh khắc lịch sử đã điểm! Đạt Cấp 7.777 và đặt nền móng cho Đại Sảnh Đường & Lâu Đài Hogwarts Huyền Thoại giữa thung lũng!',
    objectiveType: 'build_item',
    targetId: 'hp_hogwarts_grand_castle',
    targetAmount: 1,
    rewardSickle: 1500000,
    rewardXp: 600000,
    rewardTimeSand: 45,
  },
  {
    id: 'story_14f_legend_7777',
    kind: 'story',
    chapter: 14,
    giverName: 'Toàn Thể Gia Đình Weasley & Hogwarts',
    giverTitle: 'Vương Miện Chí Tôn Cấp 7.777',
    giverEmoji: '👑',
    title: 'Chương 14.6: Chí Tôn Huyền Thoại Điền Trang Hogwarts Cấp 7.777',
    dialogue:
      'Chúc mừng đạt Cấp 7.777 Tối Thượng — kích hoạt vĩnh viễn Hào Quang Bội Thu Cực Đại (+100% Sản Lượng Toàn Điền Trang) và nhận Kho Báu Đăng Quang!',
    objectiveType: 'reach_level',
    targetAmount: 7777,
    rewardSickle: 2500000,
    rewardXp: 0,
    rewardTimeSand: 77,
  },
];

// Giảm 5 lần phần thưởng Sickle (và mốc thu hoạch Vàng) cho các nhiệm vụ không phải mini game
for (const q of STORY_QUESTS) {
  if (q.objectiveType !== 'win_minigame') {
    q.rewardSickle = Math.max(1, Math.round(q.rewardSickle / 5));
  }
  if (q.objectiveType === 'harvest_galleons') {
    q.targetAmount = Math.max(10, Math.round(q.targetAmount / 5));
    q.title = q.title.replace(/\d+([.,]\d+)?(?=\s*(Vàng|Sickle))/i, String(q.targetAmount));
  }
}

/**
 * 30 Bậc Phần Thưởng "Đại Tiệc Mùa Gặt Hang Sóc" (100% Action-Driven, 0% Clock Exploit,
 * 0 extra 🌟 Stars để bảo toàn tuyệt đối trần kinh tế 7.150 🌟 trong 200+ giờ chơi).
 */
export const HARVEST_FEAST_TIERS: HarvestFeastTierDef[] = [
  { tier: 1, pointsRequired: 30, titleVi: 'Rổ Hạt Hoa Hồng Anh', icon: '🌹', rewardSeedCropId: 'english_rose', rewardSeedQty: 3, rewardSickle: 12 },
  { tier: 2, pointsRequired: 70, titleVi: 'Túi Sickle Khai Vụ', icon: '🪙', rewardSickle: 22, rewardXp: 35 },
  { tier: 3, pointsRequired: 120, titleVi: 'Bánh Táo Quế Nóng Hổi', icon: '🥧', rewardGoodId: 'cinnamon_apple_pie', rewardGoodQty: 2, rewardTimeSand: 1 },
  { tier: 4, pointsRequired: 180, titleVi: 'Hạt Tulip Cầu Vồng', icon: '🌷', rewardSeedCropId: 'rainbow_tulip', rewardSeedQty: 3, rewardSickle: 26 },
  { tier: 5, pointsRequired: 250, titleVi: 'Phích Cắm Muggle Mở Kho', icon: '🔌', rewardMugglePlug: 1, rewardSickle: 32 },
  { tier: 6, pointsRequired: 330, titleVi: 'Cát Xoay Thời Gian Xưởng Nghề', icon: '⏳', rewardTimeSand: 2, rewardXp: 55 },
  { tier: 7, pointsRequired: 420, titleVi: 'Hạt Chuông Xanh Rừng Sương', icon: '🔔', rewardSeedCropId: 'forest_bluebell', rewardSeedQty: 3, rewardSickle: 36 },
  { tier: 8, pointsRequired: 520, titleVi: 'Rượu Táo Mật Thung Lũng', icon: '🍎', rewardGoodId: 'honey_apple_cider', rewardGoodQty: 2, rewardSickle: 42 },
  { tier: 9, pointsRequired: 630, titleVi: 'Túi Sickle Mùa Thu', icon: '💰', rewardSickle: 52, rewardTimeSand: 2 },
  { tier: 10, pointsRequired: 750, titleVi: 'Phích Cắm Đôi Mở Rộng Kho Đỏ', icon: '🔌', rewardMugglePlug: 2, rewardSickle: 56 },
  { tier: 11, pointsRequired: 880, titleVi: 'Hạt Củ Mandrake Non', icon: '🌱', rewardSeedCropId: 'baby_mandrake', rewardSeedQty: 3, rewardXp: 80 },
  { tier: 12, pointsRequired: 1020, titleVi: 'Bó Hoa Tặng Tiệc Mùa Gặt', icon: '💐', rewardGoodId: 'floral_bouquet_gift', rewardGoodQty: 2, rewardSickle: 62 },
  { tier: 13, pointsRequired: 1170, titleVi: 'Đồng Hồ Cát Tinh Anh', icon: '⏳', rewardTimeSand: 3, rewardSickle: 64 },
  { tier: 14, pointsRequired: 1330, titleVi: 'Hạt Mẫu Đơn Hồng Phấn', icon: '🌸', rewardSeedCropId: 'blush_peony', rewardSeedQty: 3, rewardXp: 95 },
  { tier: 15, pointsRequired: 1500, titleVi: 'Bùa Phượng Hoàng Giữa Mùa', icon: '🔥', rewardPhoenixTalisman: 1, rewardSickle: 80 },
  { tier: 16, pointsRequired: 1680, titleVi: 'Vại Bia Bơ Quán Ba Cây Chổi', icon: '🍺', rewardGoodId: 'frothy_butterbeer', rewardGoodQty: 2, rewardSickle: 72 },
  { tier: 17, pointsRequired: 1870, titleVi: 'Hạt Hoa Oải Hương Khô', icon: '💜', rewardSeedCropId: 'dried_lavender', rewardSeedQty: 4, rewardTimeSand: 2 },
  { tier: 18, pointsRequired: 2070, titleVi: 'Bộ Đôi Phích Cắm Ông Arthur', icon: '🔌', rewardMugglePlug: 2, rewardSickle: 84 },
  { tier: 19, pointsRequired: 2280, titleVi: 'Kẹo Ếch Sô-cô-la Honeydukes', icon: '🐸', rewardGoodId: 'choc_frog_sweet', rewardGoodQty: 2, rewardXp: 120 },
  { tier: 20, pointsRequired: 2500, titleVi: 'Rương Vàng Đêm Lửa Trại', icon: '🏆', rewardSickle: 110, rewardTimeSand: 3 },
  { tier: 21, pointsRequired: 2730, titleVi: 'Hạt Hướng Dương Bờ Giậu', icon: '🌻', rewardSeedCropId: 'hedge_sunflower', rewardSeedQty: 4, rewardSickle: 92 },
  { tier: 22, pointsRequired: 2970, titleVi: 'Áo Len Đan Chữ W Ấm Áp', icon: '🧶', rewardGoodId: 'weasley_sweater_w', rewardGoodQty: 2, rewardXp: 140 },
  { tier: 23, pointsRequired: 3220, titleVi: 'Hạt Nấm Phát Sáng Rừng Sâu', icon: '🍄', rewardSeedCropId: 'glow_mushroom', rewardSeedQty: 4, rewardTimeSand: 3 },
  { tier: 24, pointsRequired: 3480, titleVi: 'Tinh Dầu Thảo Dược Bà Sprout', icon: '🧪', rewardGoodId: 'sprout_growth_elixir', rewardGoodQty: 2, rewardSickle: 104 },
  { tier: 25, pointsRequired: 3750, titleVi: 'Ba Phích Cắm Đại Mở Kho', icon: '🔌', rewardMugglePlug: 3, rewardSickle: 120 },
  { tier: 26, pointsRequired: 4030, titleVi: 'Hạt Hoa Ánh Trăng Huyền Ảo', icon: '🌙', rewardSeedCropId: 'moonlight_flower', rewardSeedQty: 4, rewardXp: 170 },
  { tier: 27, pointsRequired: 4320, titleVi: 'Hũ Mật Ong Hoa Ngàn Hương', icon: '🍯', rewardGoodId: 'blossom_honey_jar', rewardGoodQty: 2, rewardTimeSand: 4 },
  { tier: 28, pointsRequired: 4620, titleVi: 'Hạt Hoa Lửa Phượng Hoàng', icon: '🌺', rewardSeedCropId: 'phoenix_fireflower', rewardSeedQty: 4, rewardSickle: 144 },
  { tier: 29, pointsRequired: 4940, titleVi: 'Ngân Khố Mùa Gặt Hoàng Kim', icon: '👑', rewardSickle: 190, rewardTimeSand: 5, rewardXp: 220 },
  { tier: 30, pointsRequired: 5300, titleVi: 'Đại Lễ Tiệc Sickle & Bùa Fawkes', icon: '🔥', rewardPhoenixTalisman: 1, rewardMugglePlug: 3, rewardSickle: 240 },
];

export const GARDEN_QUEST_SLOTS = 4;
export const GARDEN_QUEST_MILESTONE_EVERY = 5;
export const GARDEN_QUEST_REROLL_COOLDOWN_MS = 120_000;

export interface GardenQuestContextOptions {
  excludeObjectives?: QuestObjectiveType[];
  hasWorkshop?: boolean;
  hasPasture?: boolean;
  hasRiverBoat?: boolean;
}

interface GardenQuestTemplate {
  objectiveType: QuestObjectiveType;
  giverName: string;
  giverTitle: string;
  giverEmoji: string;
  requires?: 'workshop' | 'pasture' | 'boat';
  build: (level: number) => {
    title: string;
    dialogue: string;
    targetAmount: number;
    sickleMult: number;
    xpMult: number;
    timeSand: number;
    farmXp: number;
  };
}

const GARDEN_QUEST_TEMPLATES: GardenQuestTemplate[] = [
  {
    objectiveType: 'plant_crops',
    giverName: 'Giáo Sư Sprout',
    giverTitle: 'Nhà Kính Thảo Dược Hogwarts',
    giverEmoji: '🌱',
    build: (lv) => {
      const amt = Math.max(3, Math.min(12, 3 + Math.floor(lv / 8)));
      return {
        title: `Gieo ${amt} luống hạt nông sản hoặc hoa cảnh`,
        dialogue: 'Gieo hạt đều tay để thửa đất luôn xanh mướt và kích hoạt Luân Canh Vàng!',
        targetAmount: amt,
        sickleMult: 0.95,
        xpMult: 1.0,
        timeSand: 0,
        farmXp: 10,
      };
    },
  },
  {
    objectiveType: 'water_crops',
    giverName: 'Neville Longbottom',
    giverTitle: 'Trợ Giảng Thảo Dược Học',
    giverEmoji: '💧',
    build: (lv) => {
      const amt = Math.max(3, Math.min(10, 3 + Math.floor(lv / 10)));
      return {
        title: `Tưới nước Aguamenti cho ${amt} thửa cây trồng`,
        dialogue: 'Nước suối mát giúp cây rút ngắn 30% giờ chín và tỏa hương thơm ngát khắp vườn!',
        targetAmount: amt,
        sickleMult: 0.9,
        xpMult: 1.0,
        timeSand: 0,
        farmXp: 10,
      };
    },
  },
  {
    objectiveType: 'harvest_crops',
    giverName: 'Molly Weasley',
    giverTitle: 'Bà Chủ Gian Bếp Hang Sóc',
    giverEmoji: '🌾',
    build: (lv) => {
      const amt = Math.max(3, Math.min(14, 3 + Math.floor(lv / 7)));
      return {
        title: `Thu hoạch ${amt} thửa nông sản & hoa chín`,
        dialogue: 'Lướt Liềm Vàng gặt mẻ lúa, bí ngô và hoa đồng nội vừa chín rộ cất vào Kho Đỏ nhé!',
        targetAmount: amt,
        sickleMult: 1.05,
        xpMult: 1.05,
        timeSand: 1,
        farmXp: 12,
      };
    },
  },
  {
    objectiveType: 'harvest_pastures',
    giverName: 'Ginny Weasley',
    giverTitle: 'Đồng Cỏ Chăn Thả Hang Sóc',
    giverEmoji: '🥚',
    requires: 'pasture',
    build: (lv) => {
      const amt = Math.max(2, Math.min(8, 2 + Math.floor(lv / 12)));
      return {
        title: `Thu hoạch ${amt} mẻ trứng, sữa hoặc len đồng cỏ`,
        dialogue: 'Đàn gà mái nâu và cừu lông xù vừa cho lứa sản vật tươi ngon lắm rồi đó!',
        targetAmount: amt,
        sickleMult: 1.15,
        xpMult: 1.15,
        timeSand: 1,
        farmXp: 12,
      };
    },
  },
  {
    objectiveType: 'feed_creatures',
    giverName: 'Rubeus Hagrid',
    giverTitle: 'Người Chăm Sóc Sinh Vật Huyền Bí',
    giverEmoji: '🐾',
    requires: 'pasture',
    build: (lv) => {
      const amt = Math.max(2, Math.min(6, 2 + Math.floor(lv / 18)));
      return {
        title: `Cho thú đồng cỏ & sinh vật phép ăn ${amt} lần`,
        dialogue: 'Bồi bổ khẩu phần tươi cho đàn thú để chúng lớn nhanh hơn và vui vẻ khắp thung lũng!',
        targetAmount: amt,
        sickleMult: 1.0,
        xpMult: 1.05,
        timeSand: 0,
        farmXp: 10,
      };
    },
  },
  {
    objectiveType: 'craft_workshop',
    giverName: 'Molly Weasley',
    giverTitle: 'Lò Bánh & Xưởng Nghề Hang Sóc',
    giverEmoji: '🥧',
    requires: 'workshop',
    build: (lv) => {
      const amt = Math.max(2, Math.min(7, 2 + Math.floor(lv / 14)));
      return {
        title: `Chế biến ${amt} mẻ bánh, đặc sản hoặc dược thảo`,
        dialogue: 'Lên khay nướng bánh táo, đan áo len hoặc ủ thuốc trong Vạc Phép cho gian bếp thơm lừng!',
        targetAmount: amt,
        sickleMult: 1.2,
        xpMult: 1.2,
        timeSand: 1,
        farmXp: 14,
      };
    },
  },
  {
    objectiveType: 'fulfill_owl_order',
    giverName: 'Cú Tuyết Hedwig',
    giverTitle: 'Bưu Cục Cú Đưa Thư Hang Sóc',
    giverEmoji: '🦉',
    build: (lv) => {
      const amt = Math.max(1, Math.min(5, 1 + Math.floor(lv / 16)));
      return {
        title: `Giao thành công ${amt} Đơn Hàng Cú Đưa Thư`,
        dialogue: 'Bạn bè quanh thung lũng đang mong từng gói bánh ấm và bó hoa tươi từ vườn nhà mình!',
        targetAmount: amt,
        sickleMult: 1.25,
        xpMult: 1.25,
        timeSand: 1,
        farmXp: 14,
      };
    },
  },
  {
    objectiveType: 'sell_farm_trade',
    giverName: 'Luna Lovegood',
    giverTitle: 'Phiên Chợ Sạp Đầu Ngõ',
    giverEmoji: '🧺',
    build: (lv) => {
      const amt = Math.max(2, Math.min(6, 2 + Math.floor(lv / 15)));
      return {
        title: `Hoàn thành ${amt} lượt bán Sạp Ngõ, Khách Vườn hoặc Chợ Phiên`,
        dialogue: 'Bày nông sản tươi ra Sạp Đầu Ngõ (từ 15 Sickle/lô) hoặc tiếp Khách Ghé Cổng để xoay vòng Kho Đỏ!',
        targetAmount: amt,
        sickleMult: 1.1,
        xpMult: 1.1,
        timeSand: 0,
        farmXp: 12,
      };
    },
  },
  {
    objectiveType: 'load_river_boat',
    giverName: 'Arthur Weasley',
    giverTitle: 'Bến Tàu Sông & Hội Chợ Mùa Gặt',
    giverEmoji: '🚂',
    requires: 'boat',
    build: (lv) => {
      const amt = Math.max(2, Math.min(6, 2 + Math.floor(lv / 18)));
      return {
        title: `Đóng ${amt} kiện Tàu Sông hoặc Giỏ Hội Chợ`,
        dialogue: 'Chất nông sản lên kiện tàu hoặc giỏ ruy-băng để kịp chuyến xuất bến sớm nhận thưởng thêm!',
        targetAmount: amt,
        sickleMult: 1.25,
        xpMult: 1.25,
        timeSand: 1,
        farmXp: 14,
      };
    },
  },
  {
    objectiveType: 'harvest_galleons',
    giverName: 'Bà Rosmerta',
    giverTitle: 'Thương Hội Làng Hogsmeade',
    giverEmoji: '🪙',
    build: (lv) => {
      const scale = Math.max(1, Math.floor(1 + lv * 0.45));
      const amt = Math.max(18, Math.round((75 + scale * 32) / 4));
      return {
        title: `Thu gom ${amt} Sickle từ mùa màng & giao thương`,
        dialogue: 'Thu hoạch ruộng, bán Sạp Đầu Ngõ và giao Đơn Cú để ngân quỹ trang trại thêm rủng rỉnh!',
        targetAmount: amt,
        sickleMult: 1.0,
        xpMult: 1.05,
        timeSand: 0,
        farmXp: 10,
      };
    },
  },
  {
    objectiveType: 'plant_crops',
    giverName: 'Ginny Weasley',
    giverTitle: 'Vườn Hoa Đồng Nội Hang Sóc',
    giverEmoji: '🌹',
    build: (lv) => {
      const amt = Math.max(4, Math.min(14, 4 + Math.floor(lv / 7)));
      return {
        title: `Phủ xanh ${amt} luống hoa & nông sản mùa mới`,
        dialogue: 'Mỗi thửa đất mới gieo hạt đều làm cả thung lũng Hang Sóc thêm rực rỡ sắc màu!',
        targetAmount: amt,
        sickleMult: 1.05,
        xpMult: 1.1,
        timeSand: 1,
        farmXp: 12,
      };
    },
  },
  {
    objectiveType: 'harvest_crops',
    giverName: 'Ron Weasley',
    giverTitle: 'Mùa Gặt Đồi Ottery',
    giverEmoji: '🎃',
    build: (lv) => {
      const amt = Math.max(5, Math.min(16, 5 + Math.floor(lv / 6)));
      return {
        title: `Gặt trọn ${amt} mẻ nông sản cho Kho Đỏ`,
        dialogue: 'Kho Đỏ đầy ắp lúa mì, bí ngô và dâu tây thì đơn Cú nào tới cũng giao trong chớp mắt!',
        targetAmount: amt,
        sickleMult: 1.15,
        xpMult: 1.15,
        timeSand: 1,
        farmXp: 14,
      };
    },
  },
  {
    objectiveType: 'place_paths',
    giverName: 'Arthur Weasley',
    giverTitle: 'Lối Dạo Đá Cuội Hang Sóc',
    giverEmoji: '🪨',
    build: () => ({
      title: 'Lát thêm 3 ô đường dạo quanh sân vườn',
      dialogue: 'Lát thêm vài phiến đá nhỏ nối các thửa ruộng để dạo vườn sáng sớm thật êm chân!',
      targetAmount: 3,
      sickleMult: 0.85,
      xpMult: 0.9,
      timeSand: 0,
      farmXp: 8,
    }),
  },
  {
    objectiveType: 'water_crops',
    giverName: 'Gia Tinh Dobby',
    giverTitle: 'Trợ Lý Chăm Vườn Hang Sóc',
    giverEmoji: '🧦',
    build: (lv) => {
      const eff = effectiveQuestScaleLevel(lv);
      const amt = Math.max(4, Math.min(12, 4 + Math.floor(eff / 12)));
      return {
        title: `Phụ Dobby tưới phép Aguamenti ${amt} luống cây`,
        dialogue: 'Dobby vừa gánh nước suối Ottery về — cùng tưới mát các luống hoa để cây chín nhanh hơn nhé!',
        targetAmount: amt,
        sickleMult: 1.0,
        xpMult: 1.05,
        timeSand: 1,
        farmXp: 12,
      };
    },
  },
  {
    objectiveType: 'craft_workshop',
    giverName: 'Fred & George Weasley',
    giverTitle: 'Xưởng Pháo Hoa & Kẹo Phép Thuật',
    giverEmoji: '🎆',
    requires: 'workshop',
    build: (lv) => {
      const eff = effectiveQuestScaleLevel(lv);
      const amt = Math.max(2, Math.min(8, 2 + Math.floor(eff / 16)));
      return {
        title: `Lên lò ${amt} mẻ bánh ngọt, kẹo ếch hoặc đặc sản`,
        dialogue: 'Tiệm Trò Đùa đang đặt hàng mẻ kẹo và bánh nóng hổi để khai trương rộn ràng cuối tuần này!',
        targetAmount: amt,
        sickleMult: 1.22,
        xpMult: 1.22,
        timeSand: 1,
        farmXp: 15,
      };
    },
  },
  {
    objectiveType: 'fulfill_owl_order',
    giverName: 'Harry Potter',
    giverTitle: 'Đơn Cú Khẩn Từ Hogsmeade',
    giverEmoji: '🦉',
    build: (lv) => {
      const eff = effectiveQuestScaleLevel(lv);
      const amt = Math.max(2, Math.min(6, 2 + Math.floor(eff / 20)));
      return {
        title: `Giao trọn ${amt} Đơn Cú cho bạn bè Hogsmeade`,
        dialogue: 'Hedwig vừa mang về mấy phong thư đặt đặc sản Hang Sóc, mình cùng đóng gói gửi đi thật nhanh nhé!',
        targetAmount: amt,
        sickleMult: 1.28,
        xpMult: 1.25,
        timeSand: 1,
        farmXp: 16,
      };
    },
  },
  {
    objectiveType: 'harvest_pastures',
    giverName: 'Hermione Granger',
    giverTitle: 'Sổ Ghi Chép Chăn Nuôi & Thảo Dược',
    giverEmoji: '🥚',
    requires: 'pasture',
    build: (lv) => {
      const eff = effectiveQuestScaleLevel(lv);
      const amt = Math.max(2, Math.min(9, 2 + Math.floor(eff / 14)));
      return {
        title: `Thu gom ${amt} mẻ sản vật đồng cỏ tươi mới`,
        dialogue: 'Mình đang ghi chép năng suất chuồng gà, cừu và bò sữa để tối ưu công thức bánh của bác Molly!',
        targetAmount: amt,
        sickleMult: 1.18,
        xpMult: 1.18,
        timeSand: 1,
        farmXp: 14,
      };
    },
  },
  {
    objectiveType: 'load_river_boat',
    giverName: 'Bill Weasley',
    giverTitle: 'Chuyến Tàu Hogwarts Express',
    giverEmoji: '🚂',
    requires: 'boat',
    build: (lv) => {
      const eff = effectiveQuestScaleLevel(lv);
      const amt = Math.max(2, Math.min(7, 2 + Math.floor(eff / 18)));
      return {
        title: `Chất đầy ${amt} kiện hàng lên Tàu Sông / Express`,
        dialogue: 'Đoàn tàu đỏ thẫm chuẩn bị kéo còi rời ga — chất gọn các kiện hàng để nhận thưởng tốc hành!',
        targetAmount: amt,
        sickleMult: 1.3,
        xpMult: 1.28,
        timeSand: 1,
        farmXp: 16,
      };
    },
  },
  {
    objectiveType: 'sell_farm_trade',
    giverName: 'Neville Longbottom',
    giverTitle: 'Phiên Chợ Hoa & Thảo Dược Thung Lũng',
    giverEmoji: '🧺',
    build: (lv) => {
      const eff = effectiveQuestScaleLevel(lv);
      const amt = Math.max(2, Math.min(7, 2 + Math.floor(eff / 16)));
      return {
        title: `Chốt ${amt} đơn bán nông sản & hoa tại Sạp Ngõ`,
        dialogue: 'Hoa đồng nội và củ Mandrake non hôm nay rất được săn đón ở Sạp Ven Đường đó!',
        targetAmount: amt,
        sickleMult: 1.15,
        xpMult: 1.15,
        timeSand: 0,
        farmXp: 13,
      };
    },
  },
];

/**
 * Giữ nguyên 100% tỷ lệ Cấp 1–100, đồng thời nén căn bậc hai êm ái ở Cấp 101–7.777
 * để nhiệm vụ Vườn / Đơn Cú / Hàng Ngày luôn vừa sức và có thưởng cân đối.
 */
export function effectiveQuestScaleLevel(level: number): number {
  const safe = Math.max(1, Math.floor(level || 1));
  if (safe <= 100) return safe;
  return 100 + Math.round(Math.sqrt(safe - 100) * 3.2);
}

export function createGardenQuest(
  level: number,
  seedIdx: number,
  options?: GardenQuestContextOptions
): QuestDef {
  const safeSeed = Math.max(0, Math.floor(seedIdx));
  const effLevel = effectiveQuestScaleLevel(level);
  const exclude = new Set<QuestObjectiveType>(options?.excludeObjectives ?? []);
  const eligible = GARDEN_QUEST_TEMPLATES.filter((t) => {
    if (t.requires === 'workshop' && options?.hasWorkshop === false) return false;
    if (t.requires === 'pasture' && options?.hasPasture === false) return false;
    if (t.requires === 'boat' && options?.hasRiverBoat === false) return false;
    return true;
  });
  const preferred = eligible.filter((t) => !exclude.has(t.objectiveType));
  const pool = preferred.length > 0 ? preferred : eligible.length > 0 ? eligible : GARDEN_QUEST_TEMPLATES;
  const tpl = pool[safeSeed % pool.length];
  const spec = tpl.build(effLevel);
  const baseSickle = Math.max(8, Math.round((45 + effLevel * 16 + Math.pow(effLevel, 1.25) * 3) / 5));
  const baseXp = Math.round(24 + effLevel * 12 + Math.pow(effLevel, 1.3) * 2.6);
  return {
    id: `garden_${Date.now()}_${safeSeed}`,
    kind: 'garden',
    giverName: tpl.giverName,
    giverTitle: tpl.giverTitle,
    giverEmoji: tpl.giverEmoji,
    title: spec.title,
    dialogue: spec.dialogue,
    objectiveType: tpl.objectiveType,
    targetAmount: spec.targetAmount,
    progress: 0,
    rewardSickle: Math.max(6, Math.round(baseSickle * spec.sickleMult)),
    rewardXp: Math.max(15, Math.round(baseXp * spec.xpMult)),
    rewardTimeSand: spec.timeSand,
    rewardFarmXp: spec.farmXp,
    completed: false,
    claimed: false,
  };
}

export function createInitialGardenQuests(
  level: number,
  options?: Omit<GardenQuestContextOptions, 'excludeObjectives'>,
  startSeed = 0
): QuestDef[] {
  const out: QuestDef[] = [];
  const used: QuestObjectiveType[] = [];
  for (let i = 0; i < GARDEN_QUEST_SLOTS; i++) {
    const q = createGardenQuest(level, startSeed + i, {
      ...options,
      excludeObjectives: used,
    });
    out.push(q);
    used.push(q.objectiveType);
  }
  return out;
}

const OWL_GIVERS = [
  { name: 'Hedwig Đưa Thư', title: 'Đơn Hàng Cú Tuyết', emoji: '🦉' },
  { name: 'Hermione Granger', title: 'Thư Từ Thư Viện Hogsmeade', emoji: '📚' },
  { name: 'Luna Lovegood', title: 'Đặt Quà Buổi Trà Chiều', emoji: '🌼' },
  { name: 'Rubeus Hagrid', title: 'Chòi Đá Bìa Rừng', emoji: '🎃' },
  { name: 'Bà Rosmerta', title: 'Quán Ba Cây Chổi', emoji: '🍺' },
];

export function createOwlOrderQuest(
  level: number,
  seedIdx: number,
  options?: { canFeedCreatures?: boolean; canUpgradeStar?: boolean }
): QuestDef {
  const effLevel = effectiveQuestScaleLevel(level);
  const giver = OWL_GIVERS[seedIdx % OWL_GIVERS.length];
  const scale = Math.max(1, Math.floor(1 + effLevel * 0.45));
  const rewardG = Math.round(45 + effLevel * 22 + Math.pow(effLevel, 1.35) * 4);
  const farmRewardG = Math.max(1, Math.round(rewardG / 5));
  const rewardXp = Math.round(28 + effLevel * 15 + Math.pow(effLevel, 1.38) * 3.5);
  const templateIdx = seedIdx % 10;

  if (templateIdx === 4 || templateIdx === 9) {
    const pick = [
      {
        targetId: 'caro',
        giverName: 'Ron Weasley',
        giverTitle: 'Đội Dò Bãi Đá Cổ Hang Sóc',
        giverEmoji: '🧨',
        title: 'Thắng 1 màn Dò Mìn Phép Thuật',
        dialogue: 'Ngồi xuống uống tách ca-cao nóng và giúp mình dò sạch bãi mìn phép thuật nhé!',
      },
      {
        targetId: 'sudoku',
        giverName: 'Hermione Granger',
        giverTitle: 'Lớp Số Học Huyền Bí Hogwarts',
        giverEmoji: '🔢',
        title: 'Giải hoàn chỉnh 1 bảng Số Học Huyền Bí',
        dialogue: 'Mình vừa chép lại bảng Số Học Huyền Bí 9×9 này, bồ thử suy luận điền đủ các con số từ 1 đến 9 xem!',
      },
      {
        targetId: 'chess',
        giverName: 'Rubeus Hagrid',
        giverTitle: 'Đội Săn Cá Hồ Đen Hogwarts',
        giverEmoji: '🎯',
        title: 'Chiến thắng 1 màn Bắn Cá Hồ Đen',
        dialogue: 'Đàn cá phép dưới Hồ Đen đang bơi tấp nập lắm, cầm đại bác ngọc trai săn 1 mẻ lớn nhé!',
      },
    ][(seedIdx >>> 1) % 3];
    return {
      id: `owl_${Date.now()}_${seedIdx}`,
      kind: 'owl_order',
      giverName: pick.giverName,
      giverTitle: pick.giverTitle,
      giverEmoji: pick.giverEmoji,
      title: pick.title,
      dialogue: pick.dialogue,
      objectiveType: 'win_minigame',
      targetId: pick.targetId,
      targetAmount: 1,
      progress: 0,
      rewardSickle: Math.round(rewardG * 1.3),
      rewardXp: Math.round(rewardXp * 1.35),
      rewardTimeSand: 1,
      completed: false,
      claimed: false,
    };
  }

  if (templateIdx === 5) {
    const amt = Math.max(3, Math.min(12, 3 + Math.floor(level / 8)));
    return {
      id: `owl_${Date.now()}_${seedIdx}`,
      kind: 'owl_order',
      giverName: 'Giáo Sư Sprout',
      giverTitle: 'Nhà Kính Thảo Dược',
      giverEmoji: '🌾',
      title: `Thu hoạch ${amt} thửa nông sản & hoa chín`,
      dialogue: 'Gặt những luống cây chín vàng trên đồi Hang Sóc để dự trữ đầy Kho Đỏ nhé!',
      objectiveType: 'harvest_crops',
      targetAmount: amt,
      progress: 0,
      rewardSickle: Math.max(1, Math.round(farmRewardG * 1.1)),
      rewardXp,
      rewardTimeSand: 1,
      completed: false,
      claimed: false,
    };
  }

  if (templateIdx === 6) {
    const amt = Math.max(3, Math.min(10, 3 + Math.floor(level / 9)));
    return {
      id: `owl_${Date.now()}_${seedIdx}`,
      kind: 'owl_order',
      giverName: 'Neville Longbottom',
      giverTitle: 'Sổ Tay Gieo Trồng',
      giverEmoji: '🌱',
      title: `Gieo hạt & chăm ${amt} thửa đất mới`,
      dialogue: 'Giữ cho từng ô ruộng quanh sân lúc nào cũng đâm chồi nảy lộc nha!',
      objectiveType: 'plant_crops',
      targetAmount: amt,
      progress: 0,
      rewardSickle: farmRewardG,
      rewardXp,
      rewardTimeSand: 0,
      completed: false,
      claimed: false,
    };
  }

  if (templateIdx === 7) {
    const amt = Math.max(1, Math.min(4, 1 + Math.floor(level / 16)));
    return {
      id: `owl_${Date.now()}_${seedIdx}`,
      kind: 'owl_order',
      giverName: giver.name,
      giverTitle: giver.title,
      giverEmoji: '🦉',
      title: `Giao ${amt} Đơn Hàng Cú Đưa Thư`,
      dialogue: 'Các cú đưa thư đang chờ nhận gói nông sản tươi để bay khắp thung lũng!',
      objectiveType: 'fulfill_owl_order',
      targetAmount: amt,
      progress: 0,
      rewardSickle: Math.max(1, Math.round(farmRewardG * 1.2)),
      rewardXp: Math.round(rewardXp * 1.15),
      rewardTimeSand: 1,
      completed: false,
      claimed: false,
    };
  }

  if (templateIdx === 8) {
    const amt = Math.max(2, Math.min(6, 2 + Math.floor(level / 12)));
    return {
      id: `owl_${Date.now()}_${seedIdx}`,
      kind: 'owl_order',
      giverName: 'Ginny Weasley',
      giverTitle: 'Đồng Cỏ & Sạp Đầu Ngõ',
      giverEmoji: '🧺',
      title: `Bán ${amt} lượt nông sản qua Sạp Ngõ hoặc Khách Vườn`,
      dialogue: 'Khách ghé cổng và hàng xóm rất mê nông sản mới hái từ vườn Hang Sóc!',
      objectiveType: 'sell_farm_trade',
      targetAmount: amt,
      progress: 0,
      rewardSickle: Math.max(1, Math.round(farmRewardG * 1.1)),
      rewardXp,
      rewardTimeSand: 1,
      completed: false,
      claimed: false,
    };
  }

  if (templateIdx === 0) {
    const amt = Math.max(5, Math.round((60 + scale * 35) / 5));
    return {
      id: `owl_${Date.now()}_${seedIdx}`,
      kind: 'owl_order',
      giverName: giver.name,
      giverTitle: giver.title,
      giverEmoji: giver.emoji,
      title: `Thu hoạch nông sản đạt ${amt} Sickle`,
      dialogue: 'Lướt chuột qua các bong bóng bánh táo, áo len và nông sản chín để gom doanh thu nhé!',
      objectiveType: 'harvest_galleons',
      targetAmount: amt,
      progress: 0,
      rewardSickle: farmRewardG,
      rewardXp,
      rewardTimeSand: seedIdx % 3 === 0 ? 1 : 0,
      completed: false,
      claimed: false,
    };
  }
  if (templateIdx === 1) {
    const amt = Math.max(2, Math.min(16, 2 + Math.floor(level / 8)));
    return {
      id: `owl_${Date.now()}_${seedIdx}`,
      kind: 'owl_order',
      giverName: giver.name,
      giverTitle: giver.title,
      giverEmoji: giver.emoji,
      title: `Đãi khách ${amt} phần Bánh Táo & Bia Bơ Ấm`,
      dialogue: 'Hàng xóm ghé chơi Hang Sóc đang mong thưởng thức bánh nướng và bia bơ thơm lừng!',
      objectiveType: 'serve_butterbeer',
      targetAmount: amt,
      progress: 0,
      rewardSickle: farmRewardG,
      rewardXp,
      rewardTimeSand: 0,
      completed: false,
      claimed: false,
    };
  }
  if (templateIdx === 2 && level >= 3 && (options?.canFeedCreatures ?? true)) {
    const amt = Math.max(1, Math.min(8, 1 + Math.floor(level / 15)));
    return {
      id: `owl_${Date.now()}_${seedIdx}`,
      kind: 'owl_order',
      giverName: giver.name,
      giverTitle: giver.title,
      giverEmoji: giver.emoji,
      title: `Cho Đàn Gà Nâu & Thú Cưng ăn ${amt} lần`,
      dialogue: 'Ghé thăm Chuồng Gà Nâu và Đồng Cỏ Quái Lùng Nhùng bồi bổ thóc tươi cho tụi nhỏ nha!',
      objectiveType: 'feed_creatures',
      targetAmount: amt,
      progress: 0,
      rewardSickle: Math.max(1, Math.round(farmRewardG * 1.15)),
      rewardXp: Math.round(rewardXp * 1.15),
      rewardTimeSand: 1,
      completed: false,
      claimed: false,
    };
  }
  if (options?.canUpgradeStar === false) {
    const amt = Math.max(5, Math.round((60 + scale * 35) / 5));
    return {
      id: `owl_${Date.now()}_${seedIdx}`,
      kind: 'owl_order',
      giverName: giver.name,
      giverTitle: giver.title,
      giverEmoji: giver.emoji,
      title: `Thu hoạch nông sản đạt ${amt} Sickle`,
      dialogue: 'Lướt chuột qua các bong bóng bánh táo, áo len và nông sản chín để gom doanh thu nhé!',
      objectiveType: 'harvest_galleons',
      targetAmount: amt,
      progress: 0,
      rewardSickle: farmRewardG,
      rewardXp,
      rewardTimeSand: 1,
      completed: false,
      claimed: false,
    };
  }
  return {
    id: `owl_${Date.now()}_${seedIdx}`,
    kind: 'owl_order',
    giverName: giver.name,
    giverTitle: giver.title,
    giverEmoji: giver.emoji,
    title: 'Nâng cấp Sao (★) cho 1 Xưởng / Khu Vườn',
    dialogue: 'Chọn Lò Bánh, Khung Đan hoặc Vườn Táo rồi nâng Sao để tăng mạnh sản lượng thu hoạch!',
    objectiveType: 'upgrade_star',
    targetAmount: 1,
    progress: 0,
    rewardSickle: Math.max(1, Math.round(farmRewardG * 1.25)),
    rewardXp: Math.round(rewardXp * 1.3),
    rewardTimeSand: 1,
    completed: false,
    claimed: false,
  };
}

export function createDailyQuests(level: number, dateKey: string): QuestDef[] {
  const effLevel = effectiveQuestScaleLevel(level);
  const minigameBaseG = Math.round(90 + effLevel * 35);
  const baseG = Math.max(1, Math.round(minigameBaseG / 5));
  const baseXp = Math.round(65 + effLevel * 28);
  const harvestTarget = Math.max(10, Math.round((150 + effLevel * 45) / 5));
  const cropHarvestTarget = Math.max(4, Math.min(16, 4 + Math.floor(effLevel / 6)));
  const cropPlantTarget = Math.max(4, Math.min(14, 4 + Math.floor(effLevel / 7)));
  const pastureTarget = Math.max(2, Math.min(8, 2 + Math.floor(effLevel / 12)));
  const owlOrderTarget = Math.max(2, Math.min(6, 2 + Math.floor(effLevel / 15)));
  return [
    {
      id: `daily_${dateKey}_1`,
      kind: 'daily',
      giverName: 'Đồng Hồ Gia Đình Bà Molly',
      giverTitle: 'Việc Nhà Hàng Ngày (Làm mới 00:00)',
      giverEmoji: '🕰️',
      title: `Thu hoạch mùa màng đạt ${harvestTarget} Sickle`,
      dialogue: 'Chúc con một buổi sáng nắng ấm bội thu tại Trang Trại Hang Sóc!',
      objectiveType: 'harvest_galleons',
      targetAmount: harvestTarget,
      progress: 0,
      rewardSickle: baseG,
      rewardXp: baseXp,
      rewardTimeSand: 2,
      completed: false,
      claimed: false,
    },
    {
      id: `daily_${dateKey}_2`,
      kind: 'daily',
      giverName: 'Ông Arthur Weasley',
      giverTitle: 'Chăm Chút Lối Quê (Làm mới 00:00)',
      giverEmoji: '🌿',
      title: 'Lát thêm 4 ô Đường Đá Phiến / Cầu Gỗ Đầm Sậy',
      dialogue: 'Đắp thêm vài viên đá phiến quanh vườn để lối đi sạch đẹp sau cơn mưa sớm nhé!',
      objectiveType: 'place_paths',
      targetAmount: 4,
      progress: 0,
      rewardSickle: Math.max(1, Math.round(baseG * 0.85)),
      rewardXp: Math.round(baseXp * 0.95),
      rewardTimeSand: 1,
      completed: false,
      claimed: false,
    },
    {
      id: `daily_${dateKey}_3`,
      kind: 'daily',
      giverName: 'Cú Tuyết Hedwig',
      giverTitle: 'Chuyến Thư Đồi Gió (Làm mới 00:00)',
      giverEmoji: '🦉',
      title: 'Phục vụ 5 lượt Bánh Nướng & Đồ Uống Ấm',
      dialogue: 'Giữ cho gian bếp bà Molly và bàn gỗ dưới tán táo luôn rộn ràng tiếng cười!',
      objectiveType: 'serve_butterbeer',
      targetAmount: 5,
      progress: 0,
      rewardSickle: baseG,
      rewardXp: Math.round(baseXp * 1.15),
      rewardTimeSand: 2,
      completed: false,
      claimed: false,
    },
    {
      id: `daily_${dateKey}_4`,
      kind: 'daily',
      giverName: 'Ron & Hermione',
      giverTitle: 'Đại Sảnh Khảo Thí Pháp Thuật (Làm mới 00:00)',
      giverEmoji: '🪄',
      title: 'Thắng 2 màn Khảo Thí Pháp Thuật (Bùa Gặt Honeydukes, Dò Mìn Phép Thuật, Số Học Huyền Bí, Bắn Cá Hồ Đen, Sinh Vật Huyền Bí hoặc Tranh Ghép Phép Thuật)',
      dialogue: 'Chinh phục các trò chơi phép thuật vừa tích 🌟 Sao mở khóa công trình, vừa vượt thử thách thăng cấp đó!',
      objectiveType: 'win_minigame',
      targetAmount: 2,
      progress: 0,
      rewardSickle: Math.round(minigameBaseG * 1.25),
      rewardXp: Math.round(baseXp * 1.25),
      rewardTimeSand: 2,
      completed: false,
      claimed: false,
    },
    {
      id: `daily_${dateKey}_5`,
      kind: 'daily',
      giverName: 'Giáo Sư Sprout',
      giverTitle: 'Mùa Gặt Hang Sóc (Làm mới 00:00)',
      giverEmoji: '🌾',
      title: `Thu hoạch ${cropHarvestTarget} luống nông sản & hoa chín`,
      dialogue: 'Gặt nông sản đúng vụ vừa đầy Kho Đỏ vừa tích thêm điểm Mùa Vụ Nông Trại!',
      objectiveType: 'harvest_crops',
      targetAmount: cropHarvestTarget,
      progress: 0,
      rewardSickle: Math.max(1, Math.round(baseG * 1.05)),
      rewardXp: Math.round(baseXp * 1.05),
      rewardTimeSand: 1,
      rewardFarmXp: 12,
      completed: false,
      claimed: false,
    },
    {
      id: `daily_${dateKey}_6`,
      kind: 'daily',
      giverName: 'Neville Longbottom',
      giverTitle: 'Sổ Tay Gieo Trồng (Làm mới 00:00)',
      giverEmoji: '🌱',
      title: `Gieo hạt lên ${cropPlantTarget} thửa đất vườn`,
      dialogue: 'Gieo đều các thửa đất trống để ruộng vườn Hang Sóc luôn xanh tươi suốt cả ngày!',
      objectiveType: 'plant_crops',
      targetAmount: cropPlantTarget,
      progress: 0,
      rewardSickle: Math.max(1, Math.round(baseG * 0.95)),
      rewardXp: Math.round(baseXp * 1.0),
      rewardTimeSand: 1,
      rewardFarmXp: 10,
      completed: false,
      claimed: false,
    },
    {
      id: `daily_${dateKey}_7`,
      kind: 'daily',
      giverName: 'Ginny Weasley',
      giverTitle: 'Đồng Cỏ Chăn Thả (Làm mới 00:00)',
      giverEmoji: '🥚',
      title: `Thu hoạch ${pastureTarget} mẻ sản vật đồng cỏ`,
      dialogue: 'Gom trứng tươi, sữa kem và lông cừu từ đồng cỏ để chuẩn bị cho Lò Bánh Bà Molly!',
      objectiveType: 'harvest_pastures',
      targetAmount: pastureTarget,
      progress: 0,
      rewardSickle: Math.max(1, Math.round(baseG * 1.1)),
      rewardXp: Math.round(baseXp * 1.1),
      rewardTimeSand: 1,
      rewardFarmXp: 12,
      completed: false,
      claimed: false,
    },
    {
      id: `daily_${dateKey}_8`,
      kind: 'daily',
      giverName: 'Bưu Cục Cú Hang Sóc',
      giverTitle: 'Đơn Hàng Nông Trại (Làm mới 00:00)',
      giverEmoji: '🦉',
      title: `Giao ${owlOrderTarget} Đơn Hàng Cú Đưa Thư`,
      dialogue: 'Hoàn thành các chuyến thư nông sản giúp nâng chuỗi giao hàng và rinh thêm Phân Ủ!',
      objectiveType: 'fulfill_owl_order',
      targetAmount: owlOrderTarget,
      progress: 0,
      rewardSickle: Math.max(1, Math.round(baseG * 1.2)),
      rewardXp: Math.round(baseXp * 1.2),
      rewardTimeSand: 2,
      rewardFarmXp: 14,
      completed: false,
      claimed: false,
    },
  ];
}

export const TUTORIAL_STEPS: TutorialStepDef[] = [
  {
    index: 0,
    id: 'harvest_wheat',
    pose: 'npc_molly_welcome',
    speakerName: 'Bà Molly Weasley',
    speakerTitle: 'Chủ Trại Hang Sóc Ấm Áp',
    title: 'Bước 1/6 • Gặt Mẻ Lúa Vàng Đầu Mùa',
    dialogue:
      'Chào mừng con về Trang Trại Hang Sóc! Thửa Lúa Mì đầu mùa bên suối đã chín vàng óng rồi kìa — con hãy nhấp vào ô Lúa Mì để thu hoạch mẻ nông sản đầu tiên cất vào Kho Đỏ nhé!',
    hintVi: '👆 Nhấp vào Thửa Đất Lúa Mì có bong bóng thu hoạch trên bản đồ',
    ctaLabel: '🌾 Đưa tới ruộng Lúa',
    rewardLabel: '+7 🪙 Sickle • +2 🌹 Hạt Hoa Hồng • +15 ⭐',
    rewardSickle: 7,
    rewardXp: 15,
    rewardSeedCropId: 'english_rose',
    rewardSeedQty: 2,
  },
  {
    index: 1,
    id: 'sow_and_merge_plot',
    pose: 'npc_molly_guide',
    speakerName: 'Bà Molly Weasley',
    speakerTitle: 'Sổ Tay Mùa Vụ & Hoa Cảnh',
    title: 'Bước 2/6 • Gieo Hạt Hoa & Ghép Thửa Đất',
    dialogue:
      'Mát tay lắm! Bác vừa tặng con hạt giống Hoa Hồng Đỏ Anh Quốc. Hãy mở Kho Hạt để gieo hoa lên Thửa Đất trống sát cạnh nhé — các Thửa Đất đặt cạnh nhau sẽ tự mở thông bờ gỗ thành cánh đồng lớn!',
    hintVi: '🌱 Mở Kho Hạt → chọn Hoa Hồng (hoặc hạt bất kỳ) → nhấp vào Thửa Đất trống',
    ctaLabel: '🌱 Mở Kho Hạt Hoa',
    rewardLabel: '+9 🪙 Sickle • +2 🌼 Hạt Cúc Họa Mi • +15 ⭐',
    rewardSickle: 9,
    rewardXp: 15,
    rewardSeedCropId: 'meadow_daisy',
    rewardSeedQty: 2,
  },
  {
    index: 2,
    id: 'pasture_harvest_and_stock',
    pose: 'npc_molly_guide',
    speakerName: 'Bà Molly Weasley',
    speakerTitle: 'Đồng Cỏ Chăn Thả Ghép Rào',
    title: 'Bước 3/6 • Thu Trứng & Thả Thú Đồng Cỏ',
    dialogue:
      'Nhìn sang bãi cỏ ba lá bên trái kìa! Đàn gà mái đã đẻ trứng đầy ổ — con hãy thu hoạch trứng rồi mở Chăn Thả để thả thêm Cừu Lông Xù (hoặc Gà Mái) vào ô Đồng Cỏ trống nối liền rào gỗ nhé!',
    hintVi: '🐾 Thu hoạch trứng trên Đồng Cỏ → bấm Chăn Thả → thả thú vào ô Đồng Cỏ trống',
    ctaLabel: '🐾 Chăm Đồng Cỏ',
    rewardLabel: '+12 🪙 Sickle • +1 🥛 Sữa Kem & Lông Cừu • +20 ⭐',
    rewardSickle: 12,
    rewardXp: 20,
    rewardGoodId: 'creamy_dairy_milk',
    rewardGoodQty: 1,
  },
  {
    index: 3,
    id: 'seed_quiz_or_buy',
    pose: 'npc_molly_guide',
    speakerName: 'Bà Molly Weasley',
    speakerTitle: 'Học Viện Thần Chú',
    title: 'Bước 4/6 • Niệm Thần Chú Đa Ngữ Lấy Hạt 0 Sickle',
    dialogue:
      'Bí quyết của Hang Sóc đây: mỗi khi cần hạt giống hoa hay nông sản, con có thể niệm nhanh 1 câu tại Học Viện Thần Chú (Anh, Hàn, Trung, Tây Ban Nha, Nhật) để nhận hạt 0 Sickle, hoặc mua nhanh bằng Sickle!',
    hintVi: '🪄 Mở Học Viện Thần Chú trả lời đúng 1 câu lấy hạt 0 Sickle (hoặc mua nhanh 1 mẻ hạt bằng Sickle)',
    ctaLabel: '🪄 Mở Học Viện Thần Chú 0 Sickle',
    rewardLabel: '+8 🪙 Sickle • +1 ⏳ Cát Thời Gian • +20 ⭐',
    rewardSickle: 8,
    rewardXp: 20,
    rewardTimeSand: 1,
  },
  {
    index: 4,
    id: 'earn_magic_star',
    pose: 'npc_molly_cheer',
    speakerName: 'Bà Molly Weasley',
    speakerTitle: 'Bùa Gặt Honeydukes & Đại Sảnh Khảo Thí',
    title: 'Bước 5/6 • Khảo Thí Pháp Thuật Nhận Sao 🌟',
    dialogue:
      'Để dựng Tổ Ấm Hang Sóc và Lò Bánh Táo (cũng như rút ngắn thời gian chờ xây công trình!), con cần Sao Phép Thuật 🌟 từ Bùa Gặt Honeydukes, Dò Mìn Phép Thuật, Số Học Huyền Bí, Bắn Cá Hồ Đen, Sinh Vật Huyền Bí hoặc Tranh Ghép Phép Thuật. Thắng ngay 1 màn đầu tiên nhé!',
    hintVi: '🍬 Bấm nút Chơi góc phải (hoặc nút bên dưới) và chiến thắng 1 màn bất kỳ',
    ctaLabel: '🍬 Vượt Khảo Thí Nhận Sao',
    rewardLabel: '+2 🌟 Sao Phép Thuật • +50 🪙 Sickle • +25 ⭐',
    rewardSickle: 50,
    rewardXp: 25,
    rewardStars: 2,
  },
  {
    index: 5,
    id: 'build_and_owl_order',
    pose: 'npc_molly_cheer',
    speakerName: 'Bà Molly Weasley',
    speakerTitle: 'Lễ Khai Trương Điền Trang',
    title: 'Bước 6/6 • Xây Tổ Ấm & Giao Đơn Cú Đầu Tiên',
    dialogue:
      'Tuyệt vời quá! Con đã có Sao Phép Thuật 🌟 và nông sản đầu mùa trong Kho Đỏ — giờ hãy mở Xây Dựng để dựng Nhà Hang Sóc / Lò Bánh, hoặc mở Đơn Hàng Cú 🦉 gửi chuyến quà đầu tiên cho bạn bè nhé!',
    hintVi: '🔨 Dựng 1 công trình trong Xây Dựng HOẶC 🦉 Giao 1 Đơn Hàng Cú để tốt nghiệp!',
    ctaLabel: '🔨 Xây Dựng / 🦉 Đơn Cú',
    rewardLabel: '🎁 Tốt Nghiệp: +30 🪙 • +2 🌟 Sao • +1 🔥 Bùa Phượng Hoàng',
    rewardSickle: 30,
    rewardXp: 50,
    rewardStars: 2,
    rewardTalismans: 1,
  },
];
