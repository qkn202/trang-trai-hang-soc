// Bảng Cài đặt: âm lượng, cỡ chữ, chuyển động, độ nét, thẻ giờ trên trại, rung, báo lỗi. Giữ trên máy này, không nằm
// trong bản lưu của trại.
const KHOA = 'hang-soc-cai-dat',
  GOC = { chu: 0, dong: 'tuy', hinh: 'tuy', rung: true, bao: true, gio: true, nhac: false, meo: '' }; // meo: các mẹo đã nhắc trên máy này
export const CD = { ...GOC };
try {
  const o = JSON.parse(localStorage.getItem(KHOA) ?? '{}');
  for (const k in GOC) if (typeof o[k] === typeof GOC[k]) CD[k] = o[k];
} catch {
  /* trang riêng tư chặn bộ nhớ */
}
const ghi = () => {
    try {
      localStorage.setItem(KHOA, JSON.stringify(CD));
    } catch {
      /* không lưu được thì thôi */
    }
  },
  may = matchMedia('(prefers-reduced-motion:reduce)');
/** Có nên giảm chuyển động không: theo máy, hoặc theo lựa chọn của người chơi. */
export const itDong = () => CD.dong === 'it' || (CD.dong === 'tuy' && may.matches);
const apDung = () => {
  const c = document.documentElement.classList;
  c.toggle('chuTo', CD.chu === 1);
  c.toggle('chuRatTo', CD.chu === 2);
  c.toggle('itDong', itDong());
};
apDung();

/** Mỗi mẹo chỉ nhắc một lần trên một máy. Trả về true nếu chưa từng nhắc. */
export function meoMoi(id) {
  const L = CD.meo ? CD.meo.split(',') : [];
  if (L.includes(id)) return false;
  CD.meo = [...L, id].join(',');
  ghi();
  return true;
}
export const nhacRoi = (id) => CD.meo.split(',').includes(id);

const PHIM = [
  ['Mũi tên', 'Chọn luống'],
  ['Enter', 'Làm việc ở luống đang chọn'],
  ['1 tới 9', 'Chọn hạt giống'],
  ['B', 'Xây'],
  ['R', 'Gọi mưa'],
  ['N', 'Ngủ (bản thử)'],
  ['M', 'Đổi âm thanh'],
  ['Q và E', 'Xoay góc nhìn'],
  ['Chuột phải', 'Kéo ngang để xoay'],
  ['Lăn chuột', 'Phóng to, thu nhỏ'],
  ['C', 'Cài đặt'],
  ['Esc', 'Đóng bảng'],
];
/**
 * g: open, sheet, snd, khi(khoá) chạy sau khi đổi, soLoi(): các lỗi đã ghi trên máy, mang: có nối HPVN không, nhac: máy
 * chủ có gửi lời nhắc được không
 */
export function moCaiDat(g) {
  const chon = (k, ds) =>
      `<div class="chonCd" role="group" aria-label="${{ chu: 'Cỡ chữ', dong: 'Chuyển động', hinh: 'Độ nét' }[k]}">${ds.map(([v, t]) => `<button data-cd="${k}" data-v="${v}" aria-pressed="${String(CD[k]) === String(v)}">${t}</button>`).join('')}</div>`,
    bat = (k, t, y) =>
      `<label class="batCd"><span><b>${t}</b><small>${y}</small></span><input type="checkbox" data-bat="${k}" ${CD[k] ? 'checked' : ''}><i></i></label>`;
  const am = (k, t) =>
      `<label class="amCd"><b>${t}</b><input type="range" min="0" max="100" step="5" value="${Math.round(g.snd.to(k) * 100)}" data-am="${k}" aria-label="${t}"><output>${Math.round(g.snd.to(k) * 100)}</output></label>`,
    loi = g.soLoi();
  g.open(
    `<h2>Cài đặt</h2>${am('nhac', 'Nhạc')}${am('tieng', 'Tiếng động')}
    <h3 class="tieu">Cỡ chữ</h3>${chon('chu', [
      [0, 'Vừa'],
      [1, 'Lớn'],
      [2, 'Rất lớn'],
    ])}
    <h3 class="tieu">Chuyển động</h3>${chon('dong', [
      ['tuy', 'Theo máy'],
      ['du', 'Đầy đủ'],
      ['it', 'Giảm bớt'],
    ])}<p class="phu">Giảm bớt thì máy quay đứng yên, bong bóng không nảy.</p>
    <h3 class="tieu">Độ nét</h3>${chon('hinh', [
      ['tuy', 'Tự chỉnh'],
      ['net', 'Nét nhất'],
      ['nhe', 'Nhẹ máy'],
    ])}<p class="phu">Máy nóng hoặc hao pin thì chọn Nhẹ máy.</p>
    ${g.nhac ? bat('nhac', 'Nhắc tôi khi cây chín', 'HPVN gửi nhiều nhất ba lời một ngày, và im lặng từ 22 giờ tới 7 giờ sáng') : ''}${bat('gio', 'Hiện giờ còn lại trên trại', 'Thẻ giờ nhỏ ở luống, chuồng và lò. Tắt đi thì vẫn xem được ở nút đồng hồ cát')}${bat('rung', 'Rung khi gặt', 'Chỉ có trên điện thoại hỗ trợ')}${bat('bao', 'Báo lỗi cho người làm game', g.mang ? 'Gửi tên lỗi và loại máy, không gửi tên bạn hay trại của bạn' : 'Bản thử không gửi đi đâu, chỉ ghi trên máy này')}
    ${matchMedia('(pointer:fine)').matches ? `<h3 class="tieu">Phím tắt</h3><dl class="phimCd">${PHIM.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : '<h3 class="tieu">Nhìn quanh trại</h3><p class="phu">Một ngón kéo để đi, hai ngón chụm để phóng, vặn hai ngón để xoay.</p>'}
    ${
      loi.length
        ? `<h3 class="tieu">Lỗi gần đây trên máy này</h3><ul class="loiCd">${loi
            .slice(-5)
            .map((e) => `<li>${e.t.replace(/[<>&]/g, '')}${e.n > 1 ? `, ${e.n} lần` : ''}</li>`)
            .join('')}</ul>`
        : ''
    }`,
    (b) => {
      b.querySelectorAll('[data-am]').forEach((e) => {
        e.oninput = () => {
          g.snd.start();
          g.snd.datTo(e.dataset.am, +e.value / 100);
          e.nextElementSibling.value = e.value;
          g.khi('am');
        };
        e.onchange = () => {
          if (e.dataset.am === 'tieng') g.snd.pop();
        };
      });
      b.querySelectorAll('[data-cd]').forEach((e) => {
        e.onclick = () => {
          const k = e.dataset.cd;
          CD[k] = k === 'chu' ? +e.dataset.v : e.dataset.v;
          ghi();
          apDung();
          g.snd.pop();
          b.querySelectorAll(`[data-cd=${k}]`).forEach((x) => x.setAttribute('aria-pressed', x === e));
          g.khi(k);
        };
      });
      b.querySelectorAll('[data-bat]').forEach((e) => {
        e.onchange = () => {
          CD[e.dataset.bat] = e.checked;
          ghi();
          g.snd.pop();
          g.khi(e.dataset.bat);
        };
      });
    },
  );
}
