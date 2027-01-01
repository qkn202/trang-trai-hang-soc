// Giao đẹp: kèm vào đơn một món người nhờ thích thì được tim của người đó. Không thêm Sickle. Đủ tim thì nghe một
// chuyện riêng và được một món bày sân.
// s.than = { ron: [số tim, ngày nhận quà gần nhất] }. Mỗi người mỗi ngày nhận quà một lần.
import { CHUONG2, coMon, stock } from './rules.js';
import { QUA_NGAY, TIM_GIU, dung } from './luattro.js';

export const MOC_TIM = [3, 8, 15];
const nguyen = (v) => Math.floor(Number(v) || 0),
  TIM_MAX = MOC_TIM.at(-1),
  nayThan = (s) => s.that?.ngay ?? s.day;
/** Món mỗi người thích. Hai món cuối ai cũng trồng hoặc nướng được từ đầu, nên lúc nào cũng có cái để tặng. */
export const THICH = {
  molly: [
    ['ken', 3],
    ['dautay', 3],
    ['sua', 1],
    ['bi', 1],
  ],
  arthur: [
    ['nuoc', 1],
    ['tao', 3],
    ['banh', 1],
    ['sua', 1],
  ],
  ron: [
    ['banhtao', 1],
    ['dautay', 3],
    ['banh', 1],
    ['sua', 1],
  ],
  ginny: [
    ['dautay', 3],
    ['tao', 3],
    ['bi', 1],
    ['dau', 2],
  ],
  hagrid: [
    ['nhay', 2],
    ['dautay', 3],
    ['sua', 1],
    ['bi', 1],
  ],
  hermione: [
    ['len', 2],
    ['tao', 3],
    ['banh', 1],
    ['sua', 1],
  ],
  harry: [
    ['keo', 1],
    ['tao', 3],
    ['banh', 1],
    ['dau', 2],
  ],
  luna: [
    ['man', 2],
    ['ken', 3],
    ['bi', 1],
    ['sua', 1],
  ],
  fred: [
    ['keo', 1],
    ['trung', 4],
    ['dau', 2],
    ['banh', 1],
  ],
  george: [
    ['man', 2],
    ['trung', 4],
    ['banh', 1],
    ['dau', 2],
  ],
  percy: [
    ['len', 2],
    ['tao', 3],
    ['sua', 1],
    ['banh', 1],
  ],
  charlie: [
    ['sup', 1],
    ['trung', 4],
    ['bi', 1],
    ['sua', 1],
  ],
  bill: [
    ['banhtao', 1],
    ['ken', 3],
    ['sua', 1],
    ['bi', 1],
  ],
  fleur: [
    ['dautay', 3],
    ['ken', 3],
    ['sua', 1],
    ['bi', 1],
  ],
};
export const LOI_THICH = {
  molly: 'Cháu nhớ cả món bác thích à? Lại đây bác ôm cái nào.',
  arthur: 'Lại còn kèm thêm! Bác phải ghi vào sổ chuyện vui.',
  ron: 'Có cả phần thêm? Phần này tớ sẽ ăn thật chậm. Chắc vậy.',
  ginny: 'Ơ, đúng món tớ thích! Ai mách cậu thế?',
  hagrid: 'Gói đẹp thế này bác không nỡ mở. Thôi, bác mở.',
  hermione: 'Cậu gói cẩn thận quá, để ý từng chút một luôn.',
  harry: 'Cho tớ thật à? Cả phần này nữa? Cảm ơn cậu nhiều.',
  luna: 'Cậu gói cả niềm vui vào đây. Tớ nghe nó kêu sột soạt.',
  fred: 'Có quà kèm! George, nhìn mà học cách chăm khách đi.',
  george: 'Kèm quà luôn? Fred mà biết thì nó ghen mất.',
  percy: 'Phần này không có trong đơn. Tôi rất cảm động.',
  charlie: 'Em chu đáo quá. Bé rồng được nửa, anh giấu nửa.',
  bill: 'Anh mở gói ra mà cứ ngỡ mẹ gói. Cảm ơn em.',
  fleur: 'Em nhớ cả món chị thích sao? Ngồi xuống đây, chị pha trà.',
};
/** Ba chuyện của mỗi người, mở lần lượt ở 3, 8 và 15 tim: [tên, câu một, câu hai, [món tặng, số]]. */
export const CHUYEN_THAN = {
  molly: [
    [
      'Cái khăn thừa',
      'Bác đan dư một cái khăn. Đan xong mới nhớ là nhà mình chỉ có chín người.',
      'Thôi, coi như nó biết trước là cháu sẽ tới.',
      ['bon', 2],
    ],
    [
      'Phần để riêng',
      'Tối nào bác cũng úp một đĩa để trên bếp. Arthur hỏi bác để phần ai.',
      'Bác bảo để phần đứa về muộn nhất. Dạo này đứa đó là cháu.',
      ['gieng', 1],
    ],
    [
      'Thêm một cái ghế',
      'Bàn nhà bác có chín cái ghế, cái nào cũng có người nhận rồi.',
      'Hôm qua Arthur đóng thêm một cái. Ông ấy chỉ hỏi cháu thích ngồi gần lò hay gần cửa sổ.',
      ['banan', 1],
    ],
  ],
  arthur: [
    [
      'Hộp phích cắm',
      'Bác có cả một hộp phích cắm. Cái nào cũng khác nhau, trừ hai cái giống hệt.',
      'Cháu cầm một cái đi, để bác có người mà khoe.',
      ['den', 1],
    ],
    [
      'Chuyến bay đầu tiên',
      'Hồi trẻ bác chở bác gái đi chơi bằng xe biết bay. Bay nhầm vào chuồng bò.',
      'Bác gái cười suốt đường về. Nhờ vậy bác mới dám ngỏ lời.',
      ['tong', 1],
    ],
    [
      'Ngọn nến trong bếp',
      'Có hôm bác về trễ, cả nhà tắt đèn, chỉ còn ngọn nến trong bếp.',
      'Đi làm cả đời, bác chỉ mong có thế. Giờ ngoài ruộng còn có thêm đèn của cháu.',
      ['chongchong', 1],
    ],
  ],
  ron: [
    [
      'Nửa cái bánh',
      'Tớ để dành cho cậu nửa cái bánh đây. Tớ chưa từng để dành đồ ăn cho ai đâu.',
      'Ừ thì, lúc đầu là cả cái.',
      ['ghe', 1],
    ],
    [
      'Áo màu nâu đỏ',
      'Tớ ghét màu nâu đỏ. Năm nào mẹ cũng đan đúng màu đó.',
      'Mà năm ngoái đi xa, đêm nào tớ cũng mặc nó đi ngủ. Cậu đừng kể ai.',
      ['goc', 1],
    ],
    [
      'Người đầu tiên',
      'Có năm ông anh đi trước thì tớ làm gì cũng có người làm rồi.',
      'Nhưng làm bạn thân với người cứu cả cái trại này thì tớ là người đầu tiên.',
      ['tuonglun', 1],
    ],
  ],
  ginny: [
    [
      'Cây chổi mượn',
      'Hồi sáu tuổi tớ lén lấy chổi của mấy anh, bay một mình lúc nửa đêm.',
      'Tới giờ họ vẫn tưởng tớ bay giỏi từ trong trứng.',
      ['hoa', 4],
    ],
    [
      'Con lùn thứ bảy',
      'Tớ đặt tên cho con thần lùn hay chui lên giữa luống lúa. Nó là số Bảy.',
      'Nhà này ai thứ bảy cũng lì như nhau.',
      ['raotrang', 6],
    ],
    [
      'Chỗ trên nóc kho',
      'Nóc nhà kho là chỗ của riêng tớ. Ngồi đó nhìn được hết ruộng của cậu.',
      'Từ mai thang để sẵn. Cậu lên thì gõ ba tiếng, kẻo tớ ném bí.',
      ['giachoi', 1],
    ],
  ],
  hagrid: [
    [
      'Cái ô hồng',
      'Cái ô này à? Ô thường thôi, che mưa ấy mà.',
      'Cháu đừng hỏi vì sao mỗi lần bác mở nó ra thì có tia lửa.',
      ['bi', 1],
    ],
    [
      'Quả trứng lạ',
      'Có lần bác ấp một quả trứng lạ suốt ba tuần. Nở ra một con vịt.',
      'Bác khóc mất một buổi. Ai ngờ vịt con lại đáng yêu tới thế.',
      ['xebi', 1],
    ],
    [
      'Khỏi phải khom lưng',
      'Bác to xác, vào nhà ai cũng sợ làm vỡ thứ gì.',
      'Ra ruộng của cháu thì bác đứng thẳng được. Bác chỉ muốn nói vậy thôi.',
      ['boncham', 1],
    ],
  ],
  hermione: [
    [
      'Thẻ mượn sách',
      'Tớ làm cho cậu một thẻ mượn sách. Trễ hạn một ngày là tớ nhắc.',
      'Tớ nhắc rất lịch sự. Ron bảo không phải vậy, nhưng Ron đang nợ bốn cuốn.',
      ['den', 2],
    ],
    [
      'Kế hoạch nghỉ ngơi',
      'Tớ lập thời gian biểu cho kỳ nghỉ: mười phút nằm cỏ, năm phút ngắm mây.',
      'Ngắm lố mất hai tiếng. Tớ vẫn ghi vào cột đạt yêu cầu.',
      ['tong', 1],
    ],
    [
      'Trang tớ tự viết',
      'Tớ tra khắp nơi xem vì sao ở đây lại thấy dễ chịu. Không cuốn nào viết.',
      'Nên tớ tự viết một trang. Tên cậu nằm ở dòng đầu.',
      ['thungthu', 1],
    ],
  ],
  harry: [
    [
      'Dưới con ma gác xép',
      'Ở nhà dì, phòng tớ là cái tủ dưới gầm cầu thang.',
      'Ở đây tớ ngủ ngay dưới con ma đập ống nước. Tớ chưa bao giờ ngủ ngon thế.',
      ['bon', 2],
    ],
    [
      'Bữa sáng ồn ào',
      'Sáng nào ở đây cũng có người giành nhau hũ mứt.',
      'Tớ hay xuống sớm, ngồi nghe thôi. Ồn vậy mà yên lòng.',
      ['cay', 1],
    ],
    [
      'Tấm ảnh thứ hai',
      'Tớ có một tấm ảnh cũ của bố mẹ, đi đâu cũng mang theo.',
      'Giờ kẹp cạnh nó là tấm chụp ruộng của cậu, có cả nhà đứng vẫy tay.',
      ['giachoi', 1],
    ],
  ],
  luna: [
    [
      'Hạt mây',
      'Tớ gieo thử một hạt mây ở góc ruộng nhà cậu. Đừng tưới, nó tự lo được.',
      'Sáng mai mà có sương thì là nó nảy mầm đấy.',
      ['hoa', 5],
    ],
    [
      'Màu rơm',
      'Trong phòng tớ có bức tường vẽ mặt các bạn của tớ.',
      'Hôm qua tớ phải pha thêm màu rơm, để vẽ cậu đứng giữa ruộng.',
      ['bunhin', 1],
    ],
    [
      'Lối ruộng bí',
      'Mẹ tớ bảo thứ mình mong rồi sẽ tới, chỉ là hay tới bằng lối khác.',
      'Tớ mong có bạn lâu lắm. Rồi cậu tới bằng lối ruộng bí.',
      ['xichdu', 1],
    ],
  ],
  fred: [
    [
      'Khách hàng số một',
      'Đây là thẻ khách hàng số một của tiệm. George là số không, vì nó toàn mua chịu.',
      'Có thẻ thì được giảm giá, hoặc được nổ trước. Tớ quên rồi.',
      ['bi', 2],
    ],
    [
      'Viên kẹo ngồi yên',
      'Bọn tớ từng làm kẹo giúp người ta thôi nghịch, rồi thử trên chính mình.',
      'Ngồi yên được bốn phút. Bốn phút dài nhất đời tớ.',
      ['bunhin', 1],
    ],
    [
      'Một câu nghiêm túc',
      'Tớ nói nghiêm túc nhé, chỉ một câu thôi.',
      'Thấy ruộng cậu sáng đèn là tớ biết mình về tới nhà. Xong! Ai hỏi thì tớ chối.',
      ['tuonglun', 1],
    ],
  ],
  george: [
    [
      'Dây nghe lén',
      'Bọn tớ thả dây nghe lén qua khe cửa. Nghe mẹ khen cậu suốt nửa tiếng.',
      'Khen bọn tớ thì được bốn giây. Fred bấm giờ.',
      ['bi', 1],
    ],
    [
      'Chưa nhầm lần nào',
      'Cả nhà ai cũng từng gọi nhầm tớ là Fred. Có hôm chính tớ cũng nhầm.',
      'Cậu thì chưa nhầm lần nào. Tớ có để ý đấy.',
      ['xebi', 1],
    ],
    [
      'Cột thứ ba',
      'Sổ của tiệm xưa nay kẻ hai cột, một cho Fred, một cho tớ.',
      'Bọn tớ mới kẻ thêm cột thứ ba cho cậu. Chưa có tiền đâu, nhưng có cột.',
      ['chongchong', 1],
    ],
  ],
  percy: [
    [
      'Huy hiệu dự phòng',
      'Tôi có một huy hiệu dự phòng, sáng thứ Hai nào cũng đánh bóng.',
      'Bạn giữ hộ tôi nhé. Chỉ là giữ hộ, nhưng cài lên áo thì cũng được.',
      ['den', 2],
    ],
    [
      'Biên bản bữa tối',
      'Tôi từng ghi biên bản một bữa tối ở nhà. Mười chín lần cười, hai lần đổ súp.',
      'Lúc ở xa, tôi đọc nó nhiều hơn mọi báo cáo khác.',
      ['dagach', 10],
    ],
    [
      'Lá thư trong ngăn kéo',
      'Hồi giận bố, tôi viết một lá thư xin lỗi rồi cất trong ngăn kéo.',
      'Hôm qua tôi đưa cho ông. Ông đọc xong, hỏi tôi có muốn xem hộp phích cắm không.',
      ['thungthu', 1],
    ],
  ],
  charlie: [
    [
      'Vết bỏng đau nhất',
      'Vết này do rồng, vết kia cũng do rồng. Còn vết này là khay bánh của mẹ.',
      'Vết của mẹ đau nhất, tại mẹ còn mắng thêm.',
      ['ghe', 2],
    ],
    [
      'Tên con rồng',
      'Con rồng bé nhất trại anh chưa có tên. Nó ăn khỏe, hay ngủ gật giữa bãi cỏ.',
      'Anh lấy tên em đặt cho nó. Là khen đấy.',
      ['gieng', 1],
    ],
    [
      'Cái ba lô',
      'Anh quen ngủ lều, ở đâu lâu là ngứa chân.',
      'Mà lần này anh dỡ ba lô, cất hẳn vào tủ. Mẹ đứng ở cửa nhìn, không nói câu nào.',
      ['boncham', 1],
    ],
  ],
  bill: [
    [
      'Trốn cái kéo',
      'Lần nào anh về mẹ cũng đòi cắt tóc. Anh trốn ra đây với em đấy.',
      'Em thấy mẹ cầm kéo thì huýt sáo hai tiếng nhé.',
      ['bon', 3],
    ],
    [
      'Cánh cửa mộ',
      'Có cánh cửa mộ cả đoàn thử ba ngày không mở được. Hóa ra phải gõ rồi nói xin phép.',
      'Câu đó mẹ dạy anh từ hồi bốn tuổi.',
      ['cay', 1],
    ],
    [
      'Chỗ không đánh dấu',
      'Anh đi nhiều nơi, chỗ nào cũng đánh dấu lên bản đồ.',
      'Chỉ chỗ này là anh để trống. Đường về nhà thì cần gì bản đồ.',
      ['thungthu', 1],
    ],
  ],
  fleur: [
    [
      'Cái bánh bị nghiêng',
      'Hôm đầu tới đây, chị nướng cái bánh bị nghiêng một bên. Chị định giấu đi.',
      'Bác Arthur bảo bánh nghiêng thì hợp với nhà này. Từ đó chị không giấu cái nào nữa.',
      ['hoa', 4],
    ],
    [
      'Tên em trong thư',
      'Tuần nào chị cũng viết thư cho em gái. Dạo này thư nào cũng có tên em.',
      'Gabrielle tưởng em là tên một loại bánh. Chị chưa kịp đính chính.',
      ['ghe', 2],
    ],
    [
      'Giọng của chị',
      'Hồi trước có người cười giọng chị nói. Thế là chị tập nói ít đi.',
      'Ở đây chị nói sai thì cả nhà nói sai theo cho vui. Giờ chị nói suốt ngày.',
      ['xichdu', 1],
    ],
  ],
};
export const AI_THAN = Object.keys(CHUYEN_THAN),
  SO_CHUYEN_THAN = AI_THAN.length * MOC_TIM.length;
