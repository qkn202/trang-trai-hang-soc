// Giỏ của Hội mùa: mỗi mùa ba bộ, mỗi bộ là một chuyện nhỏ năm câu của Luna. Bộ đầu nằm ở HOI trong rules.js, hai bộ
// sau ở đây.
// Đổi bộ sau mỗi vòng bốn mùa nên mười hai tuần mới gặp lại một chuyện. Luật thuần, không nạp gì.
/**
 * ten: tên chuyện. mon: món của giỏ cuối, chọn trong đồ bày trại đã có. ket: câu Luna nói lúc dựng món. gio: như HOI.
 */
export const GIO_MOI = [
  [
    // Hội Hoa
    {
      ten: 'Đôi én trong mũ',
      mon: 'boncham',
      ket: 'Ba con én con đòi tắm trước khi nhận tên.',
      gio: [
        [{ lua: 6 }, 'Én về rồi mà gầy nhom. Cho tớ 6 bó lúa mì, tớ rắc dọc bờ rào.'],
        [{}, 'Chúng bay xa quá nên cánh đầy bụi. Cậu gọi một trận mưa cho cả đàn tắm nhé.', ['mua', 1]],
        [{ dau: 4, sua: 1 }, 'Có đôi én làm tổ trong mũ tớ. 4 rổ đậu với 1 bình sữa mừng nhà mới nhé.'],
        [{ banh: 3, dau: 2 }, 'Trứng sắp nở, tớ không dám đội mũ. 3 ổ bánh với 2 rổ đậu để tớ thức canh.'],
        [{ banhbi: 1, sua: 1, dau: 1 }, 'Nở ba con rồi! Mai hội đặt tên, cần 1 bánh bí, 1 bình sữa với 1 rổ đậu.'],
      ],
    },
    {
      ten: 'Giàn hồng đi lạc',
      mon: 'xichdu',
      ket: 'Giàn hồng chịu đứng yên rồi, miễn là có người đu đưa.',
      gio: [
        [{ dau: 3 }, 'Giàn hồng nhà tớ bỏ đi đêm qua. Cho tớ 3 rổ đậu rắc làm dấu, kẻo lạc cả tớ.'],
        [{ banh: 2, lua: 4 }, 'Nó đang ngủ ngoài bờ sông. 2 ổ bánh với 4 bó lúa mì, tớ ngồi đợi nó dậy.'],
        [{}, 'Nó chê sân hội không có gì để bám. Cậu bày thêm 2 món ra sân dụ nó nhé.', ['bay', 2]],
        [{ sua: 2, dau: 3 }, 'Nó chịu về rồi mà đi chậm lắm. 2 bình sữa với 3 rổ đậu cho người khiêng rễ.'],
        [{ banhbi: 1, banh: 2, dau: 1 }, 'Nó nở hoa rồi! 1 bánh bí, 2 ổ bánh với 1 rổ đậu, mai ta ăn dưới giàn.'],
      ],
    },
  ],
  [
    // Hội Nắng
    {
      ten: 'Chuyện ma kể dở',
      mon: 'leutrai',
      ket: 'Ai nghe xong chuyện ma thì được giữ lều.',
      gio: [
        [{ lua: 6, banh: 1 }, 'Cả làng rủ nhau ngủ ngoài đồng. 6 bó lúa mì lót lưng với 1 ổ bánh lót dạ nhé.'],
        [{}, 'Trong túi ngủ của tớ có sẵn mấy cái mũ nhọn. Ném giúp tớ 4 con thần lùn nhé.', ['lun', 4]],
        [{ sua: 3 }, 'Đêm qua ai đó kể chuyện ma, chẳng ai ngủ được. 3 bình sữa nóng cho dễ ngủ.'],
        [{ banhbi: 1, banh: 2 }, 'Người kể là con ma xó trên gác. Nó đòi 1 bánh bí với 2 ổ bánh mới kể tiếp.'],
        [{ banhbi: 1, sua: 2 }, 'Mai nó kể đoạn cuối! 1 bánh bí, 2 bình sữa, ai sợ thì chui chung lều với tớ.'],
      ],
    },
    {
      ten: 'Cái bàn nhiều đầu',
      mon: 'banan',
      ket: 'Ghế nào cũng có người, riêng một ghế đề tên cậu.',
      gio: [
        [{ banh: 3 }, 'Tớ muốn một bữa tối dài bằng cánh đồng. 3 ổ bánh xếp hàng để đo thử nhé.'],
        [{}, 'Đo rồi, vướng mấy luống. Cậu gặt 5 luống gì cũng được, cho bàn duỗi chân.', ['gat', 5]],
        [{ sua: 2, lua: 5 }, 'Khăn trải bàn còn thiếu. 5 bó lúa mì để đan, 2 bình sữa cho người đan.'],
        [{ banhbi: 1, dau: 3 }, 'Ai cũng đòi ngồi đầu bàn nên nó có sáu đầu rồi. 1 bánh bí với 3 rổ đậu nhé.'],
        [{ banhbi: 1, sua: 2 }, 'Mai thắp nến! 1 bánh bí với 2 bình sữa, còn một ghế trống là của cậu.'],
      ],
    },
  ],
  [
    // Hội Bí
    {
      ten: 'Cuộc đua chổi của bầy quạ',
      mon: 'giachoi',
      ket: 'Bầy quạ xử cả ba người cùng thắng, rồi về ăn tối.',
      gio: [
        [{ bi: 2 }, 'Hội năm nay có đua chổi. Cho tớ 2 quả bí khoét làm mũ, ngã khỏi đau.'],
        [{}, 'Đường đua thẳng quá, bay chán lắm. Cậu bày 3 món ra sân cho mọi người lượn.', ['bay', 3]],
        [{ banhbi: 1, dau: 3 }, 'Có người bay thử đâm vào tổ quạ. 1 bánh bí với 3 rổ đậu để tớ sang xin lỗi.'],
        [{ bi: 2, banh: 2 }, 'Bầy quạ nhận làm trọng tài. Chúng đòi 2 quả bí với 2 ổ bánh, trả trước.'],
        [{ banhbi: 3 }, 'Mai đua! 3 bánh bí cho người về nhất, người về bét và người bay lạc.'],
      ],
    },
    {
      ten: 'Vua thần lùn',
      mon: 'tuonglun',
      ket: 'Vua thần lùn đòi dựng tượng, mà phải cao hơn nó một chút.',
      gio: [
        [{ dau: 3, bi: 1 }, 'Thần lùn cũng mở hội, ngay dưới gốc cây. Chúng xin 3 rổ đậu với 1 quả bí.'],
        [{ bi: 2 }, 'Chúng khắc bí ra mặt tớ, giống lắm. Cho chúng 2 quả nữa để khắc mặt cậu.'],
        [{}, 'Giờ chúng tranh nhau làm vua, cắn cả tớ. Cậu ném 5 con cho bớt nóng đi.', ['lun', 5]],
        [{ banhbi: 1, banh: 2 }, 'Con bay xa nhất được làm vua. 1 bánh bí với 2 ổ bánh mừng nó lên ngôi.'],
        [{ banhbi: 3, bi: 1 }, 'Mai hai hội gộp làm một! 3 bánh bí với 1 quả bí, vua đòi ngồi cạnh cậu.'],
      ],
    },
  ],
  [
    // Hội Tuyết
    {
      ten: 'Bầy cú lạc đường',
      mon: 'thungthu',
      ket: 'Lá thư cuối chỉ có một câu: nhà cậu thiếu cái hộp thư.',
      gio: [
        [{ sua: 2, lua: 4 }, 'Bầy cú đưa thư lạc trong tuyết. 2 bình sữa, 4 bó lúa mì, tớ đặt ở cửa đợi.'],
        [{}, 'Sân trắng quá, cú nhìn không ra trại. Cậu bày 2 món cho chúng nhận ra nhé.', ['bay', 2]],
        [{ banh: 3, sua: 1 }, 'Mười hai con về rồi mà lạnh cóng. 3 ổ bánh, 1 bình sữa, tớ ủ chúng trong áo.'],
        [{ banhbi: 1, banh: 1 }, 'Thư ướt hết nên tớ đọc đoán. 1 bánh bí với 1 ổ bánh tạ lỗi người bị đoán sai.'],
        [{ banhbi: 2, sua: 2 }, 'Còn một lá gửi cả làng, mai hội bóc ra đọc. 2 bánh bí với 2 bình sữa nhé.'],
      ],
    },
    {
      ten: 'Cơn gió bấc buồn chán',
      mon: 'chongchong',
      ket: 'Gió bấc chơi với nó từ sáng, quên cả hú.',
      gio: [
        [{ banh: 3 }, 'Gió bấc về sớm, thổi bay biển hiệu của hội. 3 ổ bánh cho người đi tìm nhé.'],
        [{}, 'Gió dồn hết thần lùn vào sân cậu rồi. Ném 4 con ngược chiều gió giúp tớ.', ['lun', 4]],
        [{ sua: 3 }, 'Tớ hỏi gió muốn gì, nó chỉ hú. 3 bình sữa cho tớ lấy giọng hú trả lời.'],
        [{ banhbi: 1, banh: 2 }, 'Nó bảo nó buồn vì không có gì chơi. 1 bánh bí với 2 ổ bánh, tớ ngồi nghĩ.'],
        [{ banhbi: 2, sua: 2 }, 'Nghĩ ra rồi! 2 bánh bí, 2 bình sữa, mai hội làm cho gió một món đồ chơi.'],
      ],
    },
  ],
];
export const SO_BO = 3;
/** Món có thể được hội tặng ở bộ hai và bộ ba. */
export const QUA_HOI = GIO_MOI.flat().map((b) => b.mon);
/**
 * Bộ giỏ của một kỳ hội (0, 1, 2). Nhịp thật đếm theo tuần, nhịp nhanh (tuần âm) đếm theo năm của trại; cả bốn mùa liền
 * nhau dùng cùng một bộ.
 */
