// Cảnh ngắn cuối mỗi đơn của làng, và ba chuyện ở cấp 8, 10, 12. Cùng cách viết với chuyen.js: mỗi câu thoại tối đa hai
// câu ngắn.
import { LANG, soLang } from './donlang.js';
import { noiCho } from './noichuyen.js';

/** Đưa vài người ra đứng cạnh nhau ở góc o rồi quay vào họ. */
export async function hop(g, A, o, d = 16.5) {
  const { folk } = g,
    [x, z] = g.goc(o);
  folk.tron();
  const Q = folk.choThoang(A, x, z);
  A.forEach((t, i) => {
    const p = folk.by[t],
      [a, b] = Q[i];
    p.on = true;
    p.x = a;
    p.z = b;
    p.way = null;
    folk.nhin(t, i === A.length - 1 ? -1 : 1);
  });
  const P = A.map((t) => folk.by[t]),
    tx = P.reduce((s, p) => s + p.x, 0) / P.length;
  g.quay(tx, 1.8, P[0].z - 0.1, d, { d: d + 2 });
  await g.doi(1.2);
  return [tx, P[0].z];
}
export const ke = async (g, L) => {
  for (const [t, l] of L) {
    g.folk.by[t].wave = 0.5;
    await g.noi(t, l);
  }
};

export const CANH_LANG = {
  async lang(g) {
    const c = LANG[(soLang(g.S) - 1) % LANG.length],
      A = [...new Set(c.canh.map(([t]) => t))];
    g.cu();
    const [x, z] = await hop(g, A, c.o);
    await ke(g, c.canh);
    g.tim(x, 2.4, z);
    await g.doi(1.1);
  },
  /** Chuyện nối: một cảnh ngắn sau mỗi vài đơn, lời thoại nằm ở noichuyen.js. */
  async noi(g) {
    const c = g.canhCu ?? noiCho(g.S);
    if (!c) return;
    const { folk } = g;
    if (c.dem) g.dem(true);
    if (c.het === 'cu') g.cu();
    const A = [...new Set(c.loi.map(([t]) => t))],
      [x, z] = await hop(g, A, c.o, A.length > 2 ? 18 : 16.5);
    for (const [t, l, dang] of c.loi) {
      folk.by[t].wave = 0.5;
      if (dang) folk.dang(t, dang);
      await g.noi(t, l);
    }
    ({
      tim: () => g.tim(x, 2.4, z),
      rung: () => {
        g.snd.thump();
        g.rung(0.4);
      },
      no: () => {
        g.snd.big();
        g.no(x, 1.2, z + 0.4, ['#ffd257', '#ff9a4a', '#8fd3ea'], 40);
      },
      not: () => g.not(x, z, 10),
      sao: () => g.sao(A[0]),
      cu: () => g.cu(),
    })[c.het]?.();
    await g.doi(c.het ? 1.1 : 0.4);
    if (c.dem) g.dem(false);
  },
  async giua1(g) {
    const [x, z] = await hop(g, ['arthur', 'fred', 'george'], 'song', 18);
    await ke(g, [
      ['arthur', 'Các con nhìn này! Bánh xe đạp Muggle, vớt được ngay dưới suối.'],
      ['fred', 'Bố định đạp đi đâu ạ?'],
      ['arthur', 'Không đi đâu cả. Để suối đạp hộ bố.'],
    ]);
    g.no(x, 0.5, z + 0.4, ['#8fd3ea', '#d9f2fa', '#5fb0d4'], 40);
    g.snd.thump();
    await g.doi(0.9);
    await ke(g, [
      ['george', 'Nó quay rồi! Nước bắn lên tận vai anh Fred.'],
      ['fred', 'Bố ơi, làm cái to hơn thì tưới được cả ruộng đấy.'],
      ['arthur', 'To hơn à... Thư nào của Bill cũng kể bên đó người ta làm vậy. Mà dạo này thư nó ngắn hẳn.'],
    ]);
  },
  async giua2(g) {
    await hop(g, ['charlie', 'ginny', 'ron'], 'bo', 18);
    await ke(g, [
      ['charlie', 'Có con cừu cứ đứng ngoài rào nhìn vào từ sáng.'],
      ['ginny', 'Khoan. Nó đang mặc áo len.'],
      ['ron', 'Áo của tớ! Có chữ R kìa!'],
    ]);
    g.rung(0.4);
    await g.doi(0.6);
    await ke(g, [
      ['charlie', 'Ron, trông nó mặc hợp hơn em đấy.'],
      ['ron', 'Mẹ mà biết thì mẹ đan luôn cho cả đàn mất.'],
      ['ginny', 'Mẹ biết rồi. Mẹ đang đo cổ con thứ hai kìa.'],
    ]);
  },
  async giua3(g) {
    g.dem(true);
    const [x, z] = await hop(g, ['percy', 'molly', 'bill'], 'song', 18);
    await ke(g, [
      ['percy', 'Mẹ, tối nào Bill cũng ra suối nói chuyện với con vịt cao su của bố.'],
      ['molly', 'Nó nói gì con?'],
      ['percy', '"Anh không có lâu đài, nhưng nhà anh đông vui." Con ghi lại đủ cả.'],
    ]);
    g.tim(x + 0.6, 2.3, z);
    await g.doi(0.9);
    await ke(g, [
      ['bill', 'Mọi người đứng đó từ bao giờ thế?'],
      ['molly', 'Mẹ có nghe gì đâu. Mà con vịt thấy sao?'],
      ['bill', 'Nó bảo con cứ viết thư đi.'],
    ]);
    g.dem(false);
  },
};
