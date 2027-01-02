// Cửa vào mười một trò: bảng người giữ trò, khung nhúng, nhận kết quả và trả quà. Luật nằm ở luattro.js.
import { itDong } from './caidat.js';
import { tenNho } from './rules.js';
import {
  TRO,
  DS,
  MAN,
  MOC,
  QUA_NGAY,
  CAO_THU,
  quaCua,
  recCua,
  saoCua,
  chuoiSao,
  tongSao,
  MOCSAO,
  bacPhao,
  moDuoc,
  loiMoi,
  conQua,
  conMoi,
  thang,
  thua,
  soTro,
  giuVan,
} from './luattro.js';
import { DIEM_THI, HAN, TRAN, chuKy, daDk, deCua, gopNha, phanCua, tenDe, ttDk } from './cup.js';
import { hanGhi, loiChua } from './dangky.js';
import { LOI_TRO as LOI, taiChuSau } from './chusau.js';
import { veVan } from './mang.js';
const TRAN_CHU = TRAN.toLocaleString('vi-VN');

const KENH = 'hs-bonus-arcade',
  TEN = {
    arthur: 'Bác Arthur',
    ron: 'Ron',
    ginny: 'Ginny',
    fred: 'Fred',
    george: 'George',
    percy: 'Percy',
    charlie: 'Charlie',
    bill: 'Bill',
    fleur: 'Fleur',
    harry: 'Harry',
    luna: 'Luna',
  };
const HINH = {
  arthur: 'arthur-dung',
  ron: 'ron-dung',
  ginny: 'n-ginny',
  fred: 'n-fred',
  george: 'n-george',
  percy: 'n-percy',
  charlie: 'n-charlie',
  bill: 'n-bill',
  fleur: 'n-fleur',
  harry: 'n-harry',
  luna: 'n-luna',
};
/* màu thẻ riêng của từng trò trong danh sách */
const MAU = {
  screw_jam: '#bcd8e6',
  hogwarts_conquest: '#cfe3a4',
  block_blast: '#efb9bf',
  pvz: '#b9d79a',
  spot_diff: '#f6cf97',
  sudoku: '#ecdcb4',
  blocks: '#e3c49c',
  magic_coloring: '#d3c6ee',
  goods_sort: '#f2cfa6',
  minesweeper: '#e6cf9c',
  fish_shooter: '#a9d8dc',
};
const SAO =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.300 7 .9-5.100 4.800L18.200 21 12 17.500 5.800 21l1.300-7L2 9.200l7-.9z"/></svg>';
const tuoi = (id) => `assets/${HINH[TRO[id].ai]}.webp`,
  mat = (id) => `assets/mat-${TRO[id].ai}.webp`;
const chon = (ds, i) => ds[Math.abs(i) % ds.length];
const coCT = (id, r) => CAO_THU.includes(id) && r.xong >= MAN,
  ctKe = (r) => (r.ct ?? 0) + 1;

/**
 * Hình nền của một trò, đưa vào kiểu dáng qua biến --nen. Phải ghi địa chỉ đầy đủ: tệp kiểu dáng nằm trong css/ nên địa
 * chỉ ngắn sẽ bị tìm sai chỗ.
 */
