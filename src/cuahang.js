// Cửa hàng Hẻm Xéo: mọi món bày được trong trại ở một chỗ, chia bốn gian. Món mua được thì mua rồi đặt ngay; món phải
// làm mới có thì ghi rõ cách kiếm. Chỉ dựng bảng, còn giá và luật ở rules.js, cap.js.
import * as R from './rules.js';
import {
  CAP_BAN_XE,
  LON,
  QUA_MOC,
  XE,
  capMo,
  capTrai,
  coXe,
  daMua,
  hangXe,
  moRong,
  muaDuoc,
  muaXe,
  tuanTrai,
  THEM,
  datThem,
  themDuoc,
} from './cap.js';
import { DS, TRO } from './luattro.js';
import { nutGhim } from './ghimnap.js';
import { MOC_GIONG } from './laigiong.js';
import { MOC_ANH } from './albumanh.js';
import { CUOI } from './chuongbon.js';
import { CHANG5, MON_HOG, NGUOI_THU, xongChuong } from './hogluat.js';
import { TEN_CHUONG } from './hogchuong.js';
import { DS_XUONG, MON_QUAN, QUA_QUAN, XUONG, daDong, soQuan, xuongMo } from './bepluat.js';
import { DAI, MOC, NAM, TRUOC, quaMoc } from './lichtet.js';

const so = (n) => Math.round(n).toLocaleString('vi-VN');
export const NONG = ['luong', 'gieng', 'tong', 'bunhin', 'den', 'cay'],
  TRANG = ['hoa', 'bon', 'rao', 'raotrang', 'da', 'dagach', 'ghe', 'bi', 'xebi', 'goc'];
