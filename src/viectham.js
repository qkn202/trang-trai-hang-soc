// Lớp hình của việc lúc đi thăm: hàng nút ở trại bạn (ăn vặt, tìm đồ, đóng dấu, khen góc), món giấu trong sân, huy hiệu
// trên biển trại, và ba bảng: sổ khách, đồ giấu, đề tuần.
// Luật ở thamviec.js. Chỉ tải khi trại đã có lò sưởi Floo và máy chủ khai báo `friends2` (bản thử thì bạn học do máy
// dựng đáp lại).
import * as THREE from '../vendor/three.min.js';
import { sanGa } from './actors.js';
import { tuanTrai, ngayTrai } from './cap.js';
import { groundY } from './dat.js';
import { mauNha, sach, truoc } from './dauban.js';
import { themHang } from './ngan.js';
import { ITEMS, center } from './rules.js';
import * as V from './thamviec.js';

const $ = (s) => document.querySelector(s),
  thuong = (t) => t.replace(/^./, (c) => c.toLowerCase());
/** [hình, tên, lời kể lúc tìm ra]. Đồ do Fred và George nghĩ ra. */
const VAT = {
  phao: ['x-phaotim', 'Pháo hắt hơi', 'Châm lửa thì nó hắt hơi ba cái, xin lỗi, rồi mới nổ.'],
  kinh: ['x-kinhlup', 'Kính soi chuyện cũ', 'Soi vào đâu cũng thấy chỗ ấy năm phút trước. Toàn thấy mình đang cúi.'],
  len: ['len', 'Cuộn len tự rối', 'Gỡ xong một nút, nó tự thắt hai nút. Bác Molly cấm đem vào nhà.'],
  banh: ['banh', 'Bánh kêu cót két', 'Cắn một miếng là nó kêu như cửa kho. Hết ăn vụng ban đêm.'],
  lun: ['x-gx_lun', 'Thần lùn gật gù', 'Hỏi gì nó cũng gật. Ron hỏi ý kiến nó suốt tuần rồi.'],
  chong: ['x-gx_chong', 'Chong chóng cãi gió', 'Gió thổi xuôi thì nó quay ngược, cho bõ ghét.'],
  bi: ['x-gx_bi', 'Quả bí biết ngáp', 'Nó ngáp một cái, cả chuồng gà ngáp theo.'],
  nuoc: ['nuoc', 'Nước táo đổi giọng', 'Uống một ngụm, nói giọng ông cụ tới tận bữa trưa.'],
  tao: ['tao', 'Táo giả vờ hỏng', 'Bên ngoài xấu xí, bên trong ngọt lịm. Không ai thèm giành.'],
  thu: ['x-hopthu', 'Hộp thư nói leo', 'Bỏ thư vào, nó đọc to rồi góp thêm ý kiến.'],
  anh: ['x-mayanh', 'Máy ảnh chụp trượt', 'Chụp ai cũng chỉ ra cái mũi. Fred bảo đó là nghệ thuật.'],
  keo: ['keo', 'Kẹo nhuộm tóc', 'Ngậm một viên, tóc xanh lè tới bữa tối. Bác Molly chưa biết.'],
};
const DAU = {
  cu: ['cu', 'Cú đưa thư'],
  phuong: ['x-phuonghoang', 'Phượng hoàng'],
  bi: ['x-bi', 'Bí khắc'],
  xe: ['xe', 'Xe bay'],
  aolen: ['aolen', 'Áo len'],
  lun: ['x-tuonglun', 'Thần lùn'],
  hoa: ['x-hoa', 'Bụi hoa'],
  khien: ['cup', 'Cúp'],
};
const DE = {
  docsach: ['Góc đọc sách dưới đèn', 'Hai ngọn đèn thì đọc truyện ma mới đủ can đảm.'],
  loive: ['Lối về có đèn', 'Đi làm về khuya, thấy đèn nhà là hết mệt.'],
  bidem: ['Vườn bí ban đêm', 'Bí cười, đèn sáng, thần lùn chạy mất dép.'],
  trabengieng: ['Uống trà bên giếng', 'Nước lấy ngay cạnh chỗ ngồi. Quá tiện!'],
  raohoa: ['Hàng rào nở hoa', 'Rào để ngăn gà, hoa để gà khỏi buồn.'],
  xomong: ['Xóm ong bận rộn', 'Ong nhà ta đi làm sớm hơn cả bác.'],
  honchuyen: ['Chỗ ngồi hóng chuyện', 'Hai cái ghế là đủ cho mọi chuyện trên đời.'],
  canhlua: ['Bù nhìn gác đêm', 'Có đèn thì bù nhìn đỡ sợ. Nó nhát lắm.'],
  trua: ['Giấc trưa dưới bóng cây', 'Bác ngủ thử rồi. Táo rơi trúng đầu một lần thôi.'],
  chocu: ['Bãi đáp cho cú', 'Errol cần một chỗ đáp dễ nhìn. Rất dễ nhìn.'],
  truocngo: ['Ngõ hoa đón khách', 'Khách chưa vào nhà đã muốn ở lại.'],
  bocui: ['Góc chẻ củi', 'Gốc cây, tán cây, hàng rào. Dân Muggle cũng bày thế.'],
  tiecbi: ['Tiệc bí ngoài vườn', 'Bí làm khách, mình làm chủ. Khách ăn ít, rất hay.'],
  ngamsao: ['Ghế ngắm sao', 'Hai ghế, một bụi hoa, và một bầu trời miễn phí.'],
  bogieng: ['Bờ giếng lát đá', 'Lát đá quanh giếng thì ủng của Ron đỡ dính bùn.'],
  ongtao: ['Ong trong vườn cây', 'Ong gần cây thì cây vui, ong cũng vui.'],
};
/** Tên từng loại món, và cách đếm. */
const LOAI = {
  den: 'đèn',
  ghe: 'ghế',
  ban: 'bàn hoặc gốc chẻ củi',
  hoa: 'hoa',
  cay: 'cây',
  rao: 'hàng rào',
  duong: 'ô đường lát',
  bi: 'bí khắc đèn',
  nuoc: 'giếng hoặc bồn nước',
  ong: 'tổ ong',
  rom: 'bù nhìn',
};
const HONG = ['#ff8fa3', '#ffd0da', '#ffe27a'];
const LOI = {
  LIMIT: 'Hôm nay bạn làm việc này rồi, mai ghé lại nhé.',
  NOT_NEEDED: 'Trại này vừa đổi khác rồi, lần sau nhé.',
  HOST_FULL: 'Hôm nay trại này đón đủ khách rồi, mai ghé lại nhé.',
  NOT_FOUND: 'Trại này vừa đóng cửa.',
};
/** Gần món giấu tới đâu thì nói câu nào: [mét, lời, màu hạt sáng]. */
const NONG = [
  [1.9, 'Nóng rẫy! Ngay quanh đây thôi.', ['#ff5a36', '#ffc23c']],
  [3.6, 'Nóng rồi.', ['#ff8a4c', '#ffd27a']],
  [6, 'Ấm lên một chút.', ['#ffd27a', '#fff1d6']],
  [9, 'Còn lạnh lắm.', ['#a9d8ea', '#e6f6fb']],
  [99, 'Lạnh ngắt như hầm rượu.', ['#7fb7e6', '#dff1ff']],
];