const nenTro = (tep) => `--nen:url(${new URL(`assets/${tep}.webp`, document.baseURI).href})`;
export class PhongTro {
  /**
   * g: { S, R, open, sheet, hint, save, snd, gio() giờ hiện tại, nghi(bật/tắt trại), ve(cập nhật), bay(id) máy quay bay
   * tới chỗ chơi }
   */
  constructor(g) {
    this.g = g;
    this.id = null;
    this.e = document.querySelector('#tro');
    this.e.innerHTML =
      '<header><img alt=""><span><b></b><small></small></span><button class="round" data-k="hoi" aria-label="Cách chơi">?</button><button class="round" data-k="lai" aria-label="Chơi lại màn này"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V1.500L6.500 6 12 10.500V7a5.500 5.500 0 1 1-5.500 5.500h-2A7.500 7.500 0 1 0 12 5Z"/></svg></button><button class="round" data-k="ve" aria-label="Về trại">×</button></header><div class="khung"></div>';
    this.e.addEventListener('click', (ev) => {
      const k = ev.target.closest('[data-k]')?.dataset.k;
      if (k === 've') this.dong();
      if (k === 'hoi') this.gui('help');
      if (k === 'lai') this.gui('restart');
    });
    addEventListener('message', (ev) => this.nghe(ev));
  }
  gui(type, o = {}) {
    const w = this.f?.contentWindow;
    if (!w) return;
    const g = location.origin === 'null' ? '*' : location.origin;
    w.postMessage({ ...o, type, channel: KENH, gameId: this.id, token: this.ma }, g);
  }
  /**
   * Đề thi tuần của một trò, hoặc null khi chưa xong 150 màn hay đang giờ chốt điểm. ke: màn thi nên chơi tiếp, null
   * khi đã đủ sao cả.
   */
  de(id) {
    const { S } = this.g,
      ms = this.g.gio(),
      k = chuKy(ms);
    if (recCua(S, id).xong < MAN || k.pha !== 'thi') return null;
    const so = deCua(S, id, ms);
    return so.length
      ? {
          khoa: k.khoa,
          so,
          xong: so.filter((q) => q.sao).length,
          ke: so.find((q) => !q.sao) ?? so.find((q) => q.sao < 3) ?? null,
        }
      : null;
  }
  /** Tuần này đã góp đủ mức tối đa cho Nhà chưa. */
  duTran() {
    return gopNha(this.g.S, this.g.gio()).tong >= TRAN;
  }
  /** Bỏ ván dở của đề tuần trước: đề đã đổi thì ván đó không còn tính. */
  donDo(id) {
    const r = recCua(this.g.S, id);
    if (r.do?.thi && r.do.thi !== chuKy(this.g.gio()).khoa) delete r.do;
    return r;
  }
  /** Bảng mời của người giữ trò: câu nói, màn đang tới, quà hôm nay, chuyện đã nghe. */
  moi(id) {
    if (!LOI[id]) {
      taiChuSau().then(
        () => this.moi(id),
        () => this.g.hint?.('Mạng đang chập chờn, bạn bấm lại nhé.'),
      );
      return;
    }
    const { S, open, sheet } = this.g,
      T = TRO[id],
      r = this.donDo(id),
      de = this.de(id),
      cup = phanCua(S, id, this.g.gio()),
      L = LOI[id],
      con = conQua(S),
      hom = loiMoi(S) === id && conMoi(S),
      man = Math.min(MAN, r.xong + 1),
      sau = MOC.find((m) => m > r.xong),
      nghe = MOC.filter((m) => m <= r.xong).length;
    open(
      `<div class="moi" style="${nenTro(T.tep)}"><img src="${tuoi(id)}" alt="${TEN[T.ai]}"><blockquote>${chon(L.moi, S.day + r.xong)}</blockquote></div><h2>${T.ten}</h2><p>${T.viec}</p>
      ${r.xong >= MAN ? this.theDe(id, de) : `<div class="row"><span><b>Màn ${man}</b><small>${sau ? `Tới màn ${sau}: ${TEN[T.ai]} kể một chuyện${sau === 10 ? `, tặng ${tenNho(T.ky[0])}` : ''}` : 'Mọi chuyện đã được kể'}</small></span><i class="vach" style="--k:${sau ? ((r.xong - (MOC[nghe - 1] ?? 0)) / (sau - (MOC[nghe - 1] ?? 0))) * 100 : 100}%"></i></div>`}
      ${coCT(id, r) ? `<button class="row caoThu" id="vaoCT"><span><b>Chặng Cao Thủ, màn ${ctKe(r)}</b><small>${r.ct ? `Đã qua ${r.ct} màn. ` : ''}Màn tự sinh, khó dần, không có màn cuối. Không tính điểm Cúp Nhà.</small></span><em>Chơi</em></button>` : ''}
      <div class="row"><span><b>${con || !r.xong ? quaCua(S, id) : 'Hôm nay đã nhận đủ quà'}</b><small>${!r.xong ? `Quà riêng cho ván thắng đầu tiên${hom ? ', nhân đôi vì là trò mời hôm nay' : ''}` : con ? `Qua màn mới hoặc lấy thêm sao thì có quà. Hôm nay còn ${con} phần${hom ? ', phần đầu nhân đôi' : ''}` : de || r.xong >= MAN ? 'Chơi thêm vẫn tính sao' : !daDk(S, this.g.gio()) ? loiChua(S, this.g.gio()) : this.duTran() ? `Bạn đã góp đủ ${TRAN_CHU} điểm Cúp Nhà tuần này. Màn và sao vẫn được ghi` : cup.man < HAN ? `Tuần này ${cup.man} trên ${HAN} màn tính điểm Cúp Nhà` : `Đã đủ ${HAN} màn tính điểm Cúp Nhà tuần này. Màn và sao vẫn được ghi`}</small></span><span class="cham">${Array.from({ length: QUA_NGAY }, (_, i) => `<i class="${i < con ? 'on' : ''}"></i>`).join('')}</span></div>
      <button class="row banDo" id="banDo"><span class="saoTo">${SAO}</span><span><b>${saoCua(S, id)} trên ${MAN * 3} sao</b><small>${T.sao.join('. ')}. Mỗi điều thêm một sao.</small></span><em>Bản đồ</em></button>
      <button class="go wide">${r.do ? (r.do.man > MAN ? `Chơi tiếp ván dở màn Cao Thủ ${r.do.man - MAN}` : `Chơi tiếp ván dở màn ${r.do.man}`) : de?.ke ? `${de.ke.sao ? 'Thi lại' : 'Vào'} màn thi ${de.so.indexOf(de.ke) + 1}` : coCT(id, r) ? `Vào màn Cao Thủ ${ctKe(r)}` : 'Vào chơi'}</button>${nghe ? `<button class="plain" id="ngheLai">Nghe lại ${nghe} chuyện của ${TEN[T.ai]}</button>` : ''}`,
      (b) => {
        b.querySelector('.go').onclick = () => {
          sheet.close();
          if (r.do) this.vao(id, r.do.man, r.do.thi);
          else if (de?.ke) this.vao(id, de.ke.man, de.khoa);
          else if (coCT(id, r)) this.vao(id, MAN + ctKe(r));
          else this.vao(id);
        };
        const ct = b.querySelector('#vaoCT');
        if (ct)
          ct.onclick = () => {
            sheet.close();
            this.vao(id, MAN + ctKe(r));
          };
        b.querySelectorAll('[data-thi]').forEach((x) => {
          x.onclick = () => {
            sheet.close();
            this.vao(id, +x.dataset.thi, de.khoa);
          };
        });
        b.querySelector('#banDo').onclick = () => this.banDo(id);
        const n = b.querySelector('#ngheLai');
        if (n) n.onclick = () => this.chuyen(id, nghe);
      },
    );
  }
  /** Thẻ Đề thi tuần trong bảng mời: mười màn thi, sao đã có, điểm được. */
  theDe(id, de) {
    const T = TRO[id];
    if (!de)
      return `<div class="row"><span><b>Đã qua đủ 150 màn</b><small>${chuKy(this.g.gio()).pha === 'thi' ? 'Tuần này bạn đã đủ màn tính điểm. Đề thi mới mở lúc 17 giờ thứ Sáu' : `Đang chốt điểm. ${tenDe(chuKy(this.g.gio()).khoa)} mới mở lúc 17 giờ hôm nay`}</small></span></div>`;
    return `<div class="deThi"><h3>${tenDe(de.khoa)}, ${de.xong} trên ${de.so.length} màn</h3><p>${!daDk(this.g.S, this.g.gio()) ? (ttDk(this.g.S, this.g.gio()) === 'moi' ? `Ghi tên thi trước ${hanGhi(this.g.gio())} thì màn thi mới tính điểm. Chưa ghi vẫn lấy được sao.` : 'Tuần này bạn không ghi tên thi nên màn thi không tính điểm. Chơi vẫn lấy được sao.') : this.duTran() ? `Bạn đã góp đủ ${TRAN_CHU} điểm Cúp Nhà tuần này. Thi thêm vẫn được sao và tên trên bảng.` : `Mỗi màn thi thắng được ${DIEM_THI[1]} điểm Cúp Nhà, đủ ba sao được ${DIEM_THI[3]}. Thi lại được để lấy đủ sao.`}</p><div class="man" style="${nenTro(T.tep)}">${de.so.map((q, i) => `<button data-thi="${q.man}" class="${q === de.ke ? 'nay' : ''}" aria-label="Màn thi ${i + 1}, lấy từ màn ${q.man}, ${q.sao ? `${q.sao} sao` : 'chưa thắng'}"><b>${i + 1}</b><i>${[1, 2, 3].map((n) => `<u class="${q.sao >= n ? 'on' : ''}">${SAO}</u>`).join('')}</i></button>`).join('')}</div></div>`;
  }
  /** Bản đồ 150 màn, mỗi trang 30 màn: chọn màn cũ để lấy đủ sao, thấy trước màn nào có chuyện kể. */
  banDo(id, trang = -1) {
    const { S, open, sheet } = this.g,
      T = TRO[id],
      r = recCua(S, id),
      c = chuoiSao(r),
      nay = Math.min(MAN, r.xong + 1);
    if (trang < 0) trang = Math.floor((nay - 1) / 30);
    const o = (m) => {
      const mo = m <= nay,
        moc = MOC.includes(m);
      return `<button data-man="${m}" ${mo ? '' : 'disabled'} class="${m === nay && r.xong < MAN ? 'nay' : ''}${moc ? ' moc' : ''}" aria-label="Màn ${m}${mo ? (c[m - 1] ? `, ${c[m - 1]} sao` : ', chưa qua') : ', chưa mở'}${moc ? ', có chuyện kể' : ''}">${moc ? `<img src="${mat(id)}" alt="">` : ''}<b>${m}</b><i>${[1, 2, 3].map((q) => `<u class="${(c[m - 1] ?? 0) >= q ? 'on' : ''}">${SAO}</u>`).join('')}</i></button>`;
    };
    open(
      `<h2>${T.ten}, ${saoCua(S, id)} sao</h2><p>Chọn màn đã qua để lấy thêm sao. Màn có mặt ${TEN[T.ai]} là màn có chuyện kể.</p><div class="trang" role="tablist">${[0, 1, 2, 3, 4].map((q) => `<button role="tab" data-trang="${q}" aria-selected="${q === trang}" class="${q === trang ? 'on' : ''}">${q * 30 + 1}-${q * 30 + 30}</button>`).join('')}</div><div class="man" style="${nenTro(T.tep)}">${Array.from({ length: 30 }, (_, i) => o(trang * 30 + i + 1)).join('')}</div><button class="plain" id="lui">Quay lại</button>`,
      (b) => {
        b.querySelectorAll('[data-trang]').forEach((x) => {
          x.onclick = () => this.banDo(id, +x.dataset.trang);
        });
        b.querySelectorAll('[data-man]').forEach((x) => {
          x.onclick = () => {
            sheet.close();
            this.vao(id, +x.dataset.man);
          };
        });
        b.querySelector('#lui').onclick = () => this.moi(id);
      },
    );
  }
  chuyen(id, n) {
    const T = TRO[id];
    this.g.open(
      `<div class="speaker"><img src="${mat(id)}" alt=""><div><h2>Chuyện của ${TEN[T.ai]}</h2></div></div>${LOI[id].thu
        .slice(0, n)
        .map((t, i) => `<div class="row"><span><small>Màn ${MOC[i]}</small><span>${t}</span></span></div>`)
        .join('')}<button class="go wide">Đóng</button>`,
      (b) => {
        b.querySelector('.go').onclick = () => this.g.sheet.close();
      },
    );
  }
  /** Danh sách mười một trò, mở từ đồng hồ chín kim. */
  danhSach() {
    const { S, open } = this.g,
      hom = loiMoi(S);
    for (const id of DS) if (S.tro?.rec?.[id]?.do) this.donDo(id);
    open(
      `<h2>Trò của cả nhà</h2><p>Ai về nhà thì bày trò người đó giữ. ${conQua(S) ? `Hôm nay còn ${conQua(S)} phần quà cho màn mới hoặc sao mới` : 'Hôm nay đã nhận đủ quà'}${DS.some((q) => moDuoc(S, q) && !recCua(S, q).xong) ? ', và trò chưa thử thì ván đầu có quà riêng' : ''}.</p>${
        this.g.kim
          ? (() => {
              const [n, m, xa] = this.g.kim();
              return `<button class="row cupn" id="xemKim"><img src="${this.g.icon('x-dongho') ?? this.g.icon('cup')}" alt=""><span><b>Đồng hồ nhà Weasley: ${n}/${m} kim ở nhà</b><small>${xa.length ? `Chưa về: ${xa.join(', ')}. Làm việc bác Molly nhờ là đưa được người về. Bấm để xem đồng hồ` : 'Cả nhà đã đông đủ. Bấm để xem đồng hồ'}</small></span></button>`;
            })()
          : ''
      }<button class="row cupn" id="xemCup"><img src="${this.g.icon('cup')}" alt=""><span><b>Cúp Nhà</b><small>${this.g.cupLoi()}</small></span></button>${this.saoTong()}${this.g.can() ? `<button class="row soCan" id="soCan"><img src="${this.g.icon('x-bigiai') ?? this.g.icon('bi')}" alt=""><span><b>Sổ cân của bác Hagrid</b><small>${this.g.can()[0]} trên ${this.g.can()[1]} huy chương nông sản</small></span></button>` : ''}<div class="ds">${DS.map(
        (id) => {
          const T = TRO[id],
            r = recCua(S, id),
            on = moDuoc(S, id),
            de = this.de(id);
          return `<button data-id="${id}" ${on ? '' : 'disabled'} class="${hom === id && conMoi(S) ? 'hom' : ''}" style="--m:${MAU[id]}"><span class="anhTro"><img src="assets/the-${T.tep}.webp" alt=""><img class="ai" src="${mat(id)}" alt=""></span><b>${T.ten}</b><small>${on ? (r.do ? (r.do.man > MAN ? `Cao Thủ ${r.do.man - MAN} đang dở` : `Màn ${r.do.man} đang dở`) : de ? `Đề thi ${de.xong}/${de.so.length}, ${saoCua(S, id)} sao` : coCT(id, r) ? `Cao Thủ ${ctKe(r)}, ${saoCua(S, id)} sao` : `Màn ${Math.min(MAN, r.xong + 1)}, ${saoCua(S, id)} sao`) : (T.cho_ ?? `Chờ ${TEN[T.ai]} về`)}</small></button>`;
        },
      ).join(
        '',
      )}</div>${this.g.so()[0] ? `<button class="plain" id="soChuyen">Chuyện đã qua, ${this.g.so().join(' trên ')} mẩu chuyện nhà</button>` : ''}`,
      (b) => {
        const sc = b.querySelector('#soChuyen');
        if (sc) sc.onclick = () => this.g.moSo();
        const ca = b.querySelector('#soCan');
        if (ca) ca.onclick = () => this.g.moCan();
        b.querySelector('#xemCup').onclick = () => this.g.cup();
        {
          const xk = b.querySelector('#xemKim');
          if (xk) xk.onclick = () => this.g.xemKim();
        }
        b.querySelectorAll('[data-id]').forEach((x) => {
          x.onclick = () => this.moi(x.dataset.id);
        });
      },
    );
  }
  /** Tổng sao và mốc pháo hoa kế tiếp, nằm đầu danh sách trò. */
  saoTong() {
    const { S } = this.g,
      n = tongSao(S),
      b = bacPhao(S),
      sau = MOCSAO[b],
      truoc = MOCSAO[b - 1] ?? 0;
    return `<div class="row saoTong"><span class="saoTo">${SAO}</span><span><b>${n.toLocaleString('vi-VN')} sao</b><small>${sau ? (b ? `Tới ${sau.toLocaleString('vi-VN')} sao, hộp pháo hoa lên bậc ${b + 1}` : `Đủ ${sau} sao, Fred và George tặng hộp pháo hoa`) : 'Hộp pháo hoa đã đủ sáu bậc'}</small></span><i class="vach" style="--k:${sau ? ((n - truoc) / (sau - truoc)) * 100 : 100}%"></i></div>`;
  }
  /** thi: mã tuần của đề khi vào một màn thi. */
  async vao(id, man = 0, thi = '') {
    const { S, snd, nghi, bay } = this.g,
      T = TRO[id];
    if (this.id || !moDuoc(S, id)) return;
    this.donKhung();
    this.id = id;
    veVan.vao(id);
    this.thi = thi || '';
    this.so = thi ? deCua(S, id, this.g.gio()) : [];
    this.ma = crypto.randomUUID?.() ?? String(Math.random());
    snd.start();
    nghi(true, id);
    await bay?.(id);
    const h = this.e.querySelector('header');
    h.querySelector('img').src = `assets/the-${T.tep}.webp`;
    /* hình trò, vì trong khung trò đã có mặt người bày trò */
    h.querySelector('b').textContent = T.ten;
    {
      const v = this.donDo(id).do;
      if (!man && v?.thi) {
        this.thi = v.thi;
        this.so = deCua(S, id, this.g.gio());
      }
      this.man = man || v?.man || Math.min(MAN, recCua(S, id).xong + 1);
      this.van = null;
      this.dem(this.man);
    }
    const f = document.createElement('iframe');
    f.title = T.ten;
    f.allow = 'autoplay';
    f.src = `tro/${T.tep}.html?embed=1&token=${encodeURIComponent(this.ma)}`;
    this.f = f;
    this.e.querySelector('.khung').replaceChildren(f);
    this.e.hidden = false;
    this.e.classList.remove('xong');
    this.e.animate([{ clipPath: 'circle(0% at 50% 46%)' }, { clipPath: 'circle(120% at 50% 46%)' }], {
      duration: 520,
      easing: 'cubic-bezier(.3,0,.2,1)',
    });
  }
  dem(m) {
    if (m > MAN) {
      this.e.querySelector('header small').textContent = `Cao Thủ, màn ${m - MAN}`;
      return;
    }
    const i = this.thi ? this.so.findIndex((q) => q.man === m) : -1;
    this.e.querySelector('header small').textContent =
      i < 0 ? `Màn ${Math.min(MAN, m)} trên ${MAN}` : `Đề thi tuần, màn ${i + 1} trên ${this.so.length}`;
  }
  nghe(ev) {
    const d = ev.data;
    if (
      !this.f ||
      ev.source !== this.f.contentWindow ||
      d?.channel !== KENH ||
      d.token !== this.ma ||
      d.gameId !== (this.id ?? this.vua) ||
      (!this.id && d.type !== 'do')
    )
      return; /* khung đang khép lại vẫn được gửi nốt ván dở */
    const { S, R, snd, save, ve } = this.g,
      id = this.id ?? this.vua,
      T = TRO[id],
      r = recCua(S, id);
    if (d.type === 'ready') {
      this.gui('init', {
        record: {
          unlockedStage: Math.min(MAN, r.xong + 1),
          clearedStages: r.xong,
          ct: r.ct ?? 0,
          bestScore: r.diem,
          bestCombo: r.chuoi,
          sao: chuoiSao(r),
        },
        dayKey: this.thi ? `thi-${this.thi}` : String(S.that?.ngay ?? S.day),
        /* bàn của đề giữ nguyên cả tuần, ai cũng như ai */
        deThi: this.thi ? this.so : undefined,
        soundEnabled: snd.to('tieng') > 0,
        reducedMotion: itDong(),
        startStage: this.man,
        vanDo: r.do?.man === this.man && (r.do.thi ?? '') === this.thi ? r.do : undefined,
        truot: r.truot,
        nguoi: {
          ten: TEN[T.ai],
          mat: `../${mat(id)}`,
          anh: `../${tuoi(id)}`,
          nen: `../assets/${T.tep}.webp`,
          thang: LOI[id].thang,
          sao3: LOI[id].sao3,
          thua: LOI[id].thua,
        },
      });
      this.e.classList.add('xong');
      this.f.focus();
    }
    if (d.type === 'stage') {
      veVan.vao(id);
      if (d.stage > MAN) {
        this.thi = '';
        this.so = [];
      }
      this.dem(d.stage);
    }
    if (d.type === 'do' && giuVan(S, id, { man: Math.floor(d.stage), d: d.d, ms: d.ms, thi: this.thi || undefined }))
      save();
    if (d.type === 'defeat') {
      thua(S, id, Math.floor(d.stage));
      save();
    }
    if (d.type === 'victory') {
      if (typeof d.runId !== 'string' || !d.runId || d.runId === this.van) return;
      this.van = d.runId; // một ván chỉ tính một lần
      const m = Math.floor(d.stage),
        k = thang(
          S,
          id,
          m,
          d.score,
          d.combo,
          R,
          d.sao,
          !!this.thi &&
            this.thi === chuKy(this.g.gio()).khoa &&
            !deCua(S, id, this.g.gio()).find((q) => q.man === m)?.sao,
        );
      if (!k) return;
      veVan.thang(id, m, Math.max(0, Math.round(Number(d.score) || 0)));
      const cup = this.g.ghi(id, Math.floor(d.stage), k.moi, this.thi && !k.ct ? { khoa: this.thi, sao: k.sao } : null);
      save();
      ve();
      this.gui('victory-result', {
        stage: d.stage,
        quaVi: k.qua
          ? `${k.dau ? 'Quà ván đầu tiên: ' : ''}${k.qua}${k.doi ? ', nhân đôi vì là trò mời hôm nay' : ''}`
          : k.lai
            ? 'Màn này đã lấy đủ sao như vậy rồi. Qua màn mới hoặc lấy thêm sao thì có quà.'
            : k.ct
              ? 'Đã đủ quà hôm nay. Kỷ lục Cao Thủ đã được ghi.'
              : 'Đã đủ quà hôm nay. Màn và sao vẫn được ghi.',
        coQua: !!k.qua,
        extraVi: [
          k.ky ? `${TEN[T.ai]} tặng ${k.ky.toLowerCase()}, có trong khay Xây` : '',
          k.phao === 1
            ? 'Fred và George gửi hộp pháo hoa, có trong khay Xây'
            : k.phao
              ? `Hộp pháo hoa lên bậc ${k.phao}`
              : '',
          cup,
        ]
          .filter(Boolean)
          .join('. '),
        loiVi: k.moc ? LOI[id].thu[MOC.indexOf(k.moc)] : undefined,
      });
    }
  }
  dong() {
    if (!this.id) return;
    const id = this.id;
    this.gui('luu');
    this.vua = id;
    this.id = null;
    this.g.nghi(false);
    this.g.ve();
    const a = this.e.animate([{ clipPath: 'circle(120% at 50% 46%)' }, { clipPath: 'circle(0% at 50% 46%)' }], {
      duration: 380,
      easing: 'cubic-bezier(.6,0,.8,.4)',
    });
    this.tat = a;
    a.onfinish = () => {
      this.e.hidden = true;
      this.donKhung();
    };
    const g = soTro(this.g.S);
    void g;
    this.g.xong?.(id);
  }
  /**
   * Bỏ khung của trò vừa đóng. Trò mới mở trong lúc trò cũ còn đang khép lại thì khung cũ phải đi trước, không thì nó
   * mang theo cả khung mới.
   */
  donKhung() {
    if (this.tat) {
      this.tat.onfinish = null;
      this.tat.cancel();
      this.tat = null;
    }
    this.f?.remove();
    this.f = null;
  }
}