export const GIAN = { nha: 'Nhà cửa', trang: 'Trang trí', nong: 'Nông trại', suu: 'Sưu tầm' };
/** Đồ sưu tầm theo nhóm: chỉ những món phải làm mới có, xếp theo lúc người chơi gặp tới. */
const monTen = (dau) => Object.keys(R.ITEMS).filter((k) => k.startsWith(dau));
export const SUU = [
  ['Quà của bạn chơi trò', DS.map((id) => TRO[id].ky[0])],
  ['Theo mùa và cuộc thi', ['conghoa', 'duhe', 'thapbi', 'caythong', 'bigiai', 'phaohoa', 'dentroi']],
  ['Khi sửa sang trại', Object.values(R.NANG).map((n) => n.mon)],
  ['Sổ giống và album', ['kehat', 'bunhinhoa', 'giaanh', 'mayanh', 'lofloo']],
  ['Kim thứ mười', CUOI.map((c) => c.qua).filter(Boolean)],
  ['Làng Hogsmeade', [...MON_HOG, ...MON_QUAN]],
  ['Sáu tiệm ở phố', monTen('vp_')],
  ['Quà của bạn thân', monTen('th_')],
  ['Đồ giỡn ở nhà kho', DS_XUONG],
  ['Quà cấp trại', QUA_MOC.map((q) => q[1])],
  [
    'Hội Tết',
    [
      'neu',
      'canhdao',
      ...new Set(Object.keys(NAM).flatMap((n) => MOC.flatMap((_, i) => Object.keys(quaMoc(i, n).co ?? {})))),
      'banhchung',
      'congden',
    ],
  ],
];
const conTet = (s, nam) => !s.that || s.that.ngay < NAM[nam].mung1 - TRUOC + DAI; // hội năm đó chưa qua
/** Món Tết: việc phải làm trong hội, hoặc mốc Lộc phải chạm. */
function cachTet(k) {
  const i = MOC.findIndex((_, q) => Object.keys(NAM).some((n) => quaMoc(q, n).co?.[k]));
  if (i >= 0) return `Chạm mốc ${MOC[i][0]} Lộc trong hội Tết`;
  return (
    {
      neu: 'Mở hội Tết, 23 tháng Chạp',
      canhdao: 'Xong đủ mười bốn việc của hội Tết',
      banhchung: 'Còn bánh chưng tới hôm hạ nêu',
      congden: 'Nhóm đủ bánh trong nồi chung ngày Tết',
    }[k] ?? ''
  );
}
/** Người viết thư, lúc tên đứng giữa câu. */
const AI_THU = {
  muriel: 'dì Muriel',
  gabrielle: 'Gabrielle',
  lovegood: 'ông Lovegood',
  sprout: 'giáo sư Sprout',
  romania: 'trại rồng Romania',
  mai: 'cô Mai',
};
/** Kiếm món k bằng cách nào. */
export function cachCo(s, k) {
  const it = R.ITEMS[k],
    T = TRO[it.ky],
    moc = (L) => L.find(([, q]) => q.mon === k)?.[0];
  if (T) {
    const n = Math.min(10, s.tro?.rec?.[it.ky]?.xong ?? 0);
    return `Qua màn 10 trò ${T.ten}${n ? `, bạn đang ở màn ${n}` : ''}`;
  }
  if (it.ky === 'nang') {
    const [, n] = Object.entries(R.NANG).find(([, q]) => q.mon === k);
    return `Sửa ${n.vi.replace(/^./, (c) => c.toLowerCase())} lần đầu`;
  }
  if (it.ky === 'tet') return cachTet(k);
  if (it.ky === 'hoi')
    return `Giao đủ giỏ cho ${R.HOI.find((h) => h.mon === k).vi}, ba lần hội thì có một lần tặng món này`;
  if (it.ky === 'cap') return `Trại lên cấp ${QUA_MOC.find((q) => q[1] === k)[0]}, bạn đang ở cấp ${capTrai(s)}`;
  if (it.ky === 'giong') return `Lai được ${moc(MOC_GIONG)} giống lạ`;
  if (it.ky === 'anh') return `Chụp đủ ${moc(MOC_ANH)} thứ cho album`;
  if (it.ky === 'cuoi') return `Xong chặng "${CUOI.find((c) => c.qua === k).ten}"`;
  if (it.ky === 'xuong') {
    const [g, n] = Object.entries(XUONG[k].tu)[0];
    return xuongMo(s)
      ? `Đóng ở xưởng nhà kho, hết ${n} ${R.GOODS[g]}${daDong(s, k) ? '' : ', chưa đóng lần nào'}`
      : `Đóng ở xưởng nhà kho, mở trong chương "${TEN_CHUONG[7]}"`;
  }
  if (MON_QUAN.includes(k)) {
    const i = Object.keys(QUA_QUAN).find((q) => QUA_QUAN[q][k]),
      n = soQuan(s);
    return `Gửi món cho quán Ba Cây Chổi đủ ${i} tuần${n ? `, bạn đã gửi ${n}` : ''}`;
  }
  if (k.startsWith('vp_'))
    return xongChuong(s, 6)
      ? 'Giúp các tiệm ở phố, mỗi tuần một tiệm nhờ ba việc'
      : `Giúp các tiệm ở phố, mở sau chương "${TEN_CHUONG[6]}"`;
  if (k.startsWith('th_')) return 'Làm đủ năm lời nhờ của một người bạn thân mười lăm tim';
  if (it.ky === 'hog') {
    const c = CHANG5.find((q) => q.qua === k),
      ai = Object.keys(NGUOI_THU).find((a) => NGUOI_THU[a].qua === k);
    return c
      ? `Quà của làng, xong chặng ${CHANG5.filter((q) => q.ch === c.ch).indexOf(c) + 1} chương "${TEN_CHUONG[c.ch]}"`
      : ai
        ? `Quà của ${AI_THU[ai]}, gửi đủ năm lá thư thì có`
        : 'Quà của làng Hogsmeade';
  }
  return (
    {
      truyen: 'Giao đủ hàng cho tiệc sinh nhật trong truyện',
      can: 'Cân một món được huy hiệu vàng',
      sao: 'Gom sao ở các trò chơi',
      floo: 'Có khi trại nối được với bạn bè',
      rieng: 'Vật phẩm độc quyền do HPVN trao tặng',
    }[it.ky] ?? ''
  );
}

