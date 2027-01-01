// Chuyện đã qua: mọi cảnh truyện đã xem, xếp theo chương, bấm là diễn lại. Mở từ Sổ trại (thẻ Sưu tầm) và danh sách
// trò; chỉ tải lúc mở lần đầu.
// Cảnh diễn trên một bản sao của trại (dienLai trong main.js), tệp này chỉ nói bản sao đó phải trông thế nào: trai(s)
// sửa bản sao, truoc là nhà đang ở bậc nào trước cảnh, canh là lời của cảnh ngắn.
import { CHUONG1, CHUONG2, EXTRA, O_NHA, STORY, newGame } from './rules.js';
import { CHUYEN, daNghe, nguoiKe, soMau } from './chuyenngay.js';
import { CUOI, buocCuoi, cuoiMo } from './chuongbon.js';
import { CHANG5, buoc5 } from './hogluat.js';
import { TEN_CHUONG } from './hogchuong.js';
import { GIUA, soGiua } from './chuyengiua.js';
import { LANG, soLang } from './donlang.js';
import { NOI } from './noichuyen.js';
import { THU, canhThu } from './thula.js';
import { LE, VIEC_LE, viecXong } from './lichle.js';
import { boCua } from './bo.js';

/** Tên và người đứng đầu từng cảnh của ba chương đầu; cảnh của việc nào thì theo mã việc đó trong STORY. */
export const TEN_CANH = {
  mo: ['Ngày đầu ở Hang Sóc', 'molly'],
  bep: ['Bếp đỏ lửa trở lại', 'molly'],
  arthur: ['Chiếc xe rơi từ trên mây', 'arthur'],
  mua: ['Trận mưa trúng ruộng', 'arthur'],
  den: ['Kim của Ron quay lại', 'molly'],
  ron: ['Ron thấy đèn rồi', 'ron'],
  tiec: ['Ginny dắt cả đám bạn về', 'ginny'],
  fred: ['Ba tháng huấn luyện thần lùn', 'fred'],
  george: ['George bong khỏi nóc kho', 'george'],
  thu: ['Ghế của Percy vẫn để đó', 'molly'],
  percy: ['Percy tạt qua xem sổ sách', 'percy'],
  charlie: ['Bé rồng sổ mũi', 'charlie'],
  bill: ['Chín cánh kính màu', 'bill'],
  canha: ['Đủ chín kim đồng hồ', 'molly'],
  trung: ['Đôi tất biết cục tác', 'ginny'],
  man: ['Ron bay thử', 'luna'],
  tao: ['Mùi mực in của Bộ', 'ron'],
  ken: ['Con vịt kêu ngoài đồng', 'george'],
  vac: ['Cái muỗng tự bơi', 'hermione'],
  nhay: ['Củ nhảy giữ bác Hagrid', 'hagrid'],
  sinhnhat: ['Sinh nhật bác Molly', 'molly'],
};
/** Hai người nói trước nhất. Chủ quán và người chỉ có tiếng nói thì không có ảnh chân dung. */
const nguoi = (loi) =>
    [...new Set(loi.map(([t]) => t))].filter((t) => !['rosmerta', 'flume', 'aberforth'].includes(t)).slice(0, 2),
  nen = (s) => {
    delete s.cuoi;
    delete s.hog;
    return s;
  };
/** Bản sao lùi về đúng lúc vừa giao xong việc thứ i của truyện (i = -1: ngày đầu). */
function veTruyen(s, i) {
  nen(s);
  s.story = i + 1;
  s.stage = i < 0 ? 0 : STORY[i].stage;
  s.order = { ...(STORY[i + 1] ?? EXTRA[0]) };
  s.kim = { ...newGame(1).kim };
  for (const o of STORY.slice(0, i + 1)) Object.assign(s.kim, o.kim);
  if (i >= STORY.findIndex((o) => o.id === 'canha')) for (const k in s.kim) s.kim[k] = O_NHA;
  if (i < 0) delete s.gap;
  return s;
}
const truyen = (i) => {
  const id = i < 0 ? 'mo' : STORY[i].id,
    [ten, ai] = TEN_CANH[id];
  return {
    ma: `tr:${id}`,
    ten,
    ai: [ai],
    canh: id,
    truoc: i < 1 ? 0 : STORY[i - 1].stage,
    trai: (s) => veTruyen(s, i),
  };
};

/**
 * Mọi chuyện đã xem: [{ ten, L: [cảnh], con: còn cảnh chưa tới }]. Cảnh chưa tới không có mặt trong danh sách, chỉ báo
 * là còn.
 */