/** Những người đang có mặt để kết thân: Fleur chỉ có sau chặng đầu của đám cưới. */
export const aiThan = (s) => AI_THAN.filter((w) => w !== 'fleur' || (s.cuoi?.b ?? 0) >= 1),
  soChuyenThan = (s) => aiThan(s).length * MOC_TIM.length;
export const thanMo = (s) => s.story >= CHUONG2;
export const timCua = (s, w) => Math.max(0, nguyen(s.than?.[w]?.[0]));
export const bacThan = (s, w) => MOC_TIM.filter((m) => timCua(s, w) >= m).length;
export const mocKe = (s, w) => MOC_TIM[bacThan(s, w)] ?? TIM_MAX;
export const daNgheThan = (s) => AI_THAN.reduce((n, w) => n + bacThan(s, w), 0);
const bam = (t) => {
  let h = 7;
  for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0;
  return h;
};
/**
 * Món kèm của một đơn, null là đơn này không có phần Giao đẹp. Tính từ chính đơn đó nên mở lại trại vẫn đúng món ấy.
 */
export function kemDep(s, o) {
  const w = o?.who ?? 'molly',
    T = s.than?.[w];
  if (
    !o ||
    !thanMo(s) ||
    o.id ||
    o.nho ||
    o.lon ||
    o.tra ||
    o.viec ||
    !THICH[w] ||
    timCua(s, w) >= TIM_MAX ||
    (T && nguyen(T[1]) >= nayThan(s))
  )
    return null;
  const L = THICH[w].filter(([k]) => coMon(s, k) && !(k in (o.need ?? {})));
  return L.length ? L[bam(`${o.say}${o.l ?? 0}`) % L.length] : null;
}
/** Đơn cả mâm khó hơn nên được hai tim. */
export const timDon = (o) => (o.them ? 2 : 1);
/** Số tim sẽ được, kể cả hộp bánh Fleur gói (quà trò Xếp Kệ). */
export const timGui = (s, o) => timDon(o) + (s.giup?.tim > 0 ? 1 : 0);
export const duDep = (s, o) => {
  const d = kemDep(s, o);
  return !!d && s.bag[d[0]] >= d[1];
};
/** Gửi món kèm. o, d: đơn vừa giao và món kèm tính TRƯỚC khi giao. moc: chuyện vừa mở (0, 1, 2), null là chưa tới. */
export function guiDep(s, o, d) {
  const w = o.who ?? 'molly';
  if (!d || !(s.bag[d[0]] >= d[1])) return null;
  s.bag[d[0]] -= d[1];
  const tim = timGui(s, o);
  dung(s, 'tim');
  return congTim(s, w, tim);
}
/** Người này hôm nay còn nhận thêm tim được không: chưa đủ mười lăm, và hôm nay chưa được tim nào. */
export const nhanTim = (s, w) => thanMo(s) && timCua(s, w) < TIM_MAX && nguyen(s.than?.[w]?.[1]) < nayThan(s);
/** Cộng tim cho w, vừa chạm mốc thì kể chuyện và tặng món bày sân. */
export function congTim(s, w, tim) {
  const cu = bacThan(s, w);
  s.than = { ...s.than, [w]: [Math.min(TIM_MAX, timCua(s, w) + tim), nayThan(s)] };
  const moi = bacThan(s, w);
  if (moi === cu) return { w, tim: timCua(s, w), moc: null };
  const qua = CHUYEN_THAN[w][moi - 1][3];
  s.co[qua[0]] = stock(s, qua[0]) + qua[1];
  return { w, tim: timCua(s, w), moc: moi - 1, qua };
}
/** Món k đã được tặng mấy cái nhờ thân thiết. */
export const tangThan = (s, k) =>
  AI_THAN.reduce(
    (n, w) => n + CHUYEN_THAN[w].slice(0, bacThan(s, w)).reduce((m, c) => m + (c[3][0] === k ? c[3][1] : 0), 0),
    0,
  );
