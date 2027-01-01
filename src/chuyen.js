// Kịch bản ba chương: từng cảnh ngắn nối các việc ở trại. Mỗi câu thoại tối đa hai câu ngắn.
import { SPOT, dich } from './world.js';
import { chuyenNay, nghe, nguoiKe } from './chuyenngay.js';
import { CHO, NHA9, O_NHA, DANG_VE, DI_LAM, DI_XA, LAC, QUAY, DOI } from './rules.js';

/**
 * g cho mượn: doi(giây), noi(ai, lời), quay(x, y, z, khoảng cách), folk, car, dongho, kimTruoc, nha(stage), no(...)
 * Mỗi cảnh là một hàm async; bấm màn hình để qua câu, bấm "Bỏ qua" để tới cuối cảnh.
 */
/** Hình vẽ gốc của ai nhìn sang trái thì ghi -1, để hai người luôn quay mặt vào nhau. */
const HUONG = {};
/** Đặt sẵn người vào chỗ khi máy quay còn ở nơi khác. */
const dat = (folk, ...L) => folk.datNhom(L);
/** Màn pháo hoa trên nền trời của cảnh cuối chương: bắn lần lượt, một quả hình ở giữa, rồi năm quả cùng lúc. */
async function dotPhao(g, ds, to) {
  const hep = innerHeight > innerWidth ? 0.46 : 0.66;
  for (let i = 0; i < ds.length; i++) {
    const hinh = ['tim', 'snitch'].includes(ds[i]);
    g.phaoTroi(
      hinh ? 0.2 : (((i * 0.618 + 0.3) % 1) * 2 - 1) * hep,
      hinh ? 0.45 : 0.18 + ((i * 0.37) % 1) * 0.58,
      ds[i],
    );
    await g.doi(hinh ? 1.1 : 0.42);
  }
  await g.doi(0.5);
  g.phaoTroi(0, 0.44, to, 1.15);
  await g.doi(1.9);
  for (let i = 0; i < 5; i++) {
    g.phaoTroi((i / 2 - 1) * hep, 0.6 - Math.abs(i - 2) * 0.15, i % 2 ? 'cau' : 'lieu', 1.1);
    await g.doi(0.09);
  }
  await g.doi(2.2);
}

