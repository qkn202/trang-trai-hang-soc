// Khay Xây: món nào nằm ngăn nào, tìm theo tên. Hàm thuần, không đụng tới màn hình.
import * as R from './rules.js';

const tach = (c) => c.split(' ');
/**
 * Các ngăn theo thứ tự hiện ra. Món mới thêm vào ITEMS phải ghi vào đúng một ngăn, quên thì bài kiểm báo hỏng. Chậu
 * giống lạ (chau_…) nhiều nên xếp theo đầu tên.
 */
export const NGAN = {
  trong: [
    'Trồng trọt',
    tach(
      'luong gieng cay bunhin tong tuhat kehat bomnuoc khomco uphan bunhin2 bunhinhoa gx_bunhin th_charlie vp_bunhin',
    ),
  ],
  duong: ['Đường và rào', tach('rao raotrang gx_rao da dagach gx_gach conghoa caudoi congden congco')],
  hoa: ['Hoa và cây', tach('hoa bon gx_bon bonngay canhdao maivang quat caythong')],
  den: ['Đèn', tach('den bi gx_den gx_bi coden denga odenmau muvui dentet dengiay denbuucuc densach dentroi th_harry')],
  ban: [
    'Bàn ghế và đồ chơi',
    tach(
      'ghe goc xebi banan gx_ghe gheban ghemuriel vong xichdu sannhay kegiavi bepkeo kebanh kekeo chongchong chongbay gx_chong tuonglun gx_lun giachoi beca boncham gx_chim thungthu hopthu gx_thu thungbia duhe lofloo giaanh mayanh phaohoa phaotim gx_phao vp_ban vp_ghe vp_san vp_keo vp_phao vp_hong vp_thung vp_hop th_molly th_ron th_ginny th_luna th_fleur th_george',
    ),
  ],
  nha: [
    'Nhà',
    tach(
      'choitra thapcu nhacay nhahagrid tiemweasley leutrai leurong leucuoi chuongcu lo ga chuong kho vac cupnha chuongcuu que coixay nhakinh sanbong hangsoc xebay',
    ),
  ],
  qua: [
    'Quà và kỷ niệm',
    tach(
      'bien cotco quanco trungrong tunho kinhlup dongho otrung trungda bando minphale bigiai thapbi banhcuoi dongho10 dongholang daiphun kinhthienvan phuonghoang cupvang neu nguqua noibanh banhchung tuongde vp_thap vp_kinh vp_soi th_arthur th_hagrid th_hermione th_percy th_bill th_fred',
    ),
  ],
};
const O = new Map(Object.entries(NGAN).flatMap(([n, [, L]]) => L.map((k) => [k, n])));
export const nganCua = (k) => O.get(k) ?? (k.startsWith('chau_') ? 'hoa' : null);
/** Món nào chưa có ngăn, có hai ngăn, hay ghi tên không còn trong trại. Rỗng là đúng. */
export function soatNgan(ten = Object.keys(R.ITEMS)) {
  const dem = {};
  for (const [, L] of Object.values(NGAN)) for (const k of L) dem[k] = (dem[k] ?? 0) + 1;
  return [
    ...ten.filter((k) => !nganCua(k)).map((k) => `${k} chưa có ngăn`),
    ...Object.keys(dem)
      .filter((k) => dem[k] > 1)
      .map((k) => `${k} nằm hai ngăn`),
    ...Object.keys(dem)
      .filter((k) => !ten.includes(k))
      .map((k) => `${k} không có trong trại`),
  ];
}
/** Bỏ dấu, chữ thường: gõ "den bao" cũng ra Đèn bão. */
export const khongDau = (t) =>
  t
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
const TEN = new Map();
const tenTim = (k) => {
  let t = TEN.get(k);
  if (!t) TEN.set(k, (t = ` ${khongDau(R.ITEMS[k].vi)}`));
  return t;
};
/**
 * Các món trong L khớp chữ đang gõ. Chữ nào cũng phải là đầu một tiếng trong tên; không có thì nới ra khớp giữa tiếng.
 * Gõ có dấu thì món trùng cả dấu đứng trước.
 */
export function timMon(L, chu) {
  const q = khongDau(chu);
  if (!q) return [];
  const T = q.split(' '),
    dau = L.filter((k) => T.every((t) => tenTim(k).includes(` ${t}`))),
    ra = dau.length ? dau : L.filter((k) => tenTim(k).includes(q)),
    goc = chu.trim().toLowerCase(),
    hang = (k) => (R.ITEMS[k].vi.toLowerCase().includes(goc) ? 0 : 2) + (tenTim(k).startsWith(` ${q}`) ? 0 : 1);
  return ra
    .map((k, n) => [k, hang(k), n])
    .sort((a, b) => a[1] - b[1] || a[2] - b[2])
    .map(([k]) => k);
}
export { CO_BAN, hangGon } from './haygon.js';
