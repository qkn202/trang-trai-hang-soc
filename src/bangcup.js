// Bảng Cúp Nhà: bốn đồng hồ cát, hai liên minh kéo co, phần của người chơi ở từng môn, bảng từng môn và lễ trao cúp.
import { loiDk } from './dangky.js';
import {
  DIEM_THI,
  HAN,
  NHA,
  NHA4,
  MON,
  TOP,
  TRAN,
  VIEC,
  TRAN_NGAY,
  deCua,
  gopNha,
  phanCua,
  soCup,
  soVu,
  canMoc,
  daDk,
  diemMan,
  laTuanTet,
  vanNhieu,
} from './cup.js';
import { TRO, MAN, recCua, moDuoc } from './luattro.js';
import { doDai } from './rules.js';

const so = (n) => Math.round(n).toLocaleString('vi-VN'),
  an = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const TEN = {
  arthur: 'bác Arthur',
  ron: 'Ron',
  ginny: 'Ginny',
  fred: 'Fred',
  george: 'George',
  percy: 'Percy',
  charlie: 'Charlie',
  bill: 'Bill',
};
const choMo = (id) => TRO[id].cho_ ?? `Mở khi ${TEN[TRO[id].ai]} về nhà`; // Fleur, Harry và Luna không có kim nên có lời riêng
const tenMon = (id) => (id === 'farm' ? 'Nông trại' : TRO[id].ten),
  matMon = (id) => `assets/mat-${id === 'farm' ? 'molly' : TRO[id].ai}.webp`;
/** Khiên nhà: hình đơn giản, đủ phân biệt cả khi không thấy màu nhờ chữ cái. */
export const khien = (h) =>
  `<svg class="khien" viewBox="0 0 40 46" aria-hidden="true"><path style="fill:${NHA[h].mau}" stroke="#e9c36a" stroke-width="3" d="M3 3h34v20c0 10-8 16-17 20C11 39 3 33 3 23Z"/><text x="20" y="28" text-anchor="middle" fill="#fff4da" font-size="21" font-weight="800">${NHA[h].vi[0]}</text></svg>`;
/** Đồng hồ cát nhỏ trong bảng: k là phần đầy của bầu dưới, 0 tới 1. */
const dongHo = (h, k, id) =>
  `<svg class="cat" viewBox="0 0 60 100" aria-hidden="true"><defs><clipPath id="${id}"><path d="M12 10h36v14c0 13-15 17-15 26s15 13 15 26v14H12V76c0-13 15-17 15-26S12 37 12 24Z"/></clipPath></defs><g clip-path="url(#${id})"><rect x="8" y="8" width="44" height="84" fill="#e6f1ec"/><rect x="8" y="${90 - 38 * k}" width="44" height="42" fill="${NHA[h].ngoc}"/><rect x="8" y="${10 + 34 * k + 3}" width="44" height="${Math.max(0, 34 * (1 - k) - 1)}" fill="${NHA[h].ngoc}"/><rect x="28.500" y="44" width="3" height="42" fill="${NHA[h].ngoc}"/><path style="fill:rgba(255,255,255,.4)" d="M16 12h6v14c0 9 8 14 8 24s-8 15-8 24v14h-6V76c0-13 13-16 13-26S16 37 16 24Z"/></g><path style="fill:none" d="M12 10v14c0 13 15 17 15 26S12 63 12 76v14M48 10v14c0 13-15 17-15 26s15 13 15 26v14" stroke="#8fb3ad" stroke-width="2.500"/><rect x="6" y="3" width="48" height="8" rx="3" fill="#8a5230"/><rect x="6" y="89" width="48" height="8" rx="3" fill="#8a5230"/></svg>`;

/** Lá cờ Tết nhỏ: nền đỏ viền vàng, một bông mai. */
const coTet =
  '<svg class="coTet" viewBox="0 0 40 30" aria-hidden="true"><path d="M5 2v27" stroke="#7a4a28" stroke-width="3.500" stroke-linecap="round"/><path d="M6 3h31l-7 9 7 9H6Z" style="fill:#c8321f" stroke="#ffd35a" stroke-width="2"/><g style="fill:#ffd35a"><circle cx="17" cy="8.200" r="2.700"/><circle cx="20.600" cy="10.800" r="2.700"/><circle cx="19.200" cy="15" r="2.700"/><circle cx="14.800" cy="15" r="2.700"/><circle cx="13.400" cy="10.800" r="2.700"/></g><circle cx="17" cy="12" r="1.900" style="fill:#c8321f"/></svg>';