export class ViecTham {
  /**
   * g: nhaMinh() trại mình, trai() trại đang hiện, khach() { ban } lúc đi thăm, mang (treat, find, stamp, praise) hoặc
   * null ở bản thử, scene, bien (tấm biển trên mái), toScreen, ground, zoom(), cow, hens, datMoi, bits, snd, hint,
   * open, sheet, icon(khoá), pic(người), gio(), luu(), moXay(món), nhin(x, z), nhinNha() ngắm tấm biển một lúc,
   * meoMoi(mã), layGhe() thư của bạn học vừa ghé, xong() sau khi có quà
   */
  constructor(g) {
    this.g = g;
    this.k = null;
    this.tim = false;
    this.t = 0;
    const e = (this.e = document.createElement('div'));
    e.className = 'viecT';
    e.setAttribute('role', 'group');
    e.setAttribute('aria-label', 'Việc ở trại bạn');
    e.innerHTML = [
      ['anvat', 'banh', 'Ăn vặt'],
      ['tim', 'x-kinhlup', 'Tìm đồ'],
      ['dau', 'cu', 'Đóng dấu'],
      ['khen', 'x-hoa', 'Khen góc'],
    ]
      .map(([k, h, t]) => `<button data-viec="${k}">${this.anh(h)}<span>${t}</span></button>`)
      .join('');
    $('#tham nav').before(e);
    e.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        g.snd.start();
        g.snd.pop();
        this.bam(b.dataset.viec);
      };
    });
    this.vat = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, alphaTest: 0.3, fog: false }));
    this.vat.visible = false;
    this.vat.center.set(0.5, 0.06);
    g.scene.add(this.vat);
    this.treo();
    themHang({
      ma: 'debay',
      ngan: 'tuan',
      thu: 46,
      ve: (s) => this.hangDe(s),
      du: (s) => !!s.ban && !V.huyHieu(s) && this.goc(s).dat,
      mo: () => this.bangDe(),
    });
    themHang({
      ma: 'dogiau',
      ngan: 'duong',
      thu: 46,
      ve: (s) =>
        s.ban && V.soVat(s) < V.VAT.length
          ? {
              hinh: 'x-kinhlup',
              ten: 'Đồ giấu của Fred và George',
              nho: V.soVat(s)
                ? `Đã tìm ra ${V.soVat(s)} trên ${V.VAT.length} món ở trại bạn`
                : 'Mỗi trại bạn giấu một món, mỗi ngày một chỗ',
              nut: 'Xem',
            }
          : null,
      mo: () => this.bangVat(),
    });
  }
  anh(k) {
    return `<img src="${this.g.icon(k)}" alt="">`;
  }
  /** Góc khá nhất theo đề tuần này, chỉ tính lại khi sân đổi. */
  goc(s) {
    const w = tuanTrai(s);
    let h = w * 31 + s.do.length;
    for (const o of s.do)
      h = (Math.imul(h, 31) + o.i * 97 + o.j * 13 + (o.r | 0) + o.k.length * 7 + o.k.charCodeAt(0)) | 0;
    if (this.gk !== h) {
      this.gk = h;
      this.gn = V.gocDe(s, V.deTuan(w));
    }
    return this.gn;
  }

  /* ---- lúc đang ở trại bạn ---- */
  /** Vừa sang trại b. */
  vao() {
    const g = this.g,
      b = g.khach()?.ban;
    if (!b) return;
    this.k = b;
    this.tim = false;
    this.trat = 0;
    this.nhac = 0;
    const s = g.nhaMinh(),
      ngay = ngayTrai(s);
    this.cho = V.daLam(s, 'tim', b.uid) ? null : V.vatGiau(g.trai(), b.uid, ngay);
    this.huy = g.trai().tham?.de?.tuan === tuanTrai(s);
    this.bayVat();
    document.body.classList.add('coViec');
    this.ve();
    if (g.meoMoi('thamviec'))
      setTimeout(() => {
        if (this.k === b && !g.sheet.open)
          g.hint('Ở trại bạn giờ có việc để làm: cho thú ăn vặt, tìm đồ Fred và George giấu, đóng dấu vào sổ.', 7);
      }, 8500);
  }
  ra() {
    this.k = null;
    this.tim = false;
    this.cho = null;
    this.vat.visible = false;
    this.treo();
    document.body.classList.remove('coViec');
  }
  ve() {
    const s = this.g.nhaMinh(),
      u = this.k?.uid;
    if (!u) return;
    const an = { anvat: false, tim: !this.cho && !V.daLam(s, 'tim', u), dau: false, khen: !this.huy };
    this.e.querySelectorAll('button').forEach((b) => {
      const k = b.dataset.viec,
        da = V.daLam(s, k, u);
      b.hidden = an[k];
      b.classList.toggle('xong', da);
      b.setAttribute('aria-pressed', k === 'tim' && this.tim);
      b.setAttribute('aria-label', `${b.querySelector('span').textContent}${da ? ', xong rồi' : ''}`);
    });
    const h = $('#tham header');
    h.querySelector('.huyT')?.remove();
    if (this.huy)
      h.insertAdjacentHTML(
        'beforeend',
        `<em class="huyT" role="img" aria-label="Trại này đạt đề bày trại tuần này">${HUY}</em>`,
      );
    this.treo();
  }
  bayVat() {
    const c = this.cho;
    this.vat.visible = !!c;
    if (!c) return;
    const [x, z] = center(ITEMS.da, { ...c, r: 0 });
    c.x = x;
    c.z = z;
    const src = this.g.icon(VAT[c.id][0]);
    if (this.src !== src) {
      this.src = src;
      this.vat.material.map?.dispose();
      const t = new THREE.TextureLoader().load(src);
      t.colorSpace = THREE.SRGBColorSpace;
      this.vat.material.map = t;
      this.vat.material.needsUpdate = true;
    }
    this.vat.position.set(x, groundY(x, z), z);
    this.vat.scale.setScalar(0.62);
  }
  bam(k) {
    const g = this.g,
      s = g.nhaMinh(),
      u = this.k?.uid;
    if (!u) return;
    if (V.daLam(s, k, u)) {
      g.hint(
        {
          anvat: 'Hôm nay mấy con thú ở đây ăn vặt rồi. No thì mới ngoan.',
          tim: `Hôm nay bạn đã tìm ra món giấu ở đây. Sổ có ${V.soVat(s)} trên ${V.VAT.length} món.`,
          dau: 'Hôm nay sổ của trại này đã có dấu của bạn.',
          khen: 'Tuần này bạn đã khen góc này rồi.',
        }[k],
        3.5,
      );
      return;
    }
    if (k === 'anvat') {
      if (this.moi) return void this.choAn('bo');
      this.moi = true;
      g.nhin(g.cow.pos.x, g.cow.pos.z);
      g.hint(
        `Chạm vào con vật bạn muốn cho ăn. ${[
          ['bo', 'Bò'],
          ['ga', 'gà'],
          ['cuu', 'cừu'],
        ]
          .filter(([c]) => V.coCon(g.trai(), c))
          .map(([, t]) => t)
          .join(', ')} đều ngóng cả.`,
        5,
      );
      return;
    }
    if (k === 'tim') {
      this.tim = !this.tim;
      this.ve();
      g.hint(
        this.tim
          ? 'Chạm chỗ nào trong sân cũng được, bạn sẽ biết mình đang nóng hay lạnh.'
          : 'Cất kính lúp. Món giấu vẫn nằm đâu đó trong sân.',
        4.5,
      );
      return;
    }
    if (k === 'dau') return this.bangDau();
    void this.khen();
  }
  /** Gửi một việc cho máy chủ; bản thử thì tự đáp. Trả về null khi chưa xong và đã nói lý do. */
  async goi(viec, ...a) {
    const g = this.g,
      s = g.nhaMinh(),
      u = this.k.uid;
    try {
      return g.mang
        ? await g.mang[{ anvat: 'treat', tim: 'find', dau: 'stamp', khen: 'praise' }[viec]](u, ...a)
        : { ok: true, vat: V.vatCua(u, ngayTrai(s)) };
    } catch (e) {
      console.warn('chưa làm được', viec, e);
      if (e.code === 'LIMIT') {
        if (viec === 'khen') V.ghiKhen(s, u);
        else V.ghiLam(s, viec, u);
        g.luu();
      }
      g.snd.no();
      g.hint(LOI[e.code] ?? 'Mạng chập chờn, thử lại sau nhé.', 4);
      this.ve();
      return null;
    }
  }
  /** Cho con c ăn vặt: nó mừng ngay, chủ trại thấy tên khách khi về. */
  async choAn(c) {
    const g = this.g,
      s = g.nhaMinh(),
      b = this.k;
    if (this.ban || V.daLam(s, 'anvat', b.uid)) return;
    this.ban = true;
    this.mung(c);
    const r = await this.goi('anvat', c);
    this.ban = false;
    if (!r || this.k !== b) return;
    V.ghiLam(s, 'anvat', b.uid);
    this.moi = false;
    g.luu();
    this.ve();
    g.hint(
      `${{ bo: `Bò nhà ${b.ten} nhai rau ráu, mắt lim dim.`, ga: `Gà nhà ${b.ten} tranh nhau từng hạt, rồi nhìn bạn đợi thêm.`, cuu: `Cừu nhà ${b.ten} ăn xong dụi đầu vào tay bạn.` }[c]} ${b.ten} sẽ biết bạn ghé.`,
      5,
    );
  }
  mung(c) {
    const g = this.g,
      [x, y, z] = this.cua(c)[0] ?? [g.cow.pos.x, 1.2, g.cow.pos.z];
    if (c === 'bo') {
      g.cow.pet();
      g.snd.moo();
    } else if (c === 'ga') {
      g.snd.ga();
      for (const h of g.hens.all) {
        h.goal = null;
        h.peck = 3;
      }
    } else {
      g.snd.be();
      for (const q of g.datMoi.cuu) q.vui = 1.5;
    }
    g.bits.burst(x, y + 0.5, z, 18, HONG, { up: 2.4, out: 1, size: 0.07, g: 1, life: 1.4 });
    g.bits.burst(x, y + 0.2, z, 8, ['#e8b45a', '#f6dc9a'], { up: 1.6, size: 0.04, life: 0.8 });
  }
  /** Chỗ đứng của từng con trong một loài, để biết ngón tay chạm trúng con nào. */
  cua(c) {
    const g = this.g;
    if (!V.coCon(g.trai(), c)) return [];
    if (c === 'bo') return [[g.cow.pos.x, 0.8, g.cow.pos.z]];
    if (c === 'ga')
      return g.hens.all
        .filter((h) => h.s.visible)
        .map((h) => sanGa(h.x, h.z))
        .map(([x, z]) => [x, 0.35, z]);
    return g.datMoi.tamCuu() ? g.datMoi.cuu.map((q) => [q.x, 0.55, q.z]) : [];
  }
  /** Chạm vào sân trại bạn. Trả về true nếu cú chạm là của phần này. */
  cham(px, py) {
    const g = this.g;
    if (!this.k) return false;
    const z0 = Math.max(1, g.zoom()),
      xa = (x, y, z) => {
        const [a, b] = g.toScreen(x, y, z);
        return Math.hypot(a - px, b - py);
      },
      c = this.cho;
    if (c && xa(c.x, 0.28, c.z) < 28 * z0) {
      g.snd.start();
      void this.layVat();
      return true;
    }
    if (this.tim && c) {
      g.snd.start();
      const [x, z] = g.ground(px, py),
        d = Math.hypot(x - c.x, z - c.z);
      if (d < 0.7) {
        void this.layVat();
        return true;
      }
      const [, loi, mau] = NONG.find(([m]) => d < m);
      g.snd.tick();
      g.bits.burst(x, 0.3, z, 12, mau, { up: 1.8, size: 0.055, g: 3, life: 0.8 });
      g.hint((this.trat += 1) >= 6 && d < 3.6 ? `${loi} Nhìn kỹ dưới đất, nó vừa loé lên đấy.` : loi, 3);
      if (d < 3.6) this.nhac = 0.01;
      return true;
    }
    if (!V.daLam(g.nhaMinh(), 'anvat', this.k.uid))
      for (const q of ['ga', 'cuu', 'bo'])
        if (this.cua(q).some(([x, y, z]) => xa(x, y, z) < (q === 'bo' ? 50 : 30) * z0)) {
          g.snd.start();
          void this.choAn(q);
          return true;
        }
    return false;
  }
  async layVat() {
    const g = this.g,
      s = g.nhaMinh(),
      b = this.k,
      c = this.cho;
    if (!c || this.ban) return;
    this.ban = true;
    g.bits.burst(c.x, 0.5, c.z, 26, ['#ffe27a', '#ff8fa3', '#9be0c8', '#fff6cf'], {
      up: 3,
      out: 1.5,
      size: 0.06,
      life: 1.3,
      g: 4,
    });
    g.snd.pop();
    const r = await this.goi('tim');
    this.ban = false;
    if (!r || !VAT[r.vat]) return;
    const q = V.ghiTim(s, b.uid, r.vat);
    g.luu();
    if (this.k !== b) return;
    this.cho = null;
    this.vat.visible = false;
    this.tim = false;
    this.ve();
    if (!q) return;
    if (q.moi) {
      g.snd.win();
      this.bangVat(q);
    } else g.hint(`Lại là ${thuong(VAT[q.id][1])}. Món này sổ bạn có rồi, George cười khúc khích đâu đó.`, 4.5);
  }
  bangDau() {
    const g = this.g,
      b = this.k;
    g.open(
      `<h2>Đóng dấu vào sổ của ${sach(b.ten)}</h2><p>Chọn một con dấu. ${sach(b.ten)} sẽ thấy dấu cùng tên bạn khi mở sổ khách.</p><div class="dauT">${V.DAU.map((k) => `<button data-d="${k}">${this.anh(DAU[k][0])}<b>${DAU[k][1]}</b></button>`).join('')}</div>`,
      (x) =>
        x.querySelectorAll('[data-d]').forEach((n) => {
          n.onclick = async () => {
            g.sheet.close();
            if (this.ban) return;
            this.ban = true;
            const r = await this.goi('dau', n.dataset.d);
            this.ban = false;
            if (!r) return;
            V.ghiLam(g.nhaMinh(), 'dau', b.uid);
            g.luu();
            g.snd.pop();
            this.ve();
            g.hint(`Cộp! Dấu ${thuong(DAU[n.dataset.d][1])} của bạn đã nằm trong sổ.`, 4);
          };
        }),
    );
  }
  async khen() {
    const g = this.g,
      s = g.nhaMinh(),
      b = this.k;
    if (V.conKhen(s) <= 0) {
      g.snd.no();
      g.hint(`Tuần này bạn đã khen đủ ${V.KHEN_TUAN} góc rồi. Tuần sau khen tiếp nhé.`, 4);
      return;
    }
    if (this.ban) return;
    this.ban = true;
    const r = await this.goi('khen');
    this.ban = false;
    if (!r) return;
    V.ghiKhen(s, b.uid);
    g.luu();
    g.snd.win();
    this.ve();
    const q = V.gocDe(g.trai(), V.deTuan(tuanTrai(s)));
    if (q.co) {
      g.nhin(q.x, q.z);
      g.bits.burst(q.x, 0.9, q.z, 26, HONG, { up: 2.8, out: 1.4, size: 0.07, life: 1.5, g: 2 });
    }
    g.hint(
      `Bạn vừa khen góc “${DE[V.deTuan(tuanTrai(s)).id][0]}”. ${V.conKhen(s) ? `Tuần này còn ${V.conKhen(s)} lời khen.` : 'Tuần này bạn khen đủ rồi.'}`,
      4.5,
    );
  }
  /** Chạy mỗi khung hình: món giấu loé lên khi tìm mãi chưa thấy; bạn học do máy dựng để lại dấu. */
  update(dt, t) {
    if ((this.t -= dt) < 0) {
      this.t = 1;
      const g = this.g,
        L = !g.mang && !g.khach() && g.layGhe();
      if (L) {
        const s = g.nhaMinh(),
          [o] = V.nhanGhe(s, [V.gheThem(s, L)], g.gio());
        if (o) {
          g.luu();
          if (o.viec === 'dau')
            setTimeout(() => {
              if (!g.khach()) g.hint(`${o.ten} vừa đóng một con dấu vào sổ khách. Chạm lò sưởi Floo để xem.`, 5);
            }, 6500);
        }
      }
      if (!g.khach() && !!this.treoCu !== V.huyHieu(g.nhaMinh())) this.treo();
    }
    if (!this.cho) return;
    const c = this.cho,
      diem = this.g.toScreen(c.x, 0, c.z)[1] - this.g.toScreen(c.x, 1, c.z)[1],
      s = Math.min(1.7, Math.max(0.62, 21 / Math.max(1, diem))) * (1 + Math.sin(t * 2.4) * 0.03);
    /* màn nhỏ thì vẽ to hơn, luôn cao chừng hai mươi điểm ảnh, đủ để mắt nhận ra */
    this.vat.scale.set(s, s, 1);
    if (this.tim || this.nhac) {
      this.nhac -= dt;
      if (this.nhac <= 0) {
        this.nhac = 4.5;
        this.g.bits.burst(this.cho.x, 0.45, this.cho.z, 5, ['#fffbe0', '#ffe27a'], {
          up: 1.2,
          out: 0.5,
          size: 0.04,
          g: 1,
          life: 0.9,
        });
      }
    }
  }
  /** Huy hiệu tròn ở góc biển trại. */
  treo() {
    const co = this.g.khach() ? !!this.huy && !!this.k : V.huyHieu(this.g.nhaMinh());
    if (co && !this.huyM) {
      const c = document.createElement('canvas');
      c.width = c.height = 192;
      const x = c.getContext('2d');
      veHuy(x, 192);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      this.huyM = new THREE.Mesh(
        new THREE.CircleGeometry(0.62, 40),
        new THREE.MeshLambertMaterial({ map: t, emissive: '#3a2a10' }),
      );
      this.huyM.position.set(1.78, 0.5, 0.06);
      const n = new THREE.Group();
      n.matrixAutoUpdate = false;
      n.matrix.copy(this.g.bien.matrix);
      this.g.bien.parent.add(n);
      n.add(this.huyM); /* gắn cạnh tấm biển chứ không gắn vào, vì ở trại mình tấm biển tên khách đang ẩn */
    }
    if (this.huyM) this.huyM.visible = co;
    this.treoCu = co;
  }

  /* ---- ở trại mình ---- */
  /** Bạn học do máy dựng, người thứ i: hai trong bốn người có huy hiệu tuần này, và góc bày thì có thật. */
  bayBan(s, i) {
    const w = tuanTrai(this.g.nhaMinh());
    if (V.banCoDe(i, w) && V.bayDe(s, V.deTuan(w))) s.tham = { de: { tuan: tuanTrai(s), n: 1 } };
    return s;
  }
  /** Hàng góp vào hai thẻ của lò sưởi. */
  hangDi() {
    const s = this.g.nhaMinh(),
      n = V.soVat(s);
    return `<button class="row dt" data-vt="vat">${this.anh('x-kinhlup')}<span><b>Đồ giấu của Fred và George</b><small>${n >= V.VAT.length ? 'Đủ bộ mười hai món rồi' : `Mỗi trại giấu một món. Đã tìm ra ${n} trên ${V.VAT.length}`}</small></span><em>Xem</em></button>`;
  }
  hangKhach() {
    const s = this.g.nhaMinh(),
      n = s.tham?.dau?.length ?? 0;
    return `<button class="row dt" data-vt="so">${this.anh('cu')}<span><b>Sổ khách đóng dấu</b><small>${n ? `${n} người bạn đã để lại dấu` : 'Chưa có dấu nào, sổ còn thơm mùi giấy'}</small></span><em>Mở</em></button>`;
  }
  noi(b) {
    b.querySelectorAll('[data-vt]').forEach((n) => {
      n.onclick = () => {
        this.g.snd.pop();
        if (n.dataset.vt === 'so') this.bangSo();
        else this.bangVat();
      };
    });
  }
  hangDe(s) {
    if (!s.ban) return null;
    const de = V.deTuan(tuanTrai(s)),
      co = V.huyHieu(s),
      q = co ? null : this.goc(s),
      n = s.tham?.duoc?.tuan === tuanTrai(s) ? s.tham.duoc.n : 0;
    return {
      hinh: `x-${V.LOAI[de.can[0][0]][0]}`,
      ten: `Đề bày trại: ${thuong(DE[de.id][0])}`,
      nho: co
        ? `Huy hiệu đang treo trên biển trại${n ? `, bạn bè khen ${n} lần` : ''}`
        : q.dat
          ? 'Góc này đủ món rồi, treo huy hiệu thôi'
          : `Đã có ${q.co} trên ${q.can} món đặt gần nhau`,
      nut: co ? 'Xem' : q.dat ? 'Treo' : 'Xem',
    };
  }
  bangDe() {
    const g = this.g,
      s = g.nhaMinh(),
      w = tuanTrai(s),
      de = V.deTuan(w),
      q = this.goc(s),
      co = V.huyHieu(s),
      thieu = Object.fromEntries(q.thieu),
      [mon, sl] = V.quaDe(s),
      n = s.tham?.duoc?.tuan === w ? s.tham.duoc.n : 0;
    g.open(
      `<div class="speaker">${g.pic('arthur')}<div><h2>${DE[de.id][0]}</h2><p>${DE[de.id][1]}</p></div></div><p class="phu">Đặt các món này gần nhau, trong vòng chừng năm ô đất. Sang tuần bác ra đề mới.</p>
      ${de.can
        .map(([k, m]) => {
          const t = co ? 0 : (thieu[k] ?? 0);
          return `<div class="row ${t ? '' : 'du'}">${this.anh(`x-${V.LOAI[k][0]}`)}<span><b>${m} ${LOAI[k]}</b><small>${t ? (t === m ? 'Góc này chưa có' : `Còn thiếu ${t}`) : 'Đủ rồi'}</small></span></div>`;
        })
        .join('')}
      ${co ? `<p class="huyCo">${HUY}<span>Huy hiệu tuần này đang treo trên biển trại. ${n ? `Bạn bè đã khen ${n} lần.` : 'Bạn bè sang chơi sẽ thấy.'}</span></p>` : q.dat ? '' : `<p class="phu">Đạt đề thì được huy hiệu treo trên biển trại và ${sl} ${thuong(ITEMS[mon].vi)} để bày.</p>`}
      ${co ? '<button class="go wide" data-dong>Để vậy nhé</button>' : q.dat ? '<button class="go wide" data-treo>Treo huy hiệu</button>' : `<div class="haiNut">${q.co ? '<button class="plain" data-cho>Xem chỗ đó</button>' : ''}<button class="go" data-xay>Mở khay Xây</button></div>`}`,
      (b) => {
        const nghe = (k, f) => {
          const x = b.querySelector(`[data-${k}]`);
          if (x)
            x.onclick = () => {
              g.sheet.close();
              f();
            };
        };
        nghe('dong', () => g.snd.pop());
        nghe('cho', () => {
          g.nhin(q.x, q.z);
          g.bits.burst(q.x, 0.6, q.z, 24, ['#ffe27a', '#fff6cf', '#9be0c8'], {
            up: 2.6,
            out: 1.6,
            size: 0.06,
            life: 1.6,
            g: 2,
          });
          g.hint(`Góc này mới có ${q.co} trên ${q.can} món. Đặt thêm quanh đây nhé.`, 4.5);
        });
        nghe('xay', () => g.moXay(V.LOAI[q.thieu[0][0]][0]));
        nghe('treo', () => this.nhan());
      },
    );
  }
  nhan() {
    const g = this.g,
      s = g.nhaMinh(),
      q = V.nhanDe(s);
    if (!q) return;
    g.luu();
    this.treo();
    g.snd.big?.();
    g.nhinNha();
    g.hint(
      `Bác Arthur treo huy hiệu lên biển trại. Bác tặng thêm ${q[1]} ${thuong(ITEMS[q[0]].vi)}, nằm trong khay Xây.`,
      6.5,
    );
    g.xong();
  }
  /** Sổ sưu tầm. q: món vừa tìm ra. */
  bangVat(q) {
    const g = this.g,
      s = g.nhaMinh(),
      L = s.tham?.vat ?? [],
      ke = V.QUA_VAT.find(([n]) => n > L.length),
      ten = (o) => (o.mon ? thuong(ITEMS[o.mon].vi) : 'màu sơn hồng kẹo nổ'),
      v = q && VAT[q.id],
      qua = q?.qua[0];
    g.open(
      `${v ? `<div class="vatMoi">${this.anh(v[0])}<h2>${v[1]}</h2><p>${v[2]}</p></div>${qua ? `<div class="row du">${qua.mon ? this.anh(`x-${qua.mon}`) : '<i class="mauT"></i>'}<span><b>Được ${ten(qua)}</b><small>${qua.mon ? 'Đang nằm trong khay Xây' : 'Vào Xây, chạm Hang Sóc rồi Đổi màu để sơn'}</small></span></div>` : ''}` : '<h2>Đồ giấu của Fred và George</h2><p>Mỗi ngày hai anh em giấu một món ở mỗi trại bạn. Sang chơi, chạm trúng là của bạn.</p>'}
      <p class="phu">Sổ có ${L.length} trên ${V.VAT.length} món.${ke ? ` Đủ ${ke[0]} món thì được ${ten(ke[1])}.` : ' Đủ cả bộ rồi!'}</p><div class="dauT vatT">${V.VAT.map((k) => (L.includes(k) ? `<button data-v="${k}" class="${k === q?.id ? 'vuaCo' : ''}">${this.anh(VAT[k][0])}<b>${VAT[k][1]}</b></button>` : '<span class="chua"><i>?</i><b>Chưa thấy</b></span>')).join('')}</div><p class="phu keT" role="status"></p>${v ? '<button class="go wide" data-dong>Cất vào sổ</button>' : ''}`,
      (b) => {
        b.querySelectorAll('[data-v]').forEach((n) => {
          n.onclick = () => {
            g.snd.tick();
            b.querySelector('.keT').textContent = `${VAT[n.dataset.v][1]}. ${VAT[n.dataset.v][2]}`;
          };
        });
        const d = b.querySelector('[data-dong]');
        if (d)
          d.onclick = () => {
            g.snd.pop();
            g.sheet.close();
          };
      },
    );
    if (qua) g.xong();
  }
  bangSo() {
    const g = this.g,
      L = g.nhaMinh().tham?.dau ?? [],
      nay = g.gio();
    g.open(
      `<h2>Sổ khách</h2>${L.length ? `<p>Ai ghé cũng được một ô. Đóng lại thì dấu mới đè lên dấu cũ.</p><div class="dauT soT">${L.map((o) => `<div style="--c:${mauNha(o.nha)}">${this.anh(DAU[o.d]?.[0] ?? 'cu')}<b>${sach(o.ten)}</b><small>${truoc(o.luc, nay)}</small></div>`).join('')}</div>` : '<p>Chưa có dấu nào. Bạn sang trại người ta đóng dấu trước, rồi họ ghé lại đóng cho mình.</p>'}`,
    );
  }
}
/** Huy hiệu: bánh xe vàng, bông hoa ở giữa. */
function veHuy(x, n) {
  const c = n / 2,
    tron = (r, m) => {
      x.fillStyle = m;
      x.beginPath();
      x.arc(c, c, r * n, 0, 7);
      x.fill();
    };
  tron(0.5, '#6b3f1c');
  tron(0.465, '#f2b632');
  tron(0.38, '#b5761a');
  tron(0.35, '#fff1c4');
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    x.fillStyle = '#d4502a';
    x.beginPath();
    x.arc(c + Math.cos(a) * n * 0.145, c + Math.sin(a) * n * 0.145, n * 0.098, 0, 7);
    x.fill();
  }
  tron(0.095, '#ffc23c');
}
const HUY = `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#6b3f1c"/><circle cx="20" cy="20" r="17.500" fill="#f2b632"/><circle cx="20" cy="20" r="13.500" fill="#fff1c4"/><g fill="#d4502a">${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${(20 + Math.cos((i * Math.PI) / 3) * 5.8).toFixed(1)}" cy="${(20 + Math.sin((i * Math.PI) / 3) * 5.8).toFixed(1)}" r="3.900"/>`).join('')}</g><circle cx="20" cy="20" r="3.800" fill="#ffc23c"/></svg>`;