export async function sachTruyen(s) {
  const B = [],
    them = (ten, L, con, nho = '') => {
      if (L.length) B.push({ ten, L, con, nho });
    },
    n = Math.min(s.story, STORY.length),
    day = (a, b) => STORY.slice(a, Math.min(b, n)).map((_, i) => truyen(a + i));
  them('Chương một', [...(s.gap ? [truyen(-1)] : []), ...day(0, CHUONG1)], n < CHUONG1);
  them('Chương hai', day(CHUONG1, CHUONG2), n < CHUONG2);
  them('Chương ba', day(CHUONG2, STORY.length), n < STORY.length);
  const g = soGiua(s),
    noi = Math.min(NOI.length, Math.max(0, s.noi?.n ?? 0));
  them(
    'Chuyện giữa chương',
    GIUA.slice(0, g).map((c, i) => ({
      ma: `giua:${c.id}`,
      ten: c.ten,
      ai: [c.who],
      canh: c.id,
      trai: (q) => {
        nen(q);
        q.giua = i + 1;
        return q;
      },
    })),
    g < GIUA.length && !s.cuoi,
  );
  if (cuoiMo(s)) {
    const b = buocCuoi(s);
    them(
      'Chương bốn: đám cưới',
      ['Thư của Bill', ...CUOI.slice(0, b).map((c) => c.ten)].map((ten, i) => ({
        ma: `cuoi:${i}`,
        ten,
        ai: [i ? CUOI[i - 1].who : 'bill'],
        canh: `cuoi${i}`,
        bo: ['cuoi'],
        trai: (q) => {
          delete q.hog;
          q.cuoi = { ...q.cuoi, b: i, gop: {} };
          return q;
        },
      })),
      b < CUOI.length,
    );
  }
  them(
    'Chuyện nối của đám cưới',
    NOI.slice(0, noi).map((c, i) => ({
      ma: `noi:${i}`,
      ten: c.ten,
      ai: nguoi(c.loi),
      canh: 'noi',
      loi: c,
      trai: (q) => q,
    })),
    noi < NOI.length,
  );
  const b5 = buoc5(s);
  if (b5) {
    const { loi } = await (await import('./hogcanh.js')).napLoi();
    for (const [ch, ten] of Object.entries(TEN_CHUONG)) {
      const C = CHANG5.map((c, i) => [c, i]).filter(([c]) => c.ch === +ch);
      them(
        `Chương ${SO[ch]}: ${ten.replace(/^./, (k) => k.toLowerCase())}`,
        C.filter(([c, i]) => i < b5 && loi[c.id]).map(([c, i]) => ({
          ma: `hog:${c.id}`,
          ten: loi[c.id].ten ?? ten,
          ai: nguoi(loi[c.id].canh),
          canh: `hog${c.id}`,
          sap: `hog${c.id}`,
          trai: (q) => {
            q.hog = { ...q.hog, b: i + 1, gop: {} };
            return q;
          },
        })),
        C.some(([, i]) => i >= b5),
      );
    }
  }
  const l = Math.min(LANG.length, soLang(s));
  them(
    'Giúp làng bên',
    LANG.slice(0, l).map((c, i) => ({
      ma: `lang:${c.id}`,
      ten: c.ten,
      ai: nguoi(c.canh),
      canh: 'lang',
      trai: (q) => {
        q.lang = { ...q.lang, n: i + 1 };
        return q;
      },
    })),
    l < LANG.length,
  );
  if (s.sv?.con) {
    const { TRUYEN } = await import('./thulachu.js');
    them(
      'Mấy con vật lạ',
      THU.flatMap((con) =>
        TRUYEN[con.id].canh.slice(0, canhThu(s, con.id)).map((c, i) => ({
          ma: `sv:${con.id}-${i}`,
          ten: c.ten,
          ai: nguoi(c.loi),
          canh: 'sv',
          thu: { con, i },
          trai: (q) => q,
        })),
      ),
      false,
    );
  }
  const t = Math.max(0, Math.min(14, Math.floor(s.tet?.b ?? 0)));
  if (t) {
    const { TRUYEN_TET } = await import('./truyentet.js'),
      { viecCua } = await import('./tet.js');
    them(
      'Tết Hang Sóc',
      TRUYEN_TET.slice(0, t).map((c, i) => ({
        ma: `tet:${i}`,
        ten: viecCua(s, i).ten,
        ai: nguoi(c.canh),
        canh: `tet${i}`,
        bo: ['tet', 'tetqua'],
        trai: (q) => q,
      })),
      t < 14 && !s.tet.het,
    );
  }
  if (s.le) {
    const { TRUYEN_LE } = await import('./truyenle.js'),
      L = [];
    for (const id of Object.keys(LE))
      for (const nam of Object.keys(s.le.so[id] ?? {})) {
        const c = {
            bo: id === 'giangsinh' ? [boCua('caythong')] : [],
            trai: (q) => {
              q.le = { ...q.le, k: id, nam: +nam };
              return q;
            },
          },
          T = TRUYEN_LE[id];
        L.push({
          ...c,
          ma: `le:${id}-${nam}-mo`,
          ten: `${LE[id].ten} ${nam}, lúc mở lễ`,
          ai: nguoi(T.mo[0]),
          canh: 'le-mo',
        });
        if (viecXong(s, id, nam) >= VIEC_LE)
          L.push({
            ...c,
            ma: `le:${id}-${nam}-ket`,
            ten: `${LE[id].ten} ${nam}, lúc khép lễ`,
            ai: nguoi(T.ket),
            canh: 'le-ket',
          });
      }
    them('Mùa lễ trong năm', L, false);
  }
  const N = daNghe(s);
  them(
    'Mẩu chuyện mỗi ngày',
    N.map((c) => ({
      ma: `ngay:${c.id}`,
      ten: c.ten,
      ai: nguoiKe(c).slice(0, 2),
      canh: 'ngay',
      loi: c,
      trai: (q) => q,
    })),
    N.length < CHUYEN.length,
    `Đã nghe ${N.length} trên ${soMau(s)} mẩu. Mỗi ngày có một mẩu mới, tìm bong bóng ba chấm trong trại.`,
  );
  return B;
}
const SO = { 5: 'năm', 6: 'sáu', 7: 'bảy', 8: 'tám', 9: 'chín', 10: 'mười' };