export const boHoi = (tuan) => (tuan >= 0 ? Math.floor((tuan + 7) / 4) : Math.floor(-tuan / 4)) % SO_BO;
/** Số món k mà hội đã tặng trại này từ bộ hai, bộ ba. */
export const tangHoi = (s, k) => Math.max(0, Math.floor(Number(s.quaHoi?.[k]) || 0));
const tongQua = (s) => QUA_HOI.reduce((n, k) => n + tangHoi(s, k), 0);
/** Sổ quà hội có đúng khuôn không: chỉ món hội tặng, không nhiều hơn số hội đã xong. */
export function khuonHoi(s) {
  const q = s.quaHoi,
    b = s.hoi?.bo,
    l = [];
  if (
    q !== undefined &&
    (!q ||
      typeof q !== 'object' ||
      Array.isArray(q) ||
      Object.entries(q).some(([k, v]) => !QUA_HOI.includes(k) || !Number.isInteger(v) || v < 1) ||
      tongQua(s) > Math.floor(Number(s.hoi?.xong) || 0))
  )
    l.push('hoi');
  if (b !== undefined && b !== 0 && b !== boHoi(s.hoi.tuan)) l.push('hoi');
  return l;
}
/** So hai bản lưu. mon: số món riêng bộ một vừa thêm. xong: số hội vừa xong; mỗi hội chỉ cho một món. */
export function kiemHoi(truoc, sau, mon, xong) {
  const l = [];
  if (QUA_HOI.some((k) => tangHoi(sau, k) < tangHoi(truoc, k))) l.push('di-lui');
  if (
    Math.max(0, mon) + tongQua(sau) - tongQua(truoc) > xong ||
    (truoc.hoi?.tuan === sau.hoi?.tuan && truoc.hoi && (truoc.hoi.bo ?? 0) !== (sau.hoi?.bo ?? 0))
  )
    l.push('hoi');
  return l;
}
