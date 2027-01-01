// Nối trại với tài khoản HPVN: tải, lưu, giờ máy chủ. Dùng thẳng cầu nối của game đang chạy (src/hpvn).
// Chỉ bật khi HPVN nhúng game và đưa kèm định danh. Bản thử mở trực tiếp thì moMang() trả null và không nạp gì thêm.
import * as R from './rules.js';
import * as T from './luattro.js';
import { capTrai, giuCap } from './cap.js';
import { donCuoi } from './chuongbon.js';
import { laTraiCu, xemTrai, doiTrai } from './doitrai.js';
import { NHA4, MON, chuKy, khoaTuan, tomTat, xepHang, choMayChu } from './cup.js';

const TEN_BAN = 'hang-soc-2'; // dấu của bản này trong bản lưu, để không bao giờ ghi đè trại của bản cũ
/** Vé ván chơi: máy chủ phát lúc vào màn, game nộp lại lúc thắng để ván đó được tính là thật. vao(trò): xin vé, đang giữ vé thì thôi. thang(trò, màn, điểm): nộp vé, gọi TRƯỚC khi lưu trại.
 * Bản công khai, hoặc máy chủ không có tính năng `runs`, thì hai hàm này không làm gì. */
export const veVan = { vao: () => {}, thang: () => {} };
const CHO_NOP = 4000,
  CHO_VE = 2000,
  VE_CU = 20 * 3_600_000; // chờ máy chủ nhận ván thắng, chờ vé chưa về, và tuổi vé phải xin lại (máy chủ bỏ vé sau 24 giờ)
const trongHpvn = window.parent !== window && /[#&]hpvn-handoff=/.test(location.hash),
  mai = new Promise(() => {});
/* Lượt gọi vé đang chờ mạng. Nghe ngay lúc nạp tệp, trước khi cầu nối được tải về: có mạng lại thì vé được nộp trước
   bản lưu của cầu nối. */
const choMang = new Set(),
  goiMang = () => {
    for (const f of [...choMang]) f();
  };
if (trongHpvn) {
  addEventListener('online', goiMang);
  addEventListener('focus', goiMang);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) goiMang();
  });
}

/**
 * Màn chặn cả trang. nut: danh sách chữ trên nút; trả về số thứ tự nút được bấm. tuThu: sau ngần ấy giây, hoặc lúc có
 * mạng lại, tự coi như đã bấm nút đầu.
 */
export function chan(tieu, loi, nut = [], tuThu = 0) {
  const e = document.querySelector('#chan');
  e.querySelector('h2').textContent = tieu;
  e.querySelector('p').textContent = loi;
  const khay = e.querySelector('div');
  khay.replaceChildren();
  e.hidden = false;
  return new Promise((ok) => {
    let hen = 0;
    const lai = () => xong(0),
      xong = (i) => {
        clearTimeout(hen);
        removeEventListener('online', lai);
        e.hidden = true;
        ok(i);
      };
    if (tuThu) {
      hen = setTimeout(lai, tuThu * 1000);
      addEventListener('online', lai);
    }
    nut.forEach((chu, i) => {
      const b = document.createElement('button');
      b.className = i ? 'plain' : 'go wide';
      b.textContent = chu;
      b.onclick = () => xong(i);
      khay.append(b);
      if (!i) b.focus();
    });
  });
}
/** Bảng dọn nhà: cho người chơi thấy trại cũ còn gì trước khi sang bản mới. Trả về khi bấm nút. */
function donNha(x) {
  const e = document.querySelector('#chan'),
    so = (n) => n.toLocaleString('vi-VN'),
    anh = (t) => `<img src="${new URL(`../assets/${t}.webp`, import.meta.url)}" alt="">`,
    dong = (t, b, c) => `<li>${anh(t)}<span><b>${b}</b><small>${c}</small></span></li>`,
    mon = Object.values(x.kho).reduce((a, b) => a + b, 0);
  e.querySelector('h2').textContent = 'Trại cũ đã dọn về đây';
  e.querySelector('p').textContent = `${x.ten}, cấp ${x.cap}`;
  e.classList.add('don');
  const khay = e.querySelector('div');
  khay.innerHTML = `<ul>${dong('mat-molly', `${so(x.xu)} Sickle`, 'Giữ nguyên từng đồng')}${x.tongMan ? dong('mat-percy', `${so(x.tongMan)} màn đã qua ở tám trò`, 'Chơi tiếp từ màn đang dở') : ''}${mon ? dong('mat-hagrid', `${so(mon)} món để dựng lại`, 'Ruộng, cây và đồ trang trí nằm trong khay Xây') : ''}${x.moc ? dong('mat-arthur', `Sáu việc sửa sang bậc ${x.moc}`, 'Lò, mương nước và chuồng cú đã sửa sẵn theo cấp cũ') : ''}</ul><p>Hang Sóc này là một câu chuyện mới, bắt đầu từ ngày đầu. Tấm biển gỗ khắc tên trại cũ dựng cạnh cổng. Bản cũ vẫn được HPVN cất riêng.</p><button class="go wide">Về Hang Sóc</button>`;
  e.hidden = false;
  const b = khay.querySelector('button');
  b.focus();
  return new Promise((ok) => {
    b.onclick = () => {
      e.hidden = true;
      e.classList.remove('don');
      ok();
    };
  });
}
const bam = (t) => {
  let h = 5381;
  for (const c of String(t)) h = (h * 33 + c.charCodeAt(0)) >>> 0;
  return h.toString(36);
};
const luc = (ms) =>
  new Date(ms).toLocaleString('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    hour: '2-digit',
    minute: '2-digit',
    day: 'numeric',
    month: 'numeric',
  });