/** Nhóm nào đang mở và đang cuộn tới đâu, để xem xong một cảnh thì về đúng chỗ. */
const nho = { mo: new Set(), cuon: 0, ma: '' };
/**
 * g: S, open, sheet, snd, hinh(tên người): địa chỉ ảnh, ten(tên): tên gọi, dien(cảnh): diễn lại, ve(): về sổ trại hoặc
 * null. lai: mở lại sau khi xem.
 */
export async function moSach(g, lai = false) {
  const B = await sachTruyen(g.S),
    tong = B.reduce((a, b) => a + b.L.length, 0);
  if (!lai) {
    nho.mo = new Set(B.length ? [B.length > 1 ? '' : B[0].ten] : []);
    nho.cuon = 0;
    nho.ma = '';
  }
  const mat = (L) => `<span class="mat2">${L.map((t) => `<img src="${g.hinh(t)}" alt="">`).join('')}</span>`,
    loi = (c) =>
      c.loi
        ? `<details class="chuyen" ${nho.ma === c.ma ? 'open' : ''}><summary>${mat(c.ai)}<b>${c.ten}</b></summary>${c.loi.loi.map(([t, l]) => `<p><b>${g.ten(t)}</b> ${l}</p>`).join('')}<button class="go" data-lai="${c.ma}">Diễn lại</button></details>`
        : `<button class="row dt" data-lai="${c.ma}">${mat(c.ai)}<span><b>${c.ten}</b></span><em>Diễn lại</em></button>`;
  g.open(
    `<h2>Chuyện đã qua</h2><p>${tong ? `${tong} chuyện đã xem. Bấm vào chuyện nào thì cả nhà diễn lại chuyện đó cho cháu xem.` : 'Chưa có chuyện nào. Giúp bác Molly một việc là có ngay.'}</p>${B.map((b) => `<details class="ngan sach" data-sach="${b.ten}" ${nho.mo.has(b.ten) ? 'open' : ''}><summary><span><b>${b.ten}</b></span><i class="soViec">${b.L.length}</i></summary><div>${b.nho ? `<p class="phu">${b.nho}</p>` : ''}${b.L.map(loi).join('')}${b.con && !b.nho ? '<p class="phu">Chuyện sau còn ở phía trước, tới lúc thì biết.</p>' : ''}</div></details>`).join('')}<button class="go wide">${g.ve ? 'Về sổ trại' : 'Đóng'}</button>`,
    (b) => {
      b.querySelectorAll('[data-sach]').forEach((x) => {
        x.ontoggle = () => {
          if (x.isConnected) nho.mo[x.open ? 'add' : 'delete'](x.dataset.sach);
        };
      });
      b.querySelector('.go.wide').onclick = () => {
        g.snd.tick();
        if (g.ve) g.ve();
        else g.sheet.close();
      };
      b.querySelectorAll('[data-lai]').forEach((x) => {
        x.onclick = async () => {
          const c = B.flatMap((q) => q.L).find((q) => q.ma === x.dataset.lai);
          if (!c) return;
          nho.cuon = g.sheet.scrollTop;
          nho.ma = c.ma;
          g.snd.start();
          g.snd.pop();
          if (await g.dien(c)) await moSach(g, true);
        };
      });
    },
  );
  if (lai) g.sheet.scrollTop = nho.cuon; /* open() đưa bảng về đầu nên cuộn lại sau */
}