/**
 * Máy chủ soi: đúng khuôn, không đi lùi, tim không nhiều hơn số đơn đã giao và số ngày đã qua. don: đơn giao thêm,
 * ngay: số ngày nhiều nhất có thể đã qua.
 */
export function kiemThan(cu, s, don, ngay) {
  if (s.than === undefined) return cu.than ? ['di-lui'] : [];
  if (!s.than || typeof s.than !== 'object' || !thanMo(s)) return ['than'];
  for (const [w, T] of Object.entries(s.than))
    if (
      !CHUYEN_THAN[w] ||
      !Array.isArray(T) ||
      T.length !== 2 ||
      !T.every(Number.isInteger) ||
      T[0] < 0 ||
      T[0] > TIM_MAX ||
      T[1] < 0 ||
      T[1] > nayThan(s)
    )
      return ['than'];
  let them = 0;
  for (const w of AI_THAN) {
    const a = timCua(cu, w),
      b = timCua(s, w);
    if (b < a) return ['di-lui'];
    if (b - a > 3 * ngay) return ['than'];
    them += b - a;
  }
  const d = Math.max(0, don);
  return them > 2 * d + Math.min(d, TIM_GIU + (QUA_NGAY + 1) * Math.max(0, ngay)) ? ['than'] : []; // mỗi đơn thêm được một tim nếu có hộp bánh; mỗi ngày nhận tối đa bốn hộp, giữ sẵn tối đa ba
}
