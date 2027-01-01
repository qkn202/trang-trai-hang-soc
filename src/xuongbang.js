// Xưởng trong nhà kho: Fred và George sơn lại đồ cũ thành đồ giỡn, mỗi ngày ba món, đổi bằng nông sản dư. Luật ở
// bepluat.js, chữ ở hogtruyen6.js.
// Chỉ tải khi mở bảng lần đầu (HogBang.moXuong). Đóng xong thì món nằm trong khay Xây, trò của nó khi chạm vào thì ở
// dogion.js.
import { GOODS, ITEMS, soMon, stock, tenNho } from './rules.js';
import { DS_XUONG, XUONG, XUONG_NGAY, daDong, dongDo, dongDuoc, xuongCon, xuongMo } from './bepluat.js';

export class XuongBang {
  /** bang: HogBang (hogbang.js), cho mượn g, lời đã ghép và cách vẽ lại bảng. */
  constructor(bang) {
    this.bang = bang;
    this.bao = '';
    this.moiDong = null;
  }
  get g() {
    return this.bang.g;
  }
  get S() {
    return this.bang.g.S;
  }
  get giu() {
    return this.S.order?.need ?? {};
  }
  mo() {
    const { g, S: s } = this;
    if (!xuongMo(s))
      return g.open(
        `<div class="hogQuan speaker">${g.hinh('kho')}<div><h2>Nhà kho</h2><p>Cửa khép hờ, bên trong có tiếng thì thầm rồi một tiếng bụp nhỏ. Truyện của làng đi thêm một đoạn nữa thì hai anh em mới cho vào.</p></div></div><button class="plain" data-ra>Đóng</button>`,
        (b) => this.bang.nghe(b, { ra: () => g.sheet.close() }),
      );
    this.bao = '';
    this.moiDong = null;
    this.ve();
  }
  ve() {
    const { g, S: s } = this,
      X = this.bang.loi.XUONG_LOI,
      con = xuongCon(s),
      n = DS_XUONG.filter((k) => daDong(s, k)).length;
    g.open(
      `<div class="hogQuan speaker xuongDau">${g.hinh('fred')}<div><h2>Xưởng đồ giỡn</h2><p>${n} trên ${DS_XUONG.length} kiểu đã có</p></div></div><p class="xuongLoi">“${con ? (X?.mo ?? 'Đồ cũ, thêm ít nông sản dư là thành đồ giỡn.') : (X?.het ?? 'Đủ ba món rồi, hôm nay nghỉ thôi em.')}”</p>
      <p class="xuongCon"><span class="cham">${Array.from({ length: XUONG_NGAY }, (_, i) => `<i class="${i < con ? 'on' : ''}"></i>`).join('')}</span>${con ? `Hôm nay còn đóng được ${con} món` : 'Mai xưởng mở lại'}</p><p class="hogBao" role="status">${this.bao}</p>
      <div class="keHang xuongKe">${DS_XUONG.map((k) => this.the(k)).join('')}</div><button class="plain hogSang" data-xay>Mở khay Xây</button>`,
      (b) => this.bang.nghe(b, { dong: (k) => this.dong(k), xay: () => g.xay() }),
    );
  }
  the(k) {
    const s = this.S,
      [[h, n]] = Object.entries(XUONG[k].tu),
      kho = s.bag[h] ?? 0,
      du = kho - (this.giu[h] ?? 0) >= n,
      giu = !du && kho >= n,
      khay = stock(s, k),
      da = daDong(s, k),
      het = !xuongCon(s);
    return `<div class="theHang ${this.moiDong === k ? 'vuaGiao' : ''}" data-mon="${k}">${this.g.hinh(k)}<b>${ITEMS[k].vi}</b><small>${this.bang.loi.DO_GION?.[k] ?? ''}</small><small class="giup">${khay ? `Trong khay có ${khay}` : da ? `Đã đóng ${da}, trong sân có ${soMon(s, k)}` : ''}</small>
      <span class="xuongGia">${this.bang.canCo({ [h]: n })}</span>${giu ? `<small>Đang giữ ${GOODS[h]} cho việc của ${this.g.ten(s.order.who)}</small>` : ''}<button class="go" data-dong="${k}" aria-label="Đóng ${tenNho(k)}, hết ${n} ${GOODS[h]}" ${dongDuoc(s, k, this.giu) ? '' : 'disabled'}>${het ? 'Mai nhé' : du ? 'Đóng' : 'Chưa đủ'}</button></div>`;
  }
  dong(k) {
    const { g, S: s } = this;
    if (!dongDuoc(s, k, this.giu) || !dongDo(s, k)) return g.snd.no();
    g.luu();
    g.snd.go();
    g.snd.no2();
    setTimeout(() => g.snd.win(), 260);
    g.rung?.(14);
    const L = this.bang.loi.XUONG_LOI?.xong ?? ['Xong rồi!'],
      n = DS_XUONG.reduce((a, q) => a + daDong(s, q), 0);
    this.moiDong = k;
    this.bao = `“${L[(n - 1) % L.length]}” ${ITEMS[k].vi} nằm trong khay Xây.`;
    this.bang.lai(() => this.ve());
    if (!g.calm())
      this.bang.than
        .querySelector(`[data-mon="${k}"] img`)
        ?.animate(
          [{ transform: 'scale(.6) rotate(-8deg)' }, { transform: 'scale(1.18) rotate(4deg)' }, { transform: 'none' }],
          { duration: 460, easing: 'cubic-bezier(.3,1.5,.5,1)' },
        );
  }
}