export const CANH = {
  /** Chuyện nhà mỗi ngày: hai người đứng cạnh nhau ở một góc trại, nói ba bốn câu rồi về chỗ cũ. */
  async ngay(g) {
    const c = g.canhCu ?? chuyenNay(g.S);
    if (!c) return;
    const { folk } = g,
      A = nguoiKe(c),
      [x, z] = g.goc(c.o);
    folk.tron();
    const Q = folk.choThoang(A, x, z);
    A.forEach((t, i) => {
      const p = folk.by[t],
        [a, b] = Q[i];
      p.x = a;
      p.z = b;
      p.way = null;
      folk.nhin(t, (i ? -1 : 1) * (HUONG[t] ?? 1));
    });
    const P = A.map((t) => folk.by[t]);
    g.quay(P.reduce((a, p) => a + p.x, 0) / P.length, 1.8, P[0].z - 0.1, 15.5, { d: 17.5 });
    await g.doi(1.3);
    for (const [t, l] of c.loi) {
      folk.by[t].wave = 0.5;
      await g.noi(t, l);
    }
    if (!g.canhCu) g.quaVat = nghe(g.S, c);
  },
  /** Mở màn thật ngắn: một câu rồi trả ruộng cho người chơi. Đồng hồ chín kim để dành tới lúc bếp đỏ lửa. */
  async mo(g) {
    const { folk } = g;
    folk.dang('molly', 'molly-lo');
    g.quay(SPOT.nha.x - 0.4, 2.3, SPOT.nha.z + 1.6, 25);
    await g.doi(0.7);
    g.S.kim.molly = O_NHA;
    folk.dang('molly', 'molly-chao');
    await g.noi('molly', 'Cháu tới rồi à! Bếp nguội ngắt, nhà vắng tanh. Gặt giúp bác 6 bó lúa nhé.');
  },
  async bep(g) {
    const { folk } = g;
    g.quay(SPOT.nha.x + 0.2, 2.6, SPOT.nha.z + 1.2, 27);
    folk.dang('molly', 'molly-dua');
    g.snd.phep();
    g.sao('molly');
    await g.doi(1.05);
    g.nha(1);
    await g.doi(1.6);
    folk.dang('molly', 'molly-mung');
    await g.noi('molly', 'Nhà thức dậy rồi! Khói bếp này đứng tận London cũng ngửi thấy.');
    g.kimLai({ molly: DI_XA, arthur: DI_XA });
    await g.kim(
      [
        ['molly', O_NHA],
        ['arthur', DANG_VE],
      ],
      'Đồng hồ nhà Weasley',
      'Chín kim, mỗi người một kim. Kim bác Arthur vừa nhúc nhích. Mình gọi cả nhà về nhé?',
    );
  },
  async arthur(g) {
    const { folk, car } = g;
    g.quay(SPOT.xe.x + 0.6, 2.2, SPOT.xe.z + 0.2, 27);
    await g.doi(0.7);
    g.snd.xe();
    car.ve();
    await g.doi(3.3);
    g.snd.thump();
    g.snd.no();
    g.rung(1);
    g.no(SPOT.xe.x, 0.6, SPOT.xe.z, ['#8a8078', '#5f574f', '#b7aca0'], 46);
    await g.doi(0.7);
    folk.hien('arthur', SPOT.xe.x + 1.0, SPOT.xe.z + 0.8);
    folk.dang('arthur', 'arthur-mung');
    g.snd.win();
    await g.noi('arthur', 'Mùi bánh mì thơm lên tận mây! Xe thì hết xăng cũng ở trên mây.');
    folk.dang('arthur', 'arthur-dung');
    folk.di('molly', SPOT.molly.x - 1.15, SPOT.molly.z - 0.2, 1.7);
    g.quay((SPOT.molly.x - 1.15 + SPOT.arthur.x) / 2, 1.7, (SPOT.molly.z + SPOT.arthur.z) / 2 - 0.15, 24, { d: 23.5 });
    await folk.di('arthur', SPOT.arthur.x, SPOT.arthur.z, 1.7);
    folk.nhin('molly', -1);
    folk.nhin('arthur', 1);
    await g.doi(0.7);
    await g.noi('molly', 'Arthur! Lại cái xe ấy à?', 'molly-chao');
    folk.dang('molly', null);
    folk.ve('molly');
    g.nha(2);
    await g.kim(
      [
        ['arthur', O_NHA],
        ['ron', LAC],
      ],
      'Bác Arthur đã về nhà',
      'Nhưng kim của Ron vừa nhảy sang Lạc đường.',
    );
    g.quay(SPOT.arthur.x + 0.3, 1.55, SPOT.arthur.z + 0.4, 21, { d: 18.5 });
    await g.doi(0.6);
    await g.noi('arthur', g.S.order.say);
  },
  async mua(g) {
    const { folk } = g;
    const [rx, rz] = g.ruong();
    g.quay(rx, 1.6, rz - 1.5, 37);
    dat(
      folk,
      ['arthur', SPOT.arthur.x + 0.85, SPOT.arthur.z + 0.45, 1],
      ['molly', SPOT.molly.x - 0.65, SPOT.molly.z - 0.15, -1],
    );
    await g.doi(6.4);
    g.toi(0.6);
    folk.dang('arthur', 'arthur-mung');
    g.quay((SPOT.arthur.x + SPOT.molly.x) / 2 + 0.1, 1.6, (SPOT.arthur.z + SPOT.molly.z) / 2 + 0.1, 23, { d: 22.5 });
    await g.doi(0.9);
    await g.noi('arthur', 'Mưa trúng ruộng thật! Lần đầu bác làm, nó mưa trong bếp.');
    folk.dang('arthur', null);
    folk.dang('molly', 'molly-lo');
    await g.noi('molly', g.S.order.say);
    await g.noi('arthur', 'Bác có sẵn 2 cây đèn trong kho. Bấm Xây rồi đặt chỗ nào cháu thích.');
  },
  async den(g) {
    const { folk } = g;
    g.quay(SPOT.molly.x - 0.2, 1.65, SPOT.molly.z + 0.4, 22, { d: 19 });
    await g.doi(0.9);
    await g.kim([['ron', DANG_VE]], 'Kim của Ron quay lại rồi', 'Nó thấy đèn, đang tìm đường về.');
    folk.dang('molly', 'molly-chao');
    await g.noi('molly', g.S.order.say);
  },
  async ron(g) {
    const { folk } = g,
      [ax, az] = folk.nav.near(-3.6, -4.9);
    g.toi(0.71);
    folk.dang('molly', 'molly-lo');
    await folk.di('molly', -1.0 + dich.nha[0], -8.1 + dich.nha[1], 1.9);
    g.quay(-0.85, 1.35, -7.5, 19);
    await g.doi(1.2);
    folk.hien('ron', ax - 3.4, az + 0.9);
    folk.dang('ron', 'ron-vali');
    folk.di('arthur', 1.65 + dich.nha[0], -7.45 + dich.nha[1], 2.4);
    g.quay(ax - 2.9, 1.15, az + 0.6, 17, { x: ax - 3.25, y: 1.2, z: az + 0.7, d: 15.5 });
    await g.doi(1.3);
    await g.noi('ron', 'Mẹ ơi! Con thấy đèn!');
    folk.dang('ron', null);
    folk.nhin('arthur', -1);
    g.quay(-0.1, 1.45, -7.75, 17.7, { x: -0.95, y: 1.4, z: -7.65, d: 15.4 });
    g.snd.big();
    folk.dang('molly', 'molly-om');
    await Promise.all([folk.di('ron', -1.42, -7.55, 2.9), folk.di('molly', -0.48, -7.65, 2.1)]);
    folk.nhin('ron', 1);
    folk.dang('ron', 'ron-chay');
    folk.nhin('molly', 1);
    folk.nhin('arthur', -1);
    g.quay(-0.15, 1.42, -7.72, 15.9, { x: -0.95, y: 1.38, z: -7.65, d: 13.85 });
    g.tim(-0.95, 2.0, -7.6);
    await g.doi(1.6);
    folk.dang('ron', 'ron-an');
    folk.dang('molly', 'molly-mung');
    await g.noi('molly', 'Gầy đi rồi! Vào ăn đã, kể sau.');
    folk.dang('ron', 'ron-an');
    await g.noi('ron', 'Con lạc vì mải đuổi một con thần lùn. Với lại con đói.');
    g.quay(SPOT.nha.x + 0.35, 3.55, SPOT.nha.z + 1.1, 30.5, {
      x: SPOT.nha.x + 0.2,
      y: 3.35,
      z: SPOT.nha.z + 1.3,
      d: 27.5,
    });
    folk.dang('arthur', 'arthur-mung');
    await g.doi(1.2);
    g.snd.phep();
    g.nha(3);
    dat(
      folk,
      ['arthur', -1.15 + dich.nha[0], -7.85 + dich.nha[1], 1],
      ['molly', 0.25 + dich.nha[0], -8.15 + dich.nha[1], 1],
      ['ron', 1.35 + dich.nha[0], -7.8 + dich.nha[1], -1],
    );
    folk.dang('arthur', 'arthur-mung');
    await g.doi(2.4);
    await g.noi('arthur', 'Thêm một tầng cho Ron! Hơi nghiêng, mà nhà mình tầng nào chẳng nghiêng.');
    folk.dang('arthur', null);
    folk.dang('ron', null);
    folk.ve('arthur');
    folk.ve('molly');
    folk.ve('ron');
    await g.kim(
      [
        ['ron', O_NHA],
        ['ginny', DANG_VE],
      ],
      'Ron đã về nhà',
      'Ba kim về chỗ. Kim của Ginny cũng bắt đầu quay.',
    );
    g.quay(SPOT.molly.x, 1.65, SPOT.molly.z + 0.3, 21, {
      x: SPOT.molly.x + 0.35,
      y: 1.8,
      z: SPOT.molly.z + 0.05,
      d: 18,
    });
    await g.doi(0.7);
    folk.dang('molly', 'molly-chao');
    await g.noi('molly', g.S.order.say);
    folk.dang('molly', null);
  },
  async tiec(g) {
    const { folk } = g,
      [X, Z] = dich.nha;
    g.quay(SPOT.nha.x + 1.8, 3.45, SPOT.nha.z + 1.1, 34, {
      x: SPOT.nha.x - 0.15,
      y: 2.1,
      z: SPOT.nha.z + 2.5,
      d: 22.5,
    });
    g.toi(0.74);
    await g.doi(1.0);
    g.nhac('hoi');
    g.snd.big();
    g.nha(4);
    dat(
      folk,
      ['arthur', -1.55 + X, -8.05 + Z, 1],
      ['ginny', -0.35 + X, -7.85 + Z, 1],
      ['molly', 0.75 + X, -8.35 + Z, -1],
      ['ron', 1.8 + X, -8.15 + Z, 1],
      ['hermione', 2.75 + X, -7.35 + Z, -1],
      ['harry', 3.8 + X, -7.25 + Z, -1],
      ['luna', 4.85 + X, -7.4 + Z, -1],
      ['hagrid', 5.95 + X, -7.95 + Z, -1],
    );
    await g.doi(3.2);
    folk.dang('molly', 'molly-mung');
    await g.noi('ginny', 'Con về rồi đây! Con dắt theo cả đám bạn, mẹ đừng mắng nhé.');
    await g.noi('molly', 'Đủ ghế cho tất cả. Hang Sóc lại ấm như xưa!');
    await g.kim(
      [
        ['ginny', O_NHA],
        ['fred', QUAY],
        ['george', QUAY],
      ],
      'Bốn kim đã về nhà',
      'Khoan. Kim của Fred và George vừa nhảy sang Đang quậy.',
    );
    g.toi(0.83);
    g.quay(SPOT.nha.x + 1.8, 3.45, SPOT.nha.z + 1.1, 34, { x: SPOT.nha.x - 0.1, y: 2.1, z: SPOT.nha.z + 2.5, d: 22.5 });
    await g.doi(1.1);
    g.ngua(true);
    await g.doi(1.4);
    await dotPhao(g, ['cau', 'cau', 'lieu', 'cau', 'vong', 'cau', 'lieu', 'cau'], 'chuw');
    g.ngua(false);
    await g.doi(1.1);
    folk.dang('molly', 'molly-lo');
    await g.noi('molly', 'Fred! George! Lại là hai đứa bây!');
    folk.dang('molly', null);
    g.quay(SPOT.nha.x + 1.8, 2.85, SPOT.nha.z + 1.6, 29, {
      x: SPOT.nha.x + 2.1,
      y: 1.95,
      z: SPOT.nha.z + 2.9,
      d: 21.5,
    });
    await g.doi(0.7);
    await g.noi(
      'hermione',
      'Bọn tớ mang đồng hồ cát Cúp Nhà về đây. Cậu gặt lúa hay chơi trò nào, Nhà cậu cũng có thêm ngọc.',
    );
    await g.cup();
    g.het();
  },

  /* ---- chương hai: năm kim còn lại ---- */
  async fred(g) {
    const { folk } = g,
      x = SPOT.kho.x + 2.2,
      z = SPOT.kho.z + 3.1;
    g.quay(x + 0.4, 1.6, z + 0.4, 24, { x: x + 0.1, y: 1.55, z: z + 0.4, d: 19.5 });
    await g.doi(1.1);
    g.snd.no2();
    g.rung(0.9);
    g.no(x, 1, z, ['#b26be0', '#ff8ad0', '#ffd25a', '#6fe0d2'], 90);
    await g.doi(0.45);
    folk.hien('fred', x, z);
    g.snd.big();
    await g.doi(0.7);
    await g.noi('fred', 'Năm con trong một buổi! Đám thần lùn đó bọn tớ huấn luyện ba tháng đấy.');
    folk.dang('molly', 'molly-lo');
    g.quay(-3.4 + dich.nha[0], 1.55, -8.0 + dich.nha[1], 23, { d: 19 });
    await Promise.all([
      folk.di('molly', -2.9 + dich.nha[0], -7.75 + dich.nha[1], 2.6),
      folk.di('fred', -3.9 + dich.nha[0], -7.9 + dich.nha[1], 2.0),
    ]);
    folk.nhin('molly', -1);
    folk.nhin('fred', 1);
    await g.noi('molly', 'Fred Weasley! Ngần ấy tháng, không một lá thư!');
    folk.dang('molly', 'molly-om');
    g.tim(-3.4 + dich.nha[0], 2.0, -7.8 + dich.nha[1]);
    await g.doi(1.3);
    await g.noi('fred', 'Con có viết mà mẹ. Tại lá thư phát nổ dọc đường thôi.');
    folk.dang('molly', null);
    folk.ve('fred');
    folk.ve('molly');
    await g.kim([['fred', O_NHA]], 'Năm kim đã về nhà', 'Kim của George vẫn trỏ Đang quậy, mà lại rung bần bật.');
    g.quay(folk.by.fred.x + 0.3, 1.5, folk.by.fred.z + 0.3, 20, {
      x: folk.by.fred.x + 0.15,
      y: 1.5,
      z: folk.by.fred.z + 0.3,
      d: 17.5,
    });
    await g.doi(0.9);
    await g.noi('fred', g.S.order.say);
  },
  async george(g) {
    const { folk } = g,
      kx = SPOT.kho.x,
      kz = SPOT.kho.z;
    g.quay(kx + 0.8, 2.5, kz + 1.8, 24, { x: kx + 0.4, y: 2.35, z: kz + 1.9, d: 21 });
    await g.doi(1.2);
    g.snd.pop();
    g.rung(0.4);
    await g.doi(0.5);
    g.snd.no();
    g.no(kx + 0.5, 3.4, kz + 1.6, ['#d8f06a', '#9be04a', '#fff1d6'], 70);
    await g.doi(0.35);
    folk.hien('george', kx - 0.35, kz + 2.85);
    g.snd.thump();
    await g.doi(0.6);
    await g.noi('george', 'Bong rồi! Loại keo này bán chạy lắm đây.');
    const [X, Z] = dich.xe;
    dat(
      folk,
      ['arthur', SPOT.arthur.x, SPOT.arthur.z, 1],
      ['fred', -9.25 + X, -9.65 + Z, 1],
      ['molly', -7.45 + X, -10.75 + Z, -1],
    );
    await Promise.all([folk.di('george', -8.35 + X, -9.55 + Z, 2.1), g.doi(1.0)]);
    g.quay(-8.35 + X, 1.65, -9.7 + Z, 20.5, { x: -8.35 + X, y: 1.65, z: -9.85 + Z, d: 19.5 });
    await folk.di('molly', -7.45 + X, -9.5 + Z, 2.2);
    folk.nhin('molly', -1);
    folk.nhin('george', 1);
    folk.nhin('fred', 1);
    await g.doi(0.4);
    await g.noi('george', 'Con chào mẹ. Con là Fred.');
    await g.noi('fred', 'Đừng tin nó mẹ ơi. Con mới là Fred.');
    folk.dang('molly', 'molly-mung');
    await g.noi('molly', 'Mẹ đẻ ra hai đứa. Đứa nào nói dối, tối nay rửa bát.');
    folk.dang('molly', null);
    folk.ve('arthur');
    folk.ve('george');
    folk.ve('fred');
    folk.ve('molly');
    await g.kim(
      [
        ['george', O_NHA],
        ['percy', DI_LAM],
      ],
      'Sáu kim đã về nhà',
      'Kim của Percy nhích sang Đi làm, rồi đứng im ở đó.',
    );
    g.quay(SPOT.molly.x, 1.75, SPOT.molly.z + 0.15, 21, {
      x: SPOT.molly.x + 0.2,
      y: 1.8,
      z: SPOT.molly.z + 0.05,
      d: 18.5,
    });
    await g.doi(0.8);
    folk.dang('molly', 'molly-lo');
    await g.noi('molly', g.S.order.say);
    folk.dang('molly', null);
  },
  async thu(g) {
    const { folk } = g;
    g.toi(0.6);
    g.nhac('thuong');
    folk.dang('molly', 'molly-dua');
    g.quay(SPOT.molly.x - 0.8, 1.7, SPOT.molly.z + 0.6, 23, {
      x: SPOT.molly.x - 0.2,
      y: 1.75,
      z: SPOT.molly.z + 0.2,
      d: 19,
    });
    await g.doi(0.8);
    await g.noi('molly', 'Bác không trách gì cả. Bác chỉ viết: ghế của con vẫn để đó.');
    g.cu();
    g.snd.phep();
    g.quay(SPOT.cu.x, 3.4, SPOT.cu.z + 1, 33);
    await g.doi(3.0);
    await g.kim([['percy', DANG_VE]], 'Kim của Percy rung lên', 'Đang về. Lần đầu tiên sau bao nhiêu tháng.');
    folk.dang('molly', null);
    g.quay(SPOT.arthur.x + 0.4, 1.5, SPOT.arthur.z + 0.6, 22, {
      x: SPOT.arthur.x + 0.2,
      y: 1.5,
      z: SPOT.arthur.z + 0.5,
      d: 19,
    });
    await g.doi(0.7);
    await g.noi('arthur', g.S.order.say);
  },
  async percy(g) {
    const { folk } = g,
      [X, Z] = dich.xe,
      [ax, az] = folk.nav.near(-9.65 + X, -9.45 + Z);
    dat(
      folk,
      ['george', -10.15 + X, -10.15 + Z, 1],
      ['fred', -9.4 + X, -10.25 + Z, 1],
      ['arthur', -7.55 + X, -9.6 + Z, -1],
      ['molly', -7.45 + X, -10.8 + Z, -1],
    );
    folk.hien('percy', ax, az);
    folk.nhin('percy', 1);
    g.quay(ax + 0.9, 1.55, az - 0.1, 20, { x: ax + 0.75, y: 1.55, z: az - 0.1, d: 18.5 });
    await g.doi(1.6);
    await g.noi('percy', 'Con chỉ tạt qua xem lại sổ sách nhà mình thôi.');
    g.quay(-8.6 + X, 1.65, -9.7 + Z, 21, { x: -8.65 + X, y: 1.65, z: -9.85 + Z, d: 20.5 });
    const di = folk.di('percy', -8.75 + X, -9.45 + Z, 1.1);
    await g.doi(1.2);
    await g.noi('fred', 'Sổ sách nhà mình là cái hộp bánh quy, anh nhớ không?');
    await di;
    await g.doi(0.5);
    g.nhac('thuong');
    await g.noi('percy', 'Bố. Con sai rồi.');
    folk.dang('arthur', 'arthur-mung');
    await folk.di('arthur', -7.95 + X, -9.45 + Z, 1.6);
    folk.nhin('arthur', -1);
    folk.dang('arthur', 'arthur-mung');
    g.snd.big();
    g.tim(-8.35 + X, 2.1, -9.45 + Z);
    await g.doi(1.7);
    await g.noi('arthur', 'Về là được rồi. Bố vẫn để phần bánh cho con.');
    folk.dang('molly', 'molly-om');
    await folk.di('molly', -7.38 + X, -9.5 + Z, 2.4);
    folk.nhin('molly', -1);
    g.tim(-7.75 + X, 2.0, -9.45 + Z);
    await g.doi(1.3);
    folk.dang('molly', null);
    folk.dang('arthur', null);
    folk.ve('fred');
    folk.ve('george');
    folk.ve('molly');
    folk.ve('arthur');
    folk.ve('percy');
    await g.kim(
      [
        ['percy', O_NHA],
        ['charlie', DANG_VE],
      ],
      'Bảy kim đã về nhà',
      'Percy ngồi vào bàn, mở sổ. Ngoài đồi có tiếng gió lạ.',
    );
    g.quay(folk.by.hagrid.x - 0.3, 1.85, folk.by.hagrid.z + 0.2, 22, {
      x: folk.by.hagrid.x - 0.2,
      y: 1.85,
      z: folk.by.hagrid.z - 0.25,
      d: 19.5,
    });
    await g.doi(0.9);
    await g.noi('hagrid', g.S.order.say);
  },
  async charlie(g) {
    const { folk } = g,
      [X, Z] = dich.nha;
    dat(
      folk,
      ['ron', -1.7 + X, -8.3 + Z, 1],
      ['hermione', -0.9 + X, -8.6 + Z, 1],
      ['harry', 7.5 + X, -8.9 + Z, -1],
      ['luna', 8.2 + X, -8.4 + Z, -1],
      ['hagrid', 5.25 + X, -7.95 + Z, -1],
    );
    g.quay(1.2 + X, 1.4, -5.2 + Z, 36);
    await g.doi(1.2);
    g.rong(-13 + X, -1 + Z, 14 + X, -9 + Z);
    g.snd.gio();
    g.rung(0.5);
    await g.doi(2.4);
    g.rung(1);
    g.snd.no();
    g.no(6.2 + X, 4.4, -5.2 + Z, ['#ff7a2a', '#ffc23c', '#fff0b8'], 120);
    await g.doi(0.5);
    folk.hien('charlie', ...folk.nav.near(3.25 + X, -7.65 + Z));
    folk.nhin('charlie', 1);
    g.snd.thump();
    g.quay(4.25 + X, 1.75, -8.0 + Z, 21, { x: 4.3 + X, y: 1.8, z: -8.1 + Z, d: 20.5 });
    await g.doi(0.9);
    await g.noi('charlie', 'Chào cả nhà! Nó vừa hắt hơi, cháy mất cái mũ của anh.');
    await g.noi('hagrid', 'Ôi, nhìn đôi mắt nó kìa. Đẹp quá đi mất.');
    folk.dang('molly', 'molly-lo');
    folk.nhin('charlie', -1);
    g.quay(2.4 + X, 1.75, -8.0 + Z, 23, { x: 2.35 + X, y: 1.8, z: -8.15 + Z, d: 19.5 });
    await folk.di('molly', 1.45 + X, -7.85 + Z, 2.6);
    folk.nhin('molly', 1);
    await g.noi('molly', 'Charlie! Con rồng đó ngủ ngoài đồi, nghe rõ chưa?');
    await g.noi('charlie', 'Nghe rõ ạ. Mẹ con nó ngủ bên kia đồi hết rồi.');
    folk.dang('molly', null);
    folk.ve('molly');
    folk.ve('charlie');
    await g.kim(
      [
        ['charlie', O_NHA],
        ['bill', DANG_VE],
      ],
      'Tám kim đã về nhà',
      'Còn đúng một kim nữa.',
    );
    g.quay(SPOT.molly.x + 0.1, 1.75, SPOT.molly.z + 0.15, 21, { d: 18.5 });
    await g.doi(0.8);
    folk.dang('molly', 'molly-chao');
    await g.noi('molly', g.S.order.say);
    folk.dang('molly', null);
  },
  async bill(g) {
    const { folk } = g,
      [cx, cy, cz] = g.cua(),
      [X, Z] = dich.nha;
    dat(
      folk,
      ['molly', 2.4 + X, -7.85 + Z, 1],
      ['ron', -1.5 + X, -8.3 + Z, 1],
      ['hermione', -0.7 + X, -8.5 + Z, 1],
      ['harry', 0.1 + X, -8.6 + Z, 1],
      ['luna', 6.5 + X, -9.2 + Z, -1],
      ['hagrid', 7.4 + X, -9.1 + Z, -1],
      ['charlie', 8.0 + X, -8.5 + Z, -1],
      ['percy', 8.6 + X, -9.6 + Z, -1],
    );
    g.quay(3.4 + X, 1.75, -8.05 + Z, 21, { x: 3.38 + X, y: 1.8, z: -8.2 + Z, d: 19.5 });
    folk.hien('bill', ...folk.nav.near(8.2 + X, -7.5 + Z));
    await folk.di('bill', 4.35 + X, -7.75 + Z, 1.9);
    folk.nhin('bill', -1);
    await g.noi('bill', 'Sân đẹp quá! Suýt nữa anh đi nhầm nhà.');
    folk.dang('molly', 'molly-mung');
    await g.noi('bill', 'Mẹ, con ghép nó từ kính vỡ nhặt trong hầm mộ. Mỗi cánh là một người nhà mình.');
    g.nhac('thuong');
    g.toi(0.74);
    g.quay(cx, cy - 0.5, cz + 0.4, 10.5, { d: 11.5 });
    await g.doi(1.5);
    g.snd.phep();
    g.nha(5);
    dat(
      folk,
      ['ginny', -1.75 + X, -8.25 + Z, 1],
      ['molly', 0.45 + X, -8.15 + Z, 1],
      ['bill', 2.15 + X, -7.95 + Z, -1],
      ['ron', 3.45 + X, -8.15 + Z, -1],
      ['hermione', 4.55 + X, -8.65 + Z, -1],
    );
    await g.doi(1.1);
    g.snd.big();
    g.no(cx, cy, cz + 0.5, ['#e8463a', '#f6c234', '#2fae74', '#3a7fe0', '#d3479b'], 80);
    await g.doi(1.4);
    g.quay(cx + 0.5, 3.05, SPOT.nha.z + 1.8, 28, { x: 1.3 + X, y: 2.9, z: SPOT.nha.z + 2.0, d: 25 });
    await g.doi(1.8);
    await g.noi('molly', 'Chín cánh… Con đếm cả phần của Percy từ hồi nó chưa về.');
    await g.noi('bill', 'Con biết thế nào nó cũng về mà.');
    folk.dang('molly', null);
    folk.ve('molly');
    folk.ve('bill');
    await g.kim([['bill', O_NHA]], 'Đủ chín kim', 'Lâu lắm rồi, cả chín kim mới cùng trỏ một chỗ.');
    g.quay(SPOT.molly.x + 0.1, 1.75, SPOT.molly.z + 0.15, 21, { d: 18.5 });
    await g.doi(0.7);
    folk.dang('molly', 'molly-chao');
    await g.noi('molly', g.S.order.say);
    folk.dang('molly', null);
  },
  async canha(g) {
    const { folk } = g,
      [X, Z] = dich.nha,
      B = [
        ['arthur', -0.55, -7.8],
        ['ron', 0.25, -7.85],
        ['fred', 1.78, -7.9],
        ['ginny', 2.42, -7.5],
        ['george', 3.05, -7.15],
        ['percy', 3.72, -7.15],
        ['bill', 4.38, -7.2],
        ['charlie', 5.05, -7.7],
      ];
    g.toi(0.79);
    g.dem(true);
    dat(
      folk,
      ['harry', -2.8 + X, -8.9 + Z, 1],
      ['hermione', 6.4 + X, -8.8 + Z, -1],
      ['luna', 7.1 + X, -8.1 + Z, -1],
      ['hagrid', 8.0 + X, -8.7 + Z, -1],
    );
    g.quay(SPOT.nha.x + 1.85, 2.75, SPOT.nha.z + 1.9, 30, { x: 2.35 + X, y: 2.65, z: -9.15 + Z, d: 26 });
    B.forEach(([k, x, z]) => folk.di(k, ...folk.nav.near(x + X, z + Z), 2.4));
    folk.dang('molly', 'molly-dua');
    await folk.di('molly', 1.05 + X, -7.75 + Z, 1.8);
    await g.doi(1.6);
    for (const k of ['arthur', 'ron', 'molly', 'fred', 'ginny']) folk.nhin(k, 1);
    for (const k of ['george', 'percy', 'bill', 'charlie']) folk.nhin(k, -1);
    await g.noi('molly', 'Ngồi yên để mẹ đếm. Một, hai, ba…');
    await g.kim(
      NHA9.map(([k]) => [k, DOI]),
      'Cả chín kim cùng trỏ Đói bụng',
      'Đồng hồ này chưa sai bao giờ.',
      true,
    );
    folk.dang('ron', 'ron-an');
    await g.noi('ron', 'Con đói từ lúc đếm tới hai rồi.');
    folk.dang('arthur', 'arthur-mung');
    await g.noi('arthur', 'Mà này, con vịt cao su của người Muggle dùng để làm gì nhỉ?');
    folk.dang('molly', 'molly-mung');
    g.nhac('hoi');
    g.tim(SPOT.tiec.x - 1.1, 2.6, SPOT.tiec.z + 0.8);
    await g.doi(1.2);
    await g.noi('fred', 'Lần này có xin phép đàng hoàng nhé mẹ!');
    g.quay(SPOT.nha.x + 1.8, 3.45, SPOT.nha.z + 1.1, 34, { x: 2.35 + X, y: 2.65, z: -9.15 + Z, d: 26 });
    g.ngua(true);
    await g.doi(1.4);
    await dotPhao(
      g,
      ['cau', 'vong', 'cau', 'lieu', 'cau', 'tim', 'cau', 'lieu', 'vong', 'cau', 'snitch', 'cau'],
      'phuong',
    );
    g.ngua(false);
    await g.doi(1.1);
    g.nhac('thuong');
    g.quay(SPOT.nha.x + 1.85, 2.75, SPOT.nha.z + 1.9, 30, { x: 2.35 + X, y: 2.65, z: -9.15 + Z, d: 25.5 });
    await g.doi(0.8);
    await g.noi('molly', 'Đủ chín. Cảm ơn cháu, người thứ mười của Hang Sóc.');
    for (const k of Object.keys(g.S.kim)) g.S.kim[k] = O_NHA;
    g.het();
  },

  /* ---- chương ba: cả nhà giấu bác Molly làm sinh nhật ---- */
  async trung(g) {
    const { folk } = g,
      { x, z } = SPOT.ga;
    dat(folk, ['ginny', x + 3.0, z + 2.2, 1], ['molly', x + 7.4, z + 1.4, -1]);
    g.quay(x + 3.6, 1.45, z + 1.7, 19, { x: x + 3.85, y: 1.5, z: z + 1.8, d: 18.5 });
    folk.dang('molly', 'molly-lo');
    g.snd.ga();
    await folk.di('molly', x + 4.7, z + 2.2, 1.9);
    folk.nhin('molly', -1);
    await g.noi('molly', 'Ginny, con giấu gì sau lưng đấy?');
    await g.noi('ginny', 'Dạ, bốn cái tất cuộn tròn ạ.');
    g.snd.ga();
    await g.doi(0.6);
    await g.noi('molly', 'Tất gì mà kêu cục tác thế? Nhớ giặt cho kỹ đấy.');
    folk.dang('molly', null);
    await folk.di('molly', x + 7.4, z + 1.2, 1.9);
    folk.ve('molly');
    const [a, b] = g.goc('ruong');
    dat(folk, ['luna', a, b]);
    g.quay(a, 1.7, b, 18);
    await g.doi(1.1);
    await g.noi('luna', g.S.order.say);
  },
  async man(g) {
    const { folk } = g,
      [x, z] = g.goc('ruong');
    dat(folk, ['ron', x - 1.0, z, 1], ['luna', x + 1.1, z + 0.1, -1]);
    folk.nhin('luna', -1);
    g.quay(x + 0.05, 2.25, z - 0.2, 20, { x: x + 0.05, y: 2.25, z: z - 0.2, d: 19.5 });
    await g.doi(1.2);
    await g.noi('luna', 'Tớ buộc thử ba chùm vào lưng Ron rồi. Bay tốt lắm.');
    g.chum('ron', true);
    g.snd.phep();
    folk.by.ron.cao = 2.3;
    folk.dang('ron', 'ron-chay');
    await g.doi(1.7);
    await g.noi('ron', 'Thả tớ xuống! Tớ mới ăn có nửa bữa!');
    await g.noi('luna', 'Vậy là một ngọn đèn cần ít mận hơn một Ron.');
    folk.by.ron.cao = 0;
    await g.doi(0.4);
    g.chum('ron', false);
    await g.doi(0.5);
    g.snd.thump();
    g.rung(0.5);
    folk.dang('ron', 'ron-an');
    await g.doi(0.5);
    await g.noi('ron', g.S.order.say);
    folk.dang('ron', null);
  },
  async tao(g) {
    const { folk } = g,
      x = SPOT.oven.x + 0.4,
      z = SPOT.oven.z + 2.3;
    dat(folk, ['ron', x - 0.9, z, 1], ['percy', x + 0.45, z + 0.1, 1], ['molly', x + 5.0, z - 0.2, -1]);
    g.quay(x - 0.2, 1.75, z - 0.5, 19);
    folk.dang('ron', 'ron-an');
    await g.doi(1.1);
    await g.noi('ron', 'Ngon. Nhưng muốn chắc thì phải thử thêm miếng nữa.');
    folk.dang('ron', null);
    g.quay(x + 0.65, 1.75, z - 0.35, 20, { x: x + 0.5, y: 1.75, z: z - 0.4, d: 19.5 });
    await folk.di('molly', x + 1.85, z, 2.4);
    folk.nhin('molly', -1);
    await g.noi('molly', 'Mùi bánh táo ở đâu ra thế nhỉ?');
    folk.nhin('percy', 1);
    await g.noi('percy', 'Thưa mẹ, mùi mực in của Bộ đấy ạ. Loại mới.');
    folk.dang('molly', 'molly-lo');
    g.quay(x + 1.25, 1.85, z - 0.2, 16, { x: x + 0.5, y: 1.8, z: z - 0.35, d: 19 });
    await g.doi(0.9);
    await g.noi('molly', 'Hồi bé, sinh nhật nào bà ngoại cũng nướng cho mẹ một cái. Thơm y như thế này.');
    folk.dang('molly', 'molly-chao');
    folk.ve('molly');
    await g.doi(1.0);
    folk.dang('molly', null);
    const [a, b] = g.goc('ruong');
    dat(folk, ['fred', a - 0.8, b, 1], ['george', a + 0.9, b + 0.1, -1]);
    folk.nhin('george', -1);
    g.quay(a, 1.8, b, 18);
    await g.doi(1.1);
    await g.noi('fred', g.S.order.say);
  },
  async ken(g) {
    const { folk } = g,
      [x, z] = g.goc('ruong'),
      [rx] = g.ruong();
    dat(folk, ['fred', x - 1.0, z, 1], ['george', x + 1.0, z + 0.1, -1]);
    folk.nhin('george', -1);
    g.quay(x, 1.7, z - 0.4, 18, { d: 18.5 });
    await g.doi(1.0);
    await g.noi('george', 'Tập khẽ thôi nhé, kẻo mẹ nghe thấy.');
    g.snd.khuc();
    g.not(x, z, 26);
    g.nem('ken', rx, z - 1.2, 9);
    g.rung(0.4);
    dat(
      folk,
      ['arthur', SPOT.arthur.x + 0.8, SPOT.arthur.z + 0.4, 1],
      ['molly', SPOT.molly.x - 0.75, SPOT.molly.z - 0.15, -1],
      ['ginny', SPOT.molly.x + 1.8, SPOT.molly.z - 0.4, -1],
    );
    await g.doi(3.4);
    folk.dang('molly', 'molly-lo');
    g.quay((SPOT.molly.x + SPOT.arthur.x) / 2, 1.75, SPOT.molly.z - 0.2, 22, {
      x: (SPOT.molly.x + SPOT.arthur.x) / 2 + 0.05,
      y: 1.75,
      z: SPOT.molly.z - 0.3,
      d: 21.5,
    });
    await g.doi(0.9);
    await g.noi('molly', 'Con vịt nào kêu ngoài đồng thế?');
    folk.dang('arthur', 'arthur-mung');
    await g.noi('arthur', 'Vịt cao su của anh đấy, mình ạ!');
    folk.dang('molly', null);
    folk.dang('arthur', null);
    dat(folk, ['hermione', SPOT.vac.x + 1.3, SPOT.vac.z + 0.8, -1]);
    folk.nhin('hermione', -1);
    g.quay(SPOT.vac.x + 0.65, 1.45, SPOT.vac.z + 0.4, 17, { x: SPOT.vac.x + 0.75, y: 1.5, z: SPOT.vac.z + 0.4, d: 17 });
    await g.doi(1.3);
    await g.noi('hermione', g.S.order.say);
  },
  async vac(g) {
    const { folk } = g,
      { x, z } = SPOT.vac;
    dat(folk, ['harry', x - 1.25, z + 0.85, 1], ['hermione', x + 1.35, z + 0.85, -1]);
    folk.nhin('hermione', -1);
    g.quay(x + 0.05, 1.55, z + 0.3, 20, { d: 19.5 });
    await g.doi(1.1);
    g.soi();
    await g.doi(0.6);
    await g.noi('harry', 'Cái muỗng vừa tự bơi sang bờ bên kia kìa.');
    await g.noi('hermione', 'Trong sách có ghi. Trang sau ghi là chạy.');
    g.soi();
    g.rung(0.8);
    g.snd.no();
    g.no(x, 1.4, z, ['#6fe0a0', '#c56bff', '#ff9ad8'], 80);
    folk.di('harry', x - 3.6, z + 2.6, 3.2);
    folk.di('hermione', x + 4.4, z + 2.4, 3.2);
    await g.doi(1.9);
    const [a, b] = g.goc('ruong');
    dat(folk, ['hagrid', a, b + 0.2]);
    g.quay(a, 1.9, b, 20);
    await g.doi(1.1);
    await g.noi('hagrid', g.S.order.say);
  },
  async nhay(g) {
    const { folk } = g,
      [x, z] = g.goc('ruong');
    dat(folk, ['hagrid', x, z + 0.2]);
    g.quay(x, 1.9, z, 20);
    await g.doi(0.9);
    g.nem('nhay', x, z + 0.4, 10);
    await g.doi(0.9);
    await g.noi('hagrid', 'Giữ lấy nó! À không, nó đang giữ bác!');
    g.nem('nhay', x, z + 0.4, 6);
    await g.noi('hagrid', 'Ngoan nào. Nó chỉ muốn chơi thôi mà.');
    /* một nhịp lặng: bác Molly tưởng cả nhà đã quên */
    g.nhac('thuong');
    g.dem(true);
    for (const p of folk.all) if (!['molly', 'luna'].includes(p.ten)) p.on = false;
    dat(folk, ['molly', SPOT.molly.x + 0.2, SPOT.molly.z + 0.4, 1]);
    folk.dang('molly', 'molly-lo');
    g.quay(SPOT.molly.x + 0.8, 1.9, SPOT.molly.z + 0.3, 19, {
      x: SPOT.molly.x + 1.0,
      y: 1.85,
      z: SPOT.molly.z + 0.2,
      d: 18.5,
    });
    await g.doi(2.6);
    await g.noi('molly', 'Mai là sinh nhật bác. Chắc tụi nó bận quá nên quên mất.');
    dat(folk, ['luna', SPOT.molly.x + 5.0, SPOT.molly.z + 0.9, -1]);
    await folk.di('luna', SPOT.molly.x + 1.85, SPOT.molly.z + 0.5, 1.5);
    folk.nhin('luna', -1);
    await g.noi('luna', 'Nhiều thứ cháu tưởng bị quên, hóa ra chỉ đang trốn thôi ạ.');
    await g.doi(0.6);
    folk.dang('molly', 'molly-chao');
    g.tim(SPOT.molly.x + 0.4, 2.5, SPOT.molly.z + 0.5);
    await g.doi(1.2);
    g.dem(false);
    const [a, b] = g.goc('lo');
    dat(folk, ['percy', a, b]);
    g.quay(a, 1.7, b - 0.2, 18);
    await g.doi(1.9);
    await g.noi('percy', g.S.order.say);
  },
  async sinhnhat(g) {
    g.nhac('');
    const { folk } = g,
      [X, Z] = dich.nha,
      K = [2.55 + X, -7.3 + Z],
      B = [
        ['ginny', 3.55, -7.3],
        ['percy', 4.3, -7.5],
        ['fred', 1.05, -8.55],
        ['george', 6.15, -8.35],
        ['bill', 1.95, -8.3],
        ['charlie', 6.75, -7.75],
        ['ron', 5.45, -7.45],
        ['harry', -0.45, -8.65],
        ['hermione', 0.25, -8.85],
        ['luna', 4.85, -8.1],
        ['hagrid', 7.45, -8.55],
      ];
    g.dem(true);
    dat(
      folk,
      ...B.map(([k, a, b]) => [k, ...folk.nav.near(a + X, b + Z)]),
      ['arthur', -3.6 + X, -8.7 + Z, 1],
      ['molly', -2.6 + X, -8.6 + Z, 1],
    );
    for (const [k] of B) folk.nhin(k, -1);
    for (const k of ['fred', 'harry', 'hermione', 'bill']) folk.nhin(k, 1);
    folk.dang('molly', 'molly-chao');
    g.quay(-2.6 + X, 1.8, -8.3 + Z, 18, { x: -3.1 + X, y: 1.75, z: -8.4 + Z, d: 17.5 });
    await g.doi(2.0);
    await g.noi('arthur', 'Mình nhắm mắt lại nhé. Thêm mấy bước nữa thôi.');
    await g.noi('molly', 'Anh lại rước thêm con vịt nào về đấy à?');
    folk.di('arthur', 0.35 + X, -7.75 + Z, 1.6);
    const di = folk.di('molly', 1.35 + X, -7.4 + Z, 1.7);
    g.quay(2.7 + X, 2.15, -7.9 + Z, 25, { x: 2.68 + X, y: 2.15, z: -8.15 + Z, d: 22 });
    await di;
    folk.nhin('molly', 1);
    folk.nhin('bill', -1);
    await g.doi(0.4);
    g.banhKem([K[0], K[1]]);
    g.snd.big();
    g.no(K[0], 1.6, K[1], ['#ffd257', '#ff8ad0', '#7fe0d6', '#fff1d6'], 90);
    await g.doi(0.5);
    g.snd.khuc();
    g.not(K[0], K[1], 30);
    for (const [k] of B) folk.by[k].wave = 4;
    folk.dang('molly', 'molly-mung');
    await g.doi(1.2);
    await g.noi('ginny', 'Chúc mừng sinh nhật mẹ!');
    g.nhac('hoi');
    await g.doi(1.4);
    await g.noi('molly', 'Vậy ra mấy hôm nay, cả nhà giấu mẹ chuyện này à?');
    await g.noi('percy', 'Kế hoạch mười một trang, mẹ ạ. Con có cả phụ lục.');
    await g.noi('fred', 'Phụ lục là phần tụi con lỡ đốt.');
    g.quay(K[0] - 0.5, 1.9, K[1] - 0.45, 15.5, { x: 1.95 + X, y: 1.9, z: -7.9 + Z, d: 16.5 });
    await g.doi(0.7);
    await g.noi('bill', 'Chín ngọn nến, mỗi kim đồng hồ một ngọn. Mẹ ước đi.');
    g.tim(K[0], 2.8, K[1]);
    await g.doi(1.4);
    g.nhac('thuong');
    g.quay(3.15 + X, 2.35, -8.3 + Z, 27, { x: 3.1 + X, y: 2.55, z: -8.85 + Z, d: 25 });
    await g.doi(0.7);
    await g.noi('luna', 'Giờ mỗi người thả một ngọn. Ước xong hẵng buông tay nhé.');
    for (const k of ['ginny', 'ron', 'molly', 'luna', 'harry', 'fred', 'hermione', 'arthur', 'percy']) {
      g.thaDen(k);
      g.snd.chime(1);
      await g.doi(0.22);
    }
    await g.doi(1.3);
    g.quay(SPOT.nha.x + 1.8, 3.45, SPOT.nha.z + 1.1, 34);
    g.ngua(true);
    g.denTroi.tatCa(48);
    await g.doi(10.4);
    g.ngua(false);
    await g.doi(1.0);
    folk.dang('molly', 'molly-chao');
    g.quay(0.85 + X, 1.85, -7.7 + Z, 15.5, { x: 0.85 + X, y: 1.85, z: -7.75 + Z, d: 15.5 });
    await g.doi(1.5);
    await g.noi('arthur', 'Mình ước gì thế?');
    await g.noi('molly', 'Em chẳng ước gì cả. Đủ hết rồi.');
    await g.doi(0.5);
    folk.dang('molly', 'molly-dua');
    await g.noi('molly', 'Còn cháu, lại đây nào. Miếng đầu tiên là của cháu.');
    folk.dang('molly', null);
    await g.kim([], 'Chín kim đứng yên', 'Kim của bác Molly vẫn trỏ Ở nhà. Nó chưa bao giờ rời chỗ đó.');
    g.het();
  },
};
export { CHO, DOI };