export class CuaHang {
  /** g: S, open, sheet, snd, hint, icon, luu, lay(k): mở Xây và cầm món k, son(chỗ), sua(), soTrai */
  constructor(g) {
    this.g = g;
    this.gian = 'trang';
  }
  get S() {
    return this.g.S;
  }
  hinh(k) {
    return `<img src="${this.g.icon(`x-${k}`)}" alt="" loading="lazy">`;
  }
  /** Nút của một món bán bằng Sickle: đặt, mua, hoặc nói rõ vì sao chưa mua được. */
  nut(k) {
    const s = this.S,
      it = R.ITEMS[k],
      gia = R.priceOf(s, k),
      co = R.stock(s, k);
    if (it.mot && s.do.some((o) => o.k === k)) return `<button class="go nhe" data-son="${k}">Đổi màu</button>`;
    if (co) return `<button class="go" data-lay="${k}">Đặt</button>`;
    if (k === 'luong' && s.plots.length >= R.maxLuong(s))
      return `<button class="go" disabled>Đủ ${R.maxLuong(s)} luống</button>`;
    if (!muaDuoc(s, k)) return `<button class="go" disabled>Cấp ${it.cap}</button>`;
    return s.xu < gia
      ? `<button class="go" disabled>Thiếu ${so(Math.ceil(gia - s.xu))}</button>`
      : `<button class="go" data-lay="${k}" aria-label="Mua ${R.tenNho(k)}, ${so(gia)} Sickle"><img src="${this.g.icon('xu')}" alt="">${so(gia)}</button>`;
  }
  khoa(it) {
    return `Mở ở cấp ${it.cap}, trại đang cấp ${capTrai(this.S)}`;
  }
  the(k) {
    const s = this.S,
      it = R.ITEMS[k],
      n = R.stock(s, k),
      bay = R.soMon(s, k) - n,
      khoa = !muaDuoc(s, k) && !n && !bay,
      du = s.xu >= R.priceOf(s, k);
    return `<div class="theHang ${khoa ? 'khoa' : ''}" data-mon="${k}">${this.hinh(k)}<b>${it.vi}</b><small>${n ? `Có sẵn ${n} trong khay` : khoa || !du ? `${so(R.priceOf(s, k))} Sickle` : bay ? `Trại đang có ${bay}` : 'Trại chưa có'}</small>${khoa ? `<small class="giup">${this.khoa(it)}</small>` : ''}${k === 'cay' ? `<small class="giup">Mỗi lúc chỉ ${R.CAY_CHIN} cây ra quả</small>` : it.giup ? `<small class="giup">${it.giup}</small>` : ''}${this.nut(k)}${du && !khoa ? '' : nutGhim(s, `mon:${k}`, it.vi)}</div>`;
  }
  nha(k) {
    const s = this.S,
      it = R.ITEMS[k],
      bay = s.do.some((o) => o.k === k),
      khoa = !muaDuoc(s, k) && !R.soMon(s, k);
    return `<div class="canNha ${khoa ? 'khoa' : ''} ${bay ? 'du' : ''}" data-mon="${k}">${this.hinh(k)}<span><b>${it.vi}</b><small>${it.dan}</small>${khoa ? `<small>${this.khoa(it)}</small>` : ''}<small class="gia">${bay ? 'Đã dựng trong trại' : R.stock(s, k) ? 'Đã mua, đang trong khay' : `${khoa ? `Giá ${so(R.priceOf(s, k))} Sickle, c` : 'C'}hiếm ${it.w}\u00a0x\u00a0${it.d}\u00a0ô`}</small></span>${this.nut(k)}${!khoa && s.xu >= R.priceOf(s, k) ? '' : nutGhim(s, `mon:${k}`, it.vi)}</div>`;
  }
  /** Hàng dẫn sang bảng khác. */
  dan(viec, hinh, ten, phu, em = 'Xem') {
    return `<button class="row dt" data-viec="${viec}">${hinh}<span><b>${ten}</b><small>${phu}</small></span><em>${em}</em></button>`;
  }
  gianNha() {
    const s = this.S,
      co = R.NHA_MUA.filter((k) => R.soMon(s, k)).length;
    return `<p class="phu">Nhà để ngắm: đặt đâu cũng được, xoay bốn hướng, đổi màu riêng từng căn. Mỗi trại một căn mỗi kiểu, bạn có ${co} trên ${R.NHA_MUA.length}.</p>${R.NHA_MUA.map((k) => this.nha(k)).join('')}
      ${s.stage >= 1 ? `<h3 class="tieu">Nhà đang có</h3>${this.dan('son:nha', `<img src="assets/mon/k-${s.ao?.nha?.k ?? 'ngoi'}.webp" alt="">`, 'Hang Sóc', 'Thay kiểu mái, đổi màu mái, tường và khung', 'Sửa')}${this.dan('son:kho', this.hinh('kho'), 'Nhà kho', 'Đổi màu mái, ván gỗ và khung', 'Sửa')}` : ''}
      ${
        moRong(s)
          ? `<h3 class="tieu">Công trình lớn</h3><p class="phu">Góp hàng rồi gọi thợ, theo dõi trong Sổ trại.</p>${Object.entries(
              LON,
            )
              .map(([k, d]) => {
                const b = R.bacLon(s, k);
                return this.dan(
                  `lon:${k}`,
                  `<img src="assets/hinh-${k}.webp" alt="">`,
                  d.vi,
                  b ? d.y[b - 1] : capMo(s) >= d.cap ? d.y[0] : `Gọi được thợ từ cấp ${d.cap}`,
                  b === 3 ? 'Đã xong' : 'Xem',
                );
              })
              .join('')}`
          : ''
      }`;
  }
  gianTrang() {
    const s = this.S,
      mo = coXe(s),
      nay = mo ? hangXe(tuanTrai(s)) : [];
    return `<div class="keHang">${TRANG.map((k) => this.the(k)).join('')}</div><h3 class="tieu">Theo xe hàng cuối tuần</h3><p class="phu">${capMo(s) < CAP_BAN_XE || !moRong(s) ? `Xe ghé trại từ cấp ${CAP_BAN_XE}, sau khi xong chương một.` : mo ? 'Xe đang đỗ trong trại. Mỗi tuần ba món, mỗi món một cái.' : 'Xe ghé vào thứ Bảy và Chủ nhật, mỗi tuần ba món khác nhau.'}</p>
      <div class="keHang">${Object.entries(XE)
        .map(([k, gia]) => {
          const n = R.stock(s, k),
            bay = R.soMon(s, k) - n,
            ban = nay.includes(k) && !daMua(s, k);
          return `<div class="theHang ${n || bay || ban ? '' : 'khoa'}" data-mon="${k}">${this.hinh(k)}<b>${R.ITEMS[k].vi}</b><small>${n ? `Có sẵn ${n} trong khay` : bay ? `Trại đang có ${bay}` : `${so(gia)} Sickle`}</small>${n ? `<button class="go" data-lay="${k}">Đặt</button>` : ban ? (s.xu >= gia ? `<button class="go" data-xe="${k}" aria-label="Mua ${R.tenNho(k)}, ${so(gia)} Sickle"><img src="${this.g.icon('xu')}" alt="">${so(gia)}</button>` : `<button class="go" disabled>Thiếu ${so(Math.ceil(gia - s.xu))}</button>`) : `<button class="go" disabled>${nay.includes(k) ? 'Đã mua tuần này' : 'Chờ xe'}</button>`}${n || (ban && s.xu >= gia) ? '' : nutGhim(s, `mon:${k}`, R.ITEMS[k].vi)}</div>`;
        })
        .join('')}</div>${this.themMon()}`;
  }
  /** Món kỷ niệm đã có thì đặt làm thêm được. */
  themMon() {
    const s = this.S,
      L = Object.keys(THEM).filter((k) => themDuoc(s, k));
    if (!moRong(s)) return '';
    return `<h3 class="tieu">Bác Arthur làm thêm</h3><p class="phu">${L.length ? 'Món kỷ niệm nào trại đã có, bác làm thêm được cái nữa y hệt.' : 'Có món kỷ niệm đầu tiên rồi thì bác Arthur làm thêm được cái nữa y hệt. Qua màn 10 ở một trò là có.'}</p>${
      L.length
        ? `<div class="keHang">${L.map((k) => {
            const n = R.stock(s, k),
              gia = THEM[k];
            return `<div class="theHang" data-mon="${k}">${this.hinh(k)}<b>${R.ITEMS[k].vi}</b><small>${n ? `Có sẵn ${n} trong khay` : `Trại đang có ${R.soMon(s, k)}`}</small>${s.xu >= gia ? `<button class="go" data-them="${k}" aria-label="Làm thêm ${R.tenNho(k)}, ${so(gia)} Sickle"><img src="${this.g.icon('xu')}" alt="">${so(gia)}</button>` : `<button class="go" disabled>Thiếu ${so(Math.ceil(gia - s.xu))}</button>`}</div>`;
          }).join('')}</div>`
        : ''
    }`;
  }
  gianNong() {
    const s = this.S;
    return `<div class="keHang">${NONG.map((k) => this.the(k)).join('')}</div>${R.nangMo(s) || moRong(s) ? '<h3 class="tieu">Nâng trại</h3>' : ''}${R.nangMo(s) ? this.dan('sua', this.hinh('kebanh'), 'Sửa sang Hang Sóc', 'Lò, bơm nước, máng cỏ, thùng ủ, hạt giống, chuồng cú') : ''}${moRong(s) ? this.dan('so', this.hinh('luong'), 'Mở thêm đất', 'Bốn khu đất quanh trại, xem trong Sổ trại') : ''}`;
  }
  gianSuu() {
    const s = this.S,
      co = (k) => R.soMon(s, k) > 0,
      tet = Object.keys(NAM).some((n) => conTet(s, n)),
      nhom = SUU.map(([ten, L]) => [ten, L.filter((k) => R.ITEMS[k].ky !== 'tet' || tet || co(k))]).filter(
        ([, L]) => L.length,
      ),
      het = nhom.flatMap((q) => q[1]);
    if (co('bien')) het.push('bien');
    const rieng = Object.keys(R.ITEMS).filter((k) => R.ITEMS[k].ky === 'rieng' && co(k));
    const hang = (k) => {
      const n = R.stock(s, k),
        c = co(k);
      return `<div class="row suu ${c ? 'du' : 'khoa'}" data-mon="${k}">${this.hinh(k)}<span><b>${R.ITEMS[k].vi}</b><small>${c ? (R.ITEMS[k].giup ?? 'Món kỷ niệm của trại') : cachCo(s, k)}</small></span>${n ? `<button class="go" data-lay="${k}">Đặt</button>` : c ? '<em>Đã bày</em>' : ''}</div>`;
    };
    return `<p class="phu">Những món này cái đầu tiên không bán, phải làm mới có. Bạn có ${het.filter(co).length} trên ${het.length}.</p>${nhom.map(([ten, L]) => `<h3 class="tieu">${ten}</h3>${L.map(hang).join('')}`).join('')}${rieng.length ? `<h3 class="tieu">Độc quyền</h3>${rieng.map(hang).join('')}` : ''}${co('bien') ? `<h3 class="tieu">Từ trại cũ</h3>${hang('bien')}` : ''}`;
  }
  /** Mở cửa hàng ở gian đang xem dở, hoặc ở gian được chỉ. mon: cuộn tới đúng món này và cho nó sáng lên. */
  mo(gian = this.gian, mon) {
    if (gian === 'nha')
      for (const k of R.NHA_MUA)
        if (!R.soMon(this.S, k) && muaDuoc(this.S, k) && this.S.xu >= R.priceOf(this.S, k)) this.g.tai(k); // tải sẵn căn mua nổi, bấm mua là cầm được ngay
    this.gian = gian;
    const s = this.S,
      than = { nha: 'gianNha', trang: 'gianTrang', nong: 'gianNong', suu: 'gianSuu' }[gian];
    this.g.open(
      `<div class="dauTiem"><img src="${this.g.icon('x-tiemweasley')}" alt=""><div><h2>Cửa hàng Hẻm Xéo</h2><p>Bạn có <b>${so(Math.floor(s.xu))}</b> Sickle</p></div></div><div class="gianHang" role="tablist" aria-label="Gian hàng">${Object.entries(
        GIAN,
      )
        .map(([k, ten]) => `<button role="tab" data-gian="${k}" aria-selected="${k === gian}">${ten}</button>`)
        .join('')}</div><div class="than" role="tabpanel">${this[than]()}</div>`,
      (b) => {
        b.classList.add('tiem');
        this.g.sheet.addEventListener('close', () => b.classList.remove('tiem'), { once: true });
        b.onclick = (e) => {
          const n = e.target.closest('button'),
            d = n?.dataset;
          if (!d || n.disabled || !b.classList.contains('tiem')) return;
          const { snd, sheet } = this.g;
          if (d.gian) {
            if (d.gian !== this.gian) {
              snd.tick();
              this.mo(d.gian);
              b.querySelector('[aria-selected=true]')?.focus({ preventScroll: true });
            }
          } else if (d.lay) {
            sheet.close();
            this.g.lay(d.lay);
          } else if (d.son) {
            sheet.close();
            this.g.son(d.son);
          } else if (d.them)
            this.g.hoiTra(
              `Làm thêm ${R.tenNho(d.them)}`,
              THEM[d.them],
              () => {
                if (!datThem(this.S, d.them)) return snd.no();
                snd.coin();
                snd.win();
                this.g.luu();
                const y = sheet.scrollTop;
                this.mo();
                sheet.scrollTop = y;
                this.g.hint(`${R.ITEMS[d.them].vi} nằm trong khay Xây rồi.`, 3.5);
              },
              () => this.mo(),
            );
          else if (d.xe)
            this.g.hoiTra(
              `Mua ${R.tenNho(d.xe)}`,
              XE[d.xe],
              () => {
                if (!muaXe(this.S, d.xe)) return snd.no();
                snd.coin();
                snd.win();
                this.g.luu();
                const y = sheet.scrollTop;
                this.mo();
                sheet.scrollTop = y;
              },
              () => this.mo(),
            );
          else if (d.viec) {
            snd.pop();
            const [v, k] = d.viec.split(':');
            if (v === 'son') {
              sheet.close();
              this.g.son(k);
            } else if (v === 'sua') this.g.sua();
            else if (v === 'lon') this.g.soTrai.lon(k);
            else this.g.soTrai.mo();
          }
        };
        const o = mon && b.querySelector(`[data-mon="${mon}"]`);
        if (o) {
          o.classList.add('sangMon');
          requestAnimationFrame(() => o.scrollIntoView({ block: 'center' }));
        }
      },
    );
  }
}
