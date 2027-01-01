// Quầy Gringotts: đổi tiền HPVN sang Sickle và ngược lại. Giá, hạn mức và việc trừ tiền đều do máy chủ quyết; ở đây chỉ
// hỏi và hiện.
const so = (n) => Math.floor(n).toLocaleString('vi-VN'),
  sach = (t) => String(t ?? '').replace(/[<>&"]/g, '');
/** Lý do chưa đổi ngược được, rỗng nếu đổi được. */
export function lyDo(v, s, cap, goi) {
  const ra = Math.floor(goi / Math.max(1, v.reverseSicklePerGalleon || 10)),
    can = v.reverseMinLevel || 10,
    ngay = v.reverseDailyCapGalleons || 0,
    tuan = v.reverseWeeklyCapGalleons || 0;
  if (v.reverseFlagged) return sach(v.reverseBlockedReason) || 'Quầy đang tạm khóa để kiểm tra trại.';
  if (cap < can) return `Cần xong ${can - 1} việc trong truyện (bạn đã xong ${cap - 1}).`;
  if (s.xu < goi) return `Còn thiếu ${so(goi - s.xu)} Sickle.`;
  if (ngay && (v.reverseTodayGalleons || 0) + ra > ngay) return 'Hôm nay đã đổi hết hạn mức.';
  if (tuan && (v.reverseWeekGalleons || 0) + ra > tuan) return 'Tuần này đã đổi hết hạn mức.';
  return '';
}
export class Ket {
  /** g: { S(), mang, open, pic, sua, sheet, xong(chu) } */
  constructor(g) {
    this.g = g;
    this.dang = false;
  }
  async mo() {
    const { g } = this,
      S = g.S(),
      dau = `<h2>Két Gringotts</h2><p>Bạn có <b>${so(S.xu)}</b> Sickle.</p>${S.stage >= 1 ? '<button class="row" data-sua><span><b>Sửa sang Hang Sóc</b><small>Chỗ tiêu Sickle đáng nhất: lò, nước, sữa, phân, hạt giống, chuồng cú</small></span><i class="nhan">Xem</i></button>' : ''}`;
    const noi = (than) =>
      g.open(`${dau}${than}`, (b) => {
        const x = b.querySelector('[data-sua]');
        if (x) x.onclick = g.sua;
        b.querySelectorAll('[data-goi]').forEach((n) => this.nut(n));
      });
    if (!g.mang) {
      noi('<p class="phu">Đổi Sickle với ví HPVN chỉ có khi mở game từ HPVN.</p>');
      return;
    }
    noi('<p class="phu">Đang mở quầy đổi tiền…</p>');
    let v;
    try {
      v = await g.mang.vi();
    } catch (e) {
      if (g.sheet.open) noi(`<p class="phu">Chưa mở được quầy đổi tiền. ${sach(e?.message)}</p>`);
      return;
    }
    if (!g.sheet.open || !document.querySelector('#sheetBody .phu')) return;
    const vao = v.enabled
      ? `<h3 class="tieu">Galleon sang Sickle</h3><p class="phu">Ví HPVN có ${so(v.balance || 0)} Galleon.</p><div class="quay">${(v.packs ?? []).map((n) => `<button data-goi="vao" data-n="${n}" data-hoi="Trừ ${so(n)} Galleon?" ${v.balance >= n ? '' : 'disabled'}><b>${so(n * v.sicklePerGalleon)} Sickle</b><small>${so(n)} Galleon</small></button>`).join('')}</div>`
      : '';
    const cap = g.mang.cap(S),
      ra = v.reverseEnabled
        ? `<h3 class="tieu">Sickle sang Galleon</h3>${(v.reversePacks ?? [])
            .map((n) => {
              const l = lyDo(v, S, cap, n);
              return `<div class="quay"><button data-goi="ra" data-n="${n}" data-hoi="Trừ ${so(n)} Sickle?" ${l ? 'disabled' : ''}><b>${so(n / (v.reverseSicklePerGalleon || 10))} Galleon</b><small>${so(n)} Sickle</small></button></div>${l ? `<p class="phu">${l}</p>` : ''}`;
            })
            .join(
              '',
            )}<p class="phu">Tối đa ${so(v.reverseDailyCapGalleons || 0)} Galleon mỗi ngày, ${so(v.reverseWeeklyCapGalleons || 0)} mỗi tuần.</p>`
        : '';
    noi(vao || ra ? `${vao}${ra}` : '<p class="phu">Quầy đổi tiền hôm nay đóng cửa.</p>');
  }
  /** Chạm lần đầu để hỏi lại, chạm lần hai mới đổi, vì đây là tiền của diễn đàn. */
  nut(n) {
    n.onclick = async () => {
      if (this.dang) return;
      if (!n.dataset.chac) {
        document.querySelectorAll('[data-goi][data-chac]').forEach((o) => {
          delete o.dataset.chac;
          o.querySelector('small').textContent = o.dataset.cu;
        });
        n.dataset.chac = '1';
        const s = n.querySelector('small');
        n.dataset.cu = s.textContent;
        s.textContent = `${n.dataset.hoi} Chạm lần nữa`;
        return;
      }
      this.dang = true;
      document.querySelectorAll('[data-goi]').forEach((o) => {
        o.disabled = true;
      });
      const goi = +n.dataset.n;
      try {
        this.g.xong(n.dataset.goi === 'vao' ? await this.g.mang.doiVao(goi) : await this.g.mang.doiRa(goi));
        await this.mo();
      } catch (e) {
        await this.mo();
        document
          .querySelector('#sheetBody .tieu')
          ?.insertAdjacentHTML('beforebegin', `<p class="phu loi">Chưa đổi được. ${sach(e?.message)}</p>`);
      } finally {
        this.dang = false;
      }
    };
  }
}