export async function moMang() {
  if (!trongHpvn) return null;
  const [B, H, K, C, X] = await Promise.all([
    import('./hpvn/bridge.ts'),
    import('./hpvn/houseCup.ts'),
    import('./hpvn/serverClock.ts'),
    import('./sim/gameClock.ts'),
    import('./hpvn/exchange.ts'),
  ]);
  if (!B.identity || B.isStandaloneLocal) {
    await chan('Cần mở game từ HPVN', 'Phiên đăng nhập đã hết hạn. Bạn mở lại game từ trang HPVN nhé.', ['Tải lại']);
    B.reloadGame();
    await mai;
  }

  let goi;
  for (let lan = 1; ; lan++)
    try {
      goi = await B.loadFarm();
      break;
    } catch (e) {
      console.warn('chưa tải được trại', e);
      await chan(
        'Chưa mở được trại',
        'Mạng đang chập chờn. Trại của bạn vẫn nằm an toàn trên máy chủ. Có mạng lại là game tự mở.',
        ['Thử ngay'],
        Math.min(30, 5 * lan),
      );
    }
  let trai = null,
    moiDon = false;
  if (goi !== null) {
    let o = null;
    try {
      o = JSON.parse(goi);
    } catch {
      /* bản lưu hỏng, xử lý bên dưới */
    }
    if (o && typeof o === 'object' && o.game !== TEN_BAN) {
      /* Trại của bản cũ: máy chủ cất hẳn một bản riêng rồi mới được dọn sang. Máy chủ chưa biết cất thì dừng, không
         ghi đè. */
      if (!laTraiCu(o) || !B.hostSupports('archive')) {
        await chan(
          'Trại này thuộc phiên bản trước',
          'Bản mới chưa chuyển được trại cũ, nên game dừng ở đây và không ghi đè lên trại của bạn.',
        );
        await mai;
      }
      for (;;)
        try {
          await B.request('farm', { op: 'archive' });
          break;
        } catch (e) {
          console.warn('chưa cất được trại cũ', e);
          await chan(
            'Chưa cất được trại cũ',
            'Mạng đang chập chờn nên game chưa dọn trại sang. Trại cũ vẫn còn nguyên.',
            ['Thử lại'],
          );
        }
      if (!C.isClockTrusted()) await K.syncClockOnce(2500);
      trai = doiTrai(o, C.isClockTrusted() ? C.gameNow() : Date.now(), R, T);
      await donNha(xemTrai(o, T.DS, T.MAN));
      moiDon = true;
    } else trai = donCuoi(giuCap(R.moTrai(o?.trai)));
    if (trai && Number.isFinite(o.galleons)) trai.xu = Math.min(trai.xu, Math.max(0, Math.floor(o.galleons))); // máy chủ trừ tiền đổi ở ô galleons
    if (!trai) {
      const cu = B.previousSaves;
      for (;;) {
        const i = await chan(
          'Không đọc được bản lưu',
          cu.length
            ? 'Máy chủ còn giữ bản cũ hơn. Bản đang hỏng cũng được cất lại, không mất.'
            : 'Game dừng ở đây để không ghi đè lên trại của bạn. Bạn báo cho HPVN giúp nhé.',
          cu.map((c) => `Mở bản lúc ${luc(c.savedAt)}`),
        );
        try {
          await B.restorePreviousSave(cu[i].savedAt);
          B.reloadGame();
          await mai;
        } catch (e) {
          console.warn('chưa mở được bản cũ', e);
        }
      }
    }
  }

  if (!C.isClockTrusted()) await K.syncClockOnce(2500);
  K.keepClockInSync(() => {});
  /* Chưa biết giờ máy chủ thì trại chỉ đi tiếp theo thời gian đang mở; lúc biết giờ mới tính bù quãng vắng mặt. */
  const goc = trai?.luc ?? Date.now(),
    p0 = performance.now(),
    gio = () => (C.isClockTrusted() ? C.gameNow() : Math.round(goc + performance.now() - p0));
  let guiLuc = -1e9,
    choTu = 0;
  const phien = Math.random().toString(36).slice(2, 10),
    khoaNhap = `hang-soc-nhap-${bam(B.identity.uid)}`;
  /* Bản nháp trên máy: giữ phần chưa gửi được khi mất mạng rồi đóng trang. Chỉ dùng lại khi máy chủ chưa có bản nào mới hơn từ máy khác,
     và máy chủ chưa tự trừ tiền đổi (lúc đó galleons khác trai.xu). */
  const nhap = () => {
      try {
        return JSON.parse(localStorage.getItem(khoaNhap));
      } catch {
        return null;
      }
    },
    xoaNhap = () => {
      try {
        localStorage.removeItem(khoaNhap);
      } catch {
        /* bỏ qua */
      }
    };
  let cu = {};
  try {
    cu = JSON.parse(goi ?? '{}') ?? {};
  } catch {
    /* bỏ qua */
  }
  let layNhap = false;
  {
    const n = nhap();
    if (n && trai && !moiDon) {
      const s = donCuoi(giuCap(R.moTrai(n.trai)));
      if (
        s &&
        n.luc > (cu.lastSavedAt ?? 0) &&
        (cu.phien === n.phien || (cu.lastSavedAt ?? 0) === n.nen) &&
        (n.thu ?? 0) >= (trai.thu ?? 0) &&
        cu.galleons === cu.trai?.xu
      ) {
        trai = s;
        layNhap = true;
      } else xoaNhap();
    }
  }
  const nen = cu.lastSavedAt ?? 0,
    luuNhap = (s) => {
      try {
        localStorage.setItem(khoaNhap, JSON.stringify({ phien, nen, luc: gio(), thu: s.thu ?? 0, trai: s }));
        return true;
      } catch {
        return false; /* hết chỗ thì thôi */
      }
    };
  /* Vừa thắng một ván thì giữ bản lưu lại tới khi máy chủ nhận vé, nhiều nhất CHO_NOP. Trong lúc đó bản nháp trên
     máy giữ phần mới, nên đóng trang cũng không mất. */
  let giu = 0,
    giuTrai = null,
    giuGap = false;
  const doiGiu = [],
    hetGiu = () =>
      giu
        ? new Promise((ok) => {
            doiGiu.push(ok);
          })
        : null;
  const thaGiu = () => {
    if ((giu -= 1)) return;
    const s = giuTrai,
      gap = giuGap;
    giuTrai = null;
    giuGap = false;
    if (s) M.ghi(s);
    if (gap) M.ngay();
    doiGiu.splice(0).forEach((ok) => ok());
  };
  const M = {
    uid: B.identity.uid,
    trai,
    gio,
    moiDon,
    layNhap,
    tt: 'tot',
    nghe: () => {},
    /** Gọi sau mỗi việc người chơi làm; cầu nối gom lại, tối đa một lần gửi mỗi 5 giây. */
    ghi: (s) => {
      if (M.tt === 'thay') return;
      if (giu && (luuNhap(s) || !document.hidden)) {
        giuTrai = s;
        return;
      } /* trang sắp đóng mà máy không giữ được nháp thì gửi luôn, thà sai thứ tự còn hơn mất */
      B.queueFarmSave(M.goi(s));
      choTu ||= performance.now();
      if (M.tt === 'mat' || navigator.onLine === false || performance.now() - choTu > 8000) luuNhap(s);
      M.nhacViec?.();
      if (performance.now() - guiLuc > 30_000) M.ngay(); // việc đầu tiên sau một lúc nghỉ thì gửi ngay, để biết sớm nếu trại đã mở ở máy khác
    },
    goi: (s) =>
      JSON.stringify({
        game: TEN_BAN,
        v: 1,
        phien,
        lastSavedAt: gio(),
        level: M.cap(s),
        galleons: s.xu,
        hpvnInboxSeq: s.thu ?? 0,
        trai: s,
        ...choMayChu(s, gio()),
      }),
    /** Cấp máy chủ đọc: số việc đã xong cộng một; trại dọn từ bản cũ giữ cấp cũ để không mất quyền đổi tiền. */
    cap: (s) => Math.max(s.story + 1, s.cu?.cap ?? 0, s.story >= 9 ? Math.min(120, capTrai(s)) : 0), // qua cấp 10 mới theo cấp trại, nên chỗ đổi Sickle không mở sớm hơn trước
    vi: () => B.request('farm', { op: 'wallet' }),
    thu: (nghe) => B.setInboxListener(nghe),
    doiVao: async (n) => {
      const r = await X.exchangeSickles(n);
      return `Gringotts chuyển ${Number(r?.sickle ?? 0).toLocaleString('vi-VN')} Sickle vào trại`;
    },
    /** Lưu trại trước, rồi máy chủ trừ Sickle và cộng Galleon trong một lần. */
    doiRa: async (n) => {
      await hetGiu();
      const s = M.lay();
      B.queueFarmSave(M.goi(s));
      const r = await X.exchangeGalleons(n, { deferInbox: true });
      s.xu = Math.max(0, s.xu - Math.floor(r?.sicklesSpent ?? r?.sicklesDeducted ?? n));
      B.deliverInbox(r?.inbox);
      M.ghi(s);
      return `Đã đổi được ${Number(r?.galleons ?? 0).toLocaleString('vi-VN')} Galleon`;
    },
    /** Bảng tổng Cúp Nhà của tuần, từ máy chủ. */
    cup: async () => {
      const v = await H.fetchHouseCup();
      if (!v?.houses) return null;
      const k = chuKy(gio()),
        nha = NHA4.includes(v.house) ? v.house : null,
        l = v.allianceReward?.lastPayout,
        w = v.allianceReward ?? {};
      return tomTat({
        ...k,
        khoa: H.getActiveHouseCupWeekKey(),
        nha,
        tong: v.houses,
        mon: Object.fromEntries(MON.map((id) => [id, v.disciplines?.[id] ?? {}])),
        lien: [...H.houseCupAllianceStandings(nha)].map((x) => ({ ten: x.nameVi, nha: [...x.houses], diem: x.points })),
        nhat: l
          ? { ten: l.allianceNameVi, nha: [...l.houses], khoa: khoaTuan(Date.parse(`${l.cycleKey}T09:00:00Z`)) }
          : null,
        thuong:
          w.enabled === false
            ? null
            : {
                quy: w.poolAmount ?? 200_000,
                can: w.minGamesAnyMinigame ?? 5,
                van: w.memberBestPlays ?? 0,
                id: w.memberBestDiscipline ?? null,
                du: !!w.memberQualified,
              },
      });
    },
    bang: async (id) => {
      await B.flushFarmSave().catch(() => 0);
      const r = await B.request('farm', {
        op: 'board',
        game: id,
        period: 'weekly',
        weekKey: H.getActiveHouseCupWeekKey(),
      });
      return xepHang(
        (r?.entries ?? [])
          .filter((e) => NHA4.includes(e.house))
          .map((e) => ({
            ten: String(e.name ?? '').slice(0, 40),
            nha: e.house,
            man: Math.floor(e.weeklyCleared ?? 0),
            diem: Math.floor(e.weeklyScore ?? e.primaryValue ?? 0),
            toi: e.userId === B.identity.uid,
          })),
      );
    },
    metrics: B.hostSupports('metrics')
      ? (summary) => {
          void B.request('farm', { op: 'metrics', summary }).catch(() => 0);
        }
      : null,
    /** Bạn bè: chỉ có khi máy chủ khai báo `friends`. Máy chủ chỉ đưa phần trại đã lọc bằng traiXem(). */
    ban: B.hostSupports('friends')
      ? {
          ds: () => B.request('farm', { op: 'friends' }),
          tham: (uid) => B.request('farm', { op: 'visit', hostUid: uid }),
          giup: (uid, d) => B.request('farm', { op: 'help', hostUid: uid, ...d }),
          camOn: (uids) => B.request('farm', { op: 'thank', uids }),
          cua: (mo) => B.request('farm', { op: 'door', open: mo }),
          xin: (d) => B.request('farm', { op: 'befriend', ...d }),
          traLoi: (uid, ok) => B.request('farm', { op: 'answer', hostUid: uid, ok }),
          bo: (uid) => B.request('farm', { op: 'unfriend', hostUid: uid }),
          /** Việc lúc đi thăm (viectham.js): chỉ có khi máy chủ khai báo `friends2`. */
          viec: B.hostSupports('friends2')
            ? {
                treat: (uid, con) => B.request('farm', { op: 'treat', hostUid: uid, con }),
                find: (uid) => B.request('farm', { op: 'find', hostUid: uid }),
                stamp: (uid, dau) => B.request('farm', { op: 'stamp', hostUid: uid, dau }),
                praise: (uid) => B.request('farm', { op: 'praise', hostUid: uid }),
              }
            : null,
        }
      : null,
    /** Lời nhắc (nhacviec.js): chỉ có khi máy chủ khai báo `nhac`. Gửi các mốc sắp tới, danh sách rỗng là tắt. */
    nhac: B.hostSupports('nhac') ? (moc) => B.request('farm', { op: 'remind', moc }) : null,
    nhacViec: null,
    /**
     * Nhóm giúp làng: chỉ có khi máy chủ khai báo `village`. Góp hàng thì lưu trại trước, vì máy chủ chỉ nhận phần hàng
     * nằm sẵn trong bản lưu.
     */
    nhom: B.hostSupports('village')
      ? {
          hoi: async (viec, d = {}) => {
            if (viec === 'gop' || viec === 'gopbanh') {
              await hetGiu();
              B.queueFarmSave(M.goi(M.lay()));
              await B.flushFarmSave(true);
            }
            const r = await B.request('farm', { op: 'village', viec, ...d });
            return {
              ...r,
              thu: () => {
                if (r?.inbox?.length) B.deliverInbox(r.inbox);
              },
            };
          },
        }
      : null,
    ngay: () => {
      if (giu) giuGap = true;
      guiLuc = performance.now();
      void B.flushFarmSave(true);
    },
    an: () => {},
    taiLai: () => B.reloadGame(),
  };
  B.setSaveStatusListener((k) => {
    const tt = { saved: 'tot', error: 'mat', replaced: 'thay', 'too-big': 'to' }[k];
    if (tt === 'tot') {
      choTu = 0;
      if (!giu) xoaNhap();
    }
    if (tt === M.tt) return;
    const truoc = M.tt;
    M.tt = tt;
    M.nghe(tt, truoc);
  });
  if (B.hostSupports('runs')) {
    /**
     * Hỏi máy chủ, lỗi mạng thì thử lại thưa dần, tối đa `lan` lần. Có mạng lại thì thử ngay (choMang). Không được thì
     * trả null, không báo lỗi.
     */
    const hoi = async (d, lan) => {
      for (let i = 1; ; i++)
        try {
          return (await B.request('farm', d)) ?? {};
        } catch (e) {
          if (
            i >= lan ||
            M.tt === 'thay' ||
            B.classifySaveError(e) !== 'retryable' ||
            /UNSUPPORTED|INVALID|DENIED|UNAUTH|NOT.?FOUND/i.test(e?.code ?? '')
          )
            return null;
          await new Promise((ok) => {
            const lai = () => {
                clearTimeout(hen);
                choMang.delete(lai);
                ok();
              },
              hen = setTimeout(lai, Math.min(15, 3 * i) * 1000);
            choMang.add(lai);
          });
        }
    };
    /* Vé đang giữ nằm cả trên máy, để tải lại trang rồi chơi nốt ván dở vẫn nộp được vé cũ (xin vé mới là máy chủ bỏ vé cũ). `ds` là các phiên nối tiếp trên máy này:
       bản lưu cuối do phiên khác gửi thì máy khác đã chơi, vé ở đây có thể đã hỏng nên bỏ. */
    const khoaVe = `hang-soc-ve-${bam(B.identity.uid)}`,
      ve = {},
      soVe = { ds: [phien], ve: {} },
      luuVe = () => {
        try {
          localStorage.setItem(khoaVe, JSON.stringify(soVe));
        } catch {
          /* không giữ được thì lần sau xin vé mới */
        }
      };
    try {
      const o = JSON.parse(localStorage.getItem(khoaVe));
      if (Array.isArray(o?.ds) && (!cu.phien || o.ds.includes(cu.phien))) {
        soVe.ds = [...o.ds, phien].slice(-12);
        for (const [id, v] of Object.entries(o.ve ?? {}))
          if (typeof v?.t === 'string' && Math.abs(gio() - v.luc) < VE_CU) {
            soVe.ve[id] = v;
            ve[id] = { luc: v.luc, p: Promise.resolve(v.t) };
          }
      }
    } catch {
      /* sổ vé hỏng thì bỏ */
    }
    luuVe();
    const chuVe = (r) => (typeof r?.ticket === 'string' && r.ticket ? r.ticket : null),
      layVe = async (gameId) => chuVe(await hoi({ op: 'run-start', gameId }, 8));
    /** Mỗi trò giữ một lời hứa vé. Lời hứa này không bao giờ hỏng, chỉ trả null khi không có vé. */
    const cat = (id, p) => {
      const o = (ve[id] = { luc: gio(), p });
      void p.then((t) => {
        if (ve[id] !== o) return;
        if (t) {
          soVe.ve[id] = { t, luc: o.luc };
          luuVe();
        } else delete ve[id];
      });
    };
    veVan.vao = (id) => {
      if (!ve[id] || gio() - ve[id].luc > VE_CU) cat(id, layVe(id));
    };
    veVan.thang = (id, stage, score) => {
      const cu = ve[id];
      if (!cu) return;
      giu += 1;
      let da = false;
      const tha = () => {
          if (da) return;
          da = true;
          clearTimeout(hen);
          thaGiu();
        },
        hen = setTimeout(tha, CHO_NOP);
      cat(
        id,
        (async () => {
          const ticket = await Promise.race([
            cu.p,
            new Promise((ok) => {
              setTimeout(ok, CHO_VE);
            }),
          ]);
          if (!ticket) {
            tha();
            return cu.p;
          } // vé về muộn thì để dành cho ván sau
          delete soVe.ve[id];
          luuVe(); // vé dùng một lần
          const r = await hoi({ op: 'run-finish', gameId: id, ticket, stage, score }, 40);
          tha();
          return chuVe(r) ?? (M.tt === 'thay' ? null : layVe(id));
        })(),
      );
    };
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      M.an();
      M.ngay();
      M.nhacViec?.(true);
    }
  });
  addEventListener('pagehide', () => {
    M.an();
    M.ngay();
  });
  addEventListener('beforeunload', (e) => {
    if (M.tt === 'mat') e.preventDefault();
  });
  return M;
}
