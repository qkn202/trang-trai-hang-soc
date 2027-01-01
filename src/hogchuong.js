// Chương sáu tới chương mười của truyện một năm "Mặt đồng hồ mới": 35 chặng nối tiếp bảy chặng của chương năm, và hai
// mươi lá thư nữa. Chỉ có id và con số; hogluat.js ghép vào danh sách chung, chữ ở hogtruyen6.js, hogtruyen8.js và
// hogthu2.js.
// Cột giống CHANG5. ch: chương mấy. need có thể gồm cả nguyên liệu và món trong chạn bếp (bepluat.js). viec: việc tay
// đếm từ lúc vào chặng: nau (nấu món), dong (đóng đồ ở xưởng), rong (cho bé rồng ăn), nhuom (nhuộm len), chup (chụp
// ảnh).
export const CHANG_SAU = [
  /* 6. Công thức thất lạc: Ron và Hermione dựng lại sổ công thức của ông Flume */
  { ch: 6, id: 'so', who: 'ron', nghi: 4, need: { keo: 8, sua: 12 } },
  { ch: 6, id: 'thu1', who: 'ron', nghi: 3, need: { lua: 24, banhmut: 2 } },
  { ch: 6, id: 'candem', who: 'hermione', nghi: 3, need: { trung: 12, ech: 2 }, qua: 'densach' },
  { ch: 6, id: 'lomat', who: 'ron', nghi: 3, need: { tao: 18, taoam: 3 } },
  { ch: 6, id: 'caunhau', who: 'hermione', nghi: 4, need: { bi: 16, biabo: 3 }, thu: 12 },
  { ch: 6, id: 'sachngay', who: 'hermione', nghi: 3, need: { dau: 24, pudding: 3 }, viec: ['nau', 4] },
  { ch: 6, id: 'motieng', who: 'ron', nghi: 4, need: { banhmut: 3, ech: 3, khucui: 3 }, qua: 'kekeo' },
  /* 7. Tiệm của hai anh em: Fred và George mở lại Tiệm Giỡn, bác Molly chưa chịu */
  { ch: 7, id: 'giaykhai', who: 'fred', nghi: 4, need: { banh: 10, nuoc: 6 } },
  { ch: 7, id: 'nhakho', who: 'george', nghi: 3, need: { lua: 30, nhabanh: 2 }, viec: ['dong', 2] },
  { ch: 7, id: 'mucuoi', who: 'fred', nghi: 3, need: { ken: 20, ech: 3 }, viec: ['dong', 3], qua: 'phaotim' },
  { ch: 7, id: 'thubo', who: 'percy', nghi: 4, need: { banhtao: 6, biabo: 3 }, thu: 15 },
  { ch: 7, id: 'melo', who: 'george', nghi: 3, need: { man: 24, taoam: 4 }, viec: ['chup', 2] },
  { ch: 7, id: 'chuyentham', who: 'arthur', nghi: 3, need: { dau: 30, khucui: 3 }, viec: ['dong', 3] },
  { ch: 7, id: 'khaitruong', who: 'fred', nghi: 4, need: { keo: 10, pudding: 4, ech: 4 }, qua: 'muvui' },
  /* 8. Tiếng hú ở Lều Hét: bé rồng lớn quá, giấu ở lều hoang rồi phải về Romania */
  { ch: 8, id: 'lonqua', who: 'charlie', nghi: 4, need: { bi: 24, sua: 14 }, viec: ['rong', 1] },
  { ch: 8, id: 'leuhet', who: 'hagrid', nghi: 3, need: { lua: 36, botmi: 6 } },
  { ch: 8, id: 'tienghu', who: 'hagrid', nghi: 3, need: { banhbi: 6, biabo: 4 }, viec: ['rong', 2], qua: 'leurong' },
  { ch: 8, id: 'khachtomo', who: 'charlie', nghi: 4, need: { banh: 12, nhabanh: 3 }, thu: 19 },
  { ch: 8, id: 'luna', who: 'luna', nghi: 3, need: { man: 24, taoam: 4 }, viec: ['chup', 2] },
  { ch: 8, id: 'thuromania', who: 'charlie', nghi: 3, need: { sup: 8, khucui: 4 }, viec: ['rong', 2] },
  { ch: 8, id: 'thaday', who: 'charlie', nghi: 4, need: { bi: 30, pudding: 5 }, qua: 'trungda' },
  /* 9. Trận cầu của làng: Ginny làm đội trưởng, Harry ngồi ngoài */
  { ch: 9, id: 'loithach', who: 'ginny', nghi: 4, need: { banhtao: 6, sua: 14 } },
  { ch: 9, id: 'maudo', who: 'fleur', nghi: 3, need: { ken: 24, lennhuom: 4 }, viec: ['nhuom', 2] },
  { ch: 9, id: 'hlv', who: 'harry', nghi: 3, need: { trung: 16, biabo: 4 }, qua: 'gheban' },
  { ch: 9, id: 'neville', who: 'neville', nghi: 4, need: { dau: 30, nhay: 16 }, thu: 24 },
  { ch: 9, id: 'mua', who: 'ginny', nghi: 3, need: { sup: 8, taoam: 5 }, viec: ['nhuom', 2] },
  { ch: 9, id: 'dem', who: 'harry', nghi: 3, need: { keo: 8, banhmut: 5 }, viec: ['chup', 2] },
  { ch: 9, id: 'trancau', who: 'ginny', nghi: 4, need: { lennhuom: 6, ech: 5, biabo: 5 }, qua: 'congco' },
  /* 10. Đêm thắp đèn: tàu chạy lại, bác Arthur sửa đèn hiệu, cả phố bày tiệc */
  { ch: 10, id: 'tauve', who: 'arthur', nghi: 4, need: { lua: 40, nuoc: 8 } },
  { ch: 10, id: 'denhieu', who: 'arthur', nghi: 3, need: { bi: 24, khucui: 4 }, viec: ['chup', 1], qua: 'denga' },
  { ch: 10, id: 'thungdau', who: 'percy', nghi: 3, need: { trung: 16, banhmut: 5 }, thu: 28 },
  { ch: 10, id: 'dauheo', who: 'hagrid', nghi: 4, need: { sua: 18, biabo: 6 } },
  { ch: 10, id: 'kimtrong', who: 'molly', nghi: 3, need: { banhbi: 6, nhabanh: 4 }, viec: ['nau', 6] },
  { ch: 10, id: 'baytiec', who: 'molly', nghi: 3, need: { banhmut: 4, pudding: 4, taoam: 4 }, viec: ['dong', 2] },
  {
    ch: 10,
    id: 'thapden',
    who: 'arthur',
    nghi: 4,
    need: { khucui: 4, nhabanh: 4, biabo: 4, ech: 4 },
    qua: 'dongholang',
  },
];
/** Hai mươi lá nữa, theo CHUYEN_THU ở dưới. Mỗi lá xin ít nhất một món trong chạn, trừ hai lá đầu của mỗi chuyến. */
export const THU_SAU = [
  { id: 'l1', ai: 'lovegood', xin: { man: 8, nuoc: 2 } },
  { id: 'p1', ai: 'sprout', xin: { nhay: 6, sup: 2 } },
  { id: 'l2', ai: 'lovegood', xin: { man: 6, banhmut: 1 } },
  { id: 'p2', ai: 'sprout', xin: { ken: 8, taoam: 1 } },
  { id: 'l3', ai: 'lovegood', xin: { ech: 1, banhtao: 2 } },
  { id: 'p3', ai: 'sprout', xin: { banhmut: 2, trung: 4 } },
  { id: 'l4', ai: 'lovegood', xin: { biabo: 2, man: 6 } },
  { id: 'p4', ai: 'sprout', xin: { taoam: 2, dau: 8 } },
  { id: 'l5', ai: 'lovegood', xin: { nhabanh: 1, ech: 1, keo: 2 } },
  { id: 'p5', ai: 'sprout', xin: { khucui: 1, banhmut: 2, nhay: 6 } },
  { id: 'r1', ai: 'romania', xin: { bi: 10, banhbi: 2 } },
  { id: 'c1', ai: 'mai', xin: { lua: 10, trung: 6 } },
  { id: 'r2', ai: 'romania', xin: { pudding: 2, sua: 6 } },
  { id: 'c2', ai: 'mai', xin: { taoam: 2, ken: 6 } },
  { id: 'r3', ai: 'romania', xin: { khucui: 2, banh: 4 } },
  { id: 'c3', ai: 'mai', xin: { banhmut: 2, tao: 6 } },
  { id: 'r4', ai: 'romania', xin: { biabo: 3, bi: 8 } },
  { id: 'c4', ai: 'mai', xin: { ech: 2, dau: 8 } },
  { id: 'r5', ai: 'romania', xin: { pudding: 2, nhabanh: 1, banhbi: 2 } },
  { id: 'c5', ai: 'mai', xin: { nhabanh: 2, taoam: 2, ken: 6 } },
];
export const NGUOI_SAU = {
  lovegood: { qua: 'chongbay' },
  sprout: { qua: 'bonngay' },
  romania: { qua: 'trungrong' },
  mai: { qua: 'maivang' },
};
/**
 * Các chuyến thư: [xong mấy chặng thì mở, chuyến có mấy lá]. Chuyến đầu do bưu cục mở. Chuyến cuối đợi bé rồng về
 * Romania, vì lá r5 kể chuyện nó tới nơi.
 */
export const CHUYEN_THU = [
  [2, 10],
  [9, 10],
  [25, 8],
  [28, 2],
];
export const TEN_CHUONG = {
  5: 'Con cú lạc',
  6: 'Công thức thất lạc',
  7: 'Tiệm của hai anh em',
  8: 'Tiếng hú ở Lều Hét',
  9: 'Trận cầu của làng',
  10: 'Đêm thắp đèn',
};