export class BangCup {
  /**
   * g: { S, open, sheet, snd, dangKy() mở sổ đăng ký thi, gio() giờ hiện tại, lay() lấy bảng tổng, bang(id) lấy bảng một môn, moi(id) mời chơi,
   * phao() pháo giấy, luu() }
   */
  constructor(g) {
    this.g = g;
  }
  async mo() {
    const { S, open, gio, snd } = this.g;
    snd.pop();
    let c = this.g.cup;
    if (!c) {
      open('<h2>Cúp Nhà</h2><p>Đang lấy bảng điểm…</p>');
      c = await this.g.lay().catch(() => null);
      if (!document.querySelector('#sheet').open) return;
    }
    const ms = gio(),
      nha = c?.nha ?? null,
      max = Math.max(1, ...NHA4.map((h) => c?.tong[h] ?? 0)),
      con = c ? Math.max(0, (c.den - ms) / 1000) : 0,
      [a, b] = c?.lien ?? [],
      q = a ? (a.diem + b.diem ? a.diem / (a.diem + b.diem) : 0.5) : 0.5,
      cua = c?.nha && c.lien.find((l) => l.nha.includes(nha)),
      T = c?.thuong,
      gop = gopNha(S, ms),
      v = vanNhieu(S, ms),
      van = Math.max(v.van, T?.van ?? 0),
      tet = c && laTuanTet(c.khoa),
      dk = loiDk(S, ms),
      thi = daDk(S, ms),
      xep = [...NHA4].sort((x, y) => (c?.tong[y] ?? 0) - (c?.tong[x] ?? 0));
    open(
      `<div class="cup"><h2>${tet ? 'Cúp Nhà tuần Tết' : 'Cúp Nhà tuần này'}</h2><p>${!c ? 'Chưa lấy được bảng của các nhà. Điểm của bạn vẫn được ghi trong trại.' : c.pha === 'nghi' ? `Đang chốt điểm. Tuần mới mở lúc 17 giờ hôm nay.` : `Còn ${doDai(con)}, chốt lúc 16 giờ thứ Sáu.${tet ? ' Tuần này là Đề thi Khai Bút, nhà nào đang dẫn đầu thì có cờ Tết. Điểm tính như mọi tuần.' : ''}`}</p>
      ${
        c
          ? `<div class="bon">${xep.map((h, i) => `<div class="${h === nha ? 'ta' : ''}">${dongHo(h, (c.tong[h] / max) * 0.94, `c${i}`)}<b>${so(c.tong[h])}</b><small>${NHA[h].vi}</small>${h === nha ? '<em>Nhà bạn</em>' : ''}${tet && h === c.dau ? coTet : ''}</div>`).join('')}</div>
      <div class="keo"><div><b>${a.ten}</b><b>${b.ten}</b></div><i style="--k:${Math.round(q * 100)}%;--a:${NHA[a.nha[0]].mau};--a2:${NHA[a.nha[1]].mau};--b:${NHA[b.nha[1]].mau};--b2:${NHA[b.nha[0]].mau}"></i><div><small>${a.nha.map((h) => NHA[h].vi).join(' và ')}, ${so(a.diem)}</small><small>${b.nha.map((h) => NHA[h].vi).join(' và ')}, ${so(b.diem)}</small></div></div>`
          : ''
      }
      <${dk.nut ? 'button data-dk' : 'div'} class="row hangDk dk-${dk.tt}"><span><b>${dk.ten}</b><small>${dk.nho}</small></span>${dk.nut ? `<em>${dk.nut}</em>` : ''}</${dk.nut ? 'button' : 'div'}>
      <h3>${thi ? `Tuần này bạn góp ${so(gop.tong)} điểm${gop.tong >= TRAN ? ', đủ mức tối đa' : ''}` : 'Các môn thi'}</h3><p>${gop.tong >= TRAN ? `Mỗi người góp cho Nhà nhiều nhất ${so(TRAN)} điểm một tuần. Chơi thêm vẫn được màn, sao và tên trên bảng từng trò.` : `Mỗi trò tính ${HAN} màn một tuần. Nhà được cộng ${TOP} trò cao điểm nhất của bạn và nông trại, nhiều nhất ${so(TRAN)} điểm.`}</p>
      ${MON.map((id) => {
        const m = phanCua(S, id, ms),
          mo = id === 'farm' || moDuoc(S, id),
          du = !!gop.mon[id],
          farm = id === 'farm',
          dang = farm ? 'mốc' : deCua(S, id, ms).length ? 'màn thi' : 'màn';
        return `<button class="row mon1 ${mo ? '' : 'khoa'} ${du ? 'du' : ''}" data-id="${id}"><img src="${matMon(id)}" alt=""><span><b>${tenMon(id)}</b><small>${!mo ? choMo(id) : `${m.man}/${HAN} ${dang}${m.diem ? `, ${so(m.diem)} điểm${du ? '' : ', chưa cộng'}` : ''}`}</small></span><span class="nam">${Array.from({ length: HAN }, (_, i) => `<i class="${i < m.man ? 'on' : ''}"></i>`).join('')}</span></button>`;
      }).join('')}
      ${T && !c.thu ? `<div class="row"><span><b>Quỹ ${so(T.quy)} Galleon cho liên minh hạng nhất</b><small>${!thi ? 'Có tên trong sổ thi tuần này mới được chia thưởng.' : van >= T.can ? 'Bạn đã đủ điều kiện chia thưởng.' : `Thắng ${T.can} ván của cùng một trò để được chia. Nhiều nhất hiện là ${van} ván.`}${cua ? ` Liên minh của bạn: ${cua.ten}.` : ''}</small></span></div>` : ''}
      ${S.cup?.tuan ? `<p>Bạn đã góp điểm ${S.cup.tuan} tuần liền trước tuần này.</p>` : ''}
      ${c?.thu ? `<h3>Bản thử</h3><p>Chưa nối HPVN nên các bạn học ở đây do máy dựng, và không có giải thưởng thật. Chọn nhà để xem thử:</p><div class="chon">${NHA4.map((h) => `<button data-nha="${h}" aria-pressed="${h === nha}">${khien(h)}<small>${NHA[h].vi}</small></button>`).join('')}</div>` : nha || !c ? '' : '<p>Bạn chưa vào Nhà nào trên HPVN nên chưa góp được điểm.</p>'}
      <button class="go wide" data-dong>Đóng</button></div>`,
      (e) => {
        e.querySelector('[data-dong]').onclick = () => this.g.sheet.close();
        const d = e.querySelector('[data-dk]');
        if (d) d.onclick = () => this.g.dangKy();
        e.querySelectorAll('[data-id]').forEach((x) => {
          x.onclick = () => this.mon(x.dataset.id);
        });
        e.querySelectorAll('[data-nha]').forEach((x) => {
          x.onclick = async () => {
            S.nha = x.dataset.nha;
            this.g.luu();
            await this.g.lay(true);
            this.mo();
          };
        });
      },
    );
  }
  /** Một môn: phần của bạn, cách kiếm điểm, bảng cao nhất tuần. */
  async mon(id) {
    const { S, open, gio, snd } = this.g,
      ms = gio(),
      m = phanCua(S, id, ms),
      farm = id === 'farm',
      v = soVu(S),
      de = deCua(S, id, ms),
      gop = gopNha(S, ms),
      tinh = !!gop.mon[id];
    snd.pop();
    const mo = farm || moDuoc(S, id),
      xong = farm ? v.moc : recCua(S, id).xong;
    const viec = Object.entries({
      don: 'Giao một đơn',
      banhbi: 'Nướng bánh bí',
      bi: 'Gặt luống bí',
      sua: 'Vắt sữa',
      banh: 'Nướng bánh mì',
      dau: 'Gặt luống đậu',
      lua: 'Gặt luống lúa mì',
      lun: 'Ném thần lùn',
    });
    open(
      `<div class="cup"><div class="speaker"><img src="${matMon(id)}" alt=""><div><h2>${tenMon(id)}</h2><p>${farm ? `Mốc vụ mùa ${v.moc}` : `Đã qua ${xong} trên ${MAN} màn`}</p></div></div>
      ${farm ? `<div class="row"><span><b>Tới mốc ${v.moc + 1}</b><small>${v.xp}/${canMoc(v.moc + 1)} điểm việc nhà nông. Hôm nay ${v.hom}/${TRAN_NGAY}.</small></span><i class="vach" style="--k:${(v.xp / canMoc(v.moc + 1)) * 100}%"></i></div><div class="viec">${viec.map(([k, t]) => `<span><b>+${VIEC[k]}</b>${t}</span>`).join('')}</div>` : ''}
      <div class="row"><span><b>${daDk(S, ms) ? `Tuần này: ${m.man}/${HAN} ${farm ? 'mốc' : de.length ? 'màn thi' : 'màn'}, ${so(m.diem)} điểm` : 'Tuần này bạn không tính điểm'}</b><small>${!daDk(S, ms) ? `${loiDk(S, ms).nho}` : de.length ? `Màn thi thắng được ${DIEM_THI[1]} điểm, đủ ba sao được ${DIEM_THI[3]}.` : m.man >= HAN ? `Đã đủ ${HAN} ${farm ? 'mốc' : 'màn'} tính điểm. Tuần mới mở lúc 17 giờ thứ Sáu.` : `${farm ? 'Mốc' : 'Màn'} kế tiếp được ${diemMan(xong + 1)} điểm. Càng lên cao càng nhiều.`}${m.diem && !tinh ? ` Trò này chưa vào ${TOP} trò cao nhất của bạn nên chưa cộng cho Nhà.` : gop.tong >= TRAN ? ` Bạn đã góp đủ ${so(TRAN)} điểm cho Nhà tuần này.` : ''}</small></span></div>
      <h3>Cao nhất tuần</h3><ol class="bang" aria-live="polite"><li>Đang lấy bảng…</li></ol>
      ${farm ? '' : `<button class="go wide" ${mo ? '' : 'disabled'} data-choi>${mo ? 'Vào chơi' : choMo(id)}</button>`}<button class="plain" data-ve>Về bảng Cúp Nhà</button></div>`,
      (e) => {
        e.querySelector('[data-ve]').onclick = () => this.mo();
        const p = e.querySelector('[data-choi]');
        if (p) p.onclick = () => this.g.moi(id);
      },
    );
    const c0 = () => !m.diem && daDk(S, ms) && (this.g.cup?.nha ?? null),
      o = document.querySelector('#sheetBody .bang'),
      L = await this.g.bang(id).catch(() => null);
    if (!o?.isConnected) return;
    o.innerHTML = !L
      ? '<li>Chưa lấy được bảng. Bạn thử lại sau ít phút.</li>'
      : !L.length
        ? '<li>Tuần này chưa ai có điểm. Bạn mở hàng nhé!</li>'
        : [...L.slice(0, 10), ...L.slice(10).filter((x) => x.toi)]
            .map(
              (x) =>
                `<li class="${x.toi ? 'toi' : ''}"><i>${x.hang}</i>${khien(x.nha)}<b>${an(x.ten)}</b><small>${x.man} ${farm ? 'mốc' : 'màn'}</small><span>${so(x.diem)}</span></li>`,
            )
            .join('') +
          (L.some((x) => x.toi) || !c0()
            ? ''
            : `<li class="toi cho">${farm ? 'Thêm một mốc vụ mùa' : de.length ? 'Thắng một màn thi' : 'Qua một màn mới'} là bạn có tên</li>`);
  }
  /**
   * Lễ trao cúp: hiện một lần khi có kết quả tuần trước. the: [ba thẻ quà, hàm nối nút] từ quabave.js, chọn ngay trong
   * bảng này.
   */
  le(c, qua, the = null) {
    const { S, open, sheet, snd } = this.g,
      n = c.nhat,
      ta = n.nha.includes(c.nha);
    snd.win();
    snd.big();
    this.g.phao();
    open(
      `<div class="cup le"><div class="hai">${n.nha.map(khien).join('')}${laTuanTet(n.khoa) ? coTet : ''}</div><h2>${n.ten} thắng tuần qua</h2><p>${ta ? `Nhà bạn thắng! Cờ ${n.nha.map((h) => NHA[h].vi).join(' và ')} bay trên giá đồng hồ cát suốt tuần này.` : `${n.nha.map((h) => NHA[h].vi).join(' và ')} treo cờ trước sân suốt tuần này. Tuần mới, ngọc về lại bầu trên, ai cũng bắt đầu từ đầu.`}${laTuanTet(n.khoa) ? ' Thắng tuần Tết nên cờ có thêm bông mai vàng.' : ''}</p>${qua ? `<div class="row"><span><b>Quà góp sức cho Nhà</b><small>Tuần qua bạn qua từ 5 màn ở ${qua.mon} môn${S.cup.tuan > 1 ? `, tuần thứ ${S.cup.tuan} liền` : ''}. ${the ? 'Chọn một trong ba:' : 'Quà chờ bạn ở sổ trại, thẻ Hôm nay.'}</small></span></div>${the?.[0] ?? ''}` : ''}<button class="go wide">Vào tuần mới</button></div>`,
      (e) => {
        e.querySelector('.go.wide').onclick = () => sheet.close();
        the?.[1](e);
      },
    );
  }
}
export { soCup };
