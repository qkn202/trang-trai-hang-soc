// Mười một cảnh của chương bốn "Kim thứ mười". Cùng cách viết với chuyen.js: mỗi câu thoại tối đa hai câu ngắn.
import { itDong } from './caidat.js';
import { SPOT, dich, streamZ } from './world.js';
import { aoD } from './dat.js';
import { O_NHA } from './rules.js';

const dat = (folk, ...L) => folk.datNhom(L);
const giau = (folk, tru) => {
  for (const p of folk.all) if (!tru.includes(p.ten)) p.on = false;
};
/**
 * Nơi dựng lều cưới trong cảnh: khoảng cỏ bên phải nhà; nhà đã dời tới sát mép đất hoặc mép nước thì dựng bên trái,
 * không thì ngay trước sân.
 */
const leu = () => {
  const [X, Z] = dich.nha;
  if (!X && !Z) return [5.35, -10.35];
  const hop = ([x, z]) =>
    Math.abs(x) < 11.5 &&
    [-1.6, 0, 1.6].every((a) =>
      [-1.2, 0, 1.2, 2.4].every((b) => Math.abs(z + b - streamZ(x + a)) > 1.5 && aoD(x + a, z + b) > 0.4),
    );
  return (
    [
      [5.35 + X, -10.35 + Z],
      [5.35 + X, -9.15 + Z],
      [-5.2 + X, -9.85 + Z],
      [1.4 + X, -6.2 + Z],
      [1.4 + X, -8.2 + Z],
    ].find(hop) ?? [5.35 + X, -9.15 + Z]
  );
};
/** Hai người khiêu vũ: cùng bước sang một bên, đổi mặt, xoay lại. */
async function nhay(g, cap, nhip = 8) {
  const { folk } = g,
    O = cap.map(([a, b]) => [folk.by[a], folk.by[b], folk.by[a].x, folk.by[b].x, folk.by[a].z]);
  for (let i = 0; i < nhip; i++) {
    const s = i % 2 ? 1 : -1;
    O.forEach(([p, q, x, y, z], j) => {
      const lech = (j % 2 ? -s : s) * 0.34,
        vong = i % 4 === 3;
      folk.di(p.ten, (vong ? y : x) + lech, z + (vong ? 0.18 : 0), 1.1);
      folk.di(q.ten, (vong ? x : y) + lech, z - (vong ? 0.18 : 0), 1.1);
    });
    await g.doi(0.78);
    O.forEach(([p, q]) => {
      p.s.flip = q.x > p.x ? 1 : -1;
      q.s.flip = -p.s.flip;
    });
    g.not((O[0][2] + O[0][3]) / 2, O[0][4], 3);
  }
}

export const CANH_CUOI = {
  /** Mở chương: đồng hồ rung như đang chờ ai, rồi cú mang thư tới. */
  async cuoi0(g) {
    const { folk } = g,
      x = SPOT.molly.x,
      z = SPOT.molly.z;
    giau(folk, ['molly', 'arthur', 'bill']);
    dat(folk, ['molly', x, z, 1], ['arthur', x - 1.35, z + 0.35, 1], ['bill', -30, -30]);
    g.quay(x, 1.85, z + 0.3, 21, { x, y: 1.85, z: z + 0.2, d: 19.5 });
    folk.dang('molly', 'molly-lo');
    await g.doi(1.0);
    await g.kim([], 'Chín kim cùng rung lên', 'Cả nhà đang ở đây, vậy mà nó cứ rung như chờ thêm ai.');
    await g.noi('molly', 'Lạ thật. Đủ chín kim rồi, nó còn chờ ai nữa nhỉ?');
    g.cu();
    await g.doi(1.2);
    folk.hien('bill', x + 4.8, z + 0.9);
    await folk.di('bill', x + 1.35, z + 0.4, 2.0);
    folk.nhin('bill', -1);
    folk.nhin('molly', 1);
    await g.noi('bill', 'Mẹ ơi, thư của con. Mẹ ngửi thử xem, có mùi hoa ly.');
    folk.dang('molly', 'molly-dua');
    await g.noi('molly', 'Thư của cô nào thế này?');
    await g.noi('bill', 'Của Fleur. Cô ấy nhận lời rồi, mẹ ạ. Tụi con muốn cưới ngay ở sân nhà mình.');
    folk.dang('arthur', 'arthur-mung');
    await g.noi('arthur', 'Cưới! Ở sân này! Mình ơi, nhà mình còn mấy cái ghế lành nhỉ?');
    folk.dang('molly', 'molly-lo');
    await g.noi('molly', 'Ba cái. Với một cái hay cắn người.');
    folk.dang('molly', 'molly-om');
    g.tim(x + 0.5, 2.4, z + 0.4);
    await g.doi(1.4);
    await g.noi('bill', 'Sổ trại có thêm trang mới đấy, em. Anh ghi hết việc cần nhờ vào đó rồi.');
  },
  /** Fleur tới Hang Sóc lần đầu. */
  async cuoi1(g) {
    const { folk } = g,
      x = SPOT.tiec.x,
      z = SPOT.tiec.z + 1.15;
    giau(folk, ['ginny', 'molly', 'bill', 'fleur']);
    dat(folk, ['molly', x - 0.65, z, 1], ['ginny', x - 1.65, z + 0.1, 1], ['bill', -30, -30], ['fleur', -30, -30]);
    folk.dang('molly', null);
    g.quay(x + 0.1, 1.85, z - 0.4, 21, { x: x - 0.05, y: 1.95, z: z - 0.8, d: 21 });
    folk.hien('bill', x + 5.6, z + 0.4);
    folk.hien('fleur', x + 6.8, z + 0.2);
    folk.di('bill', x + 0.55, z + 0.05, 1.7);
    await folk.di('fleur', x + 1.55, z, 1.7);
    folk.nhin('fleur', 1);
    folk.nhin('bill', -1);
    g.not(x + 1.4, z, 14);
    await g.noi('ginny', 'Chị ấy đi tới đâu là cỏ dạt ra tới đó kìa.');
    await g.noi('fleur', 'Ngôi nhà này… nó đứng được thật hả anh?');
    folk.dang('molly', 'molly-lo');
    await g.noi('molly', 'Nó đứng được bốn mươi năm rồi, cháu ạ.');
    await g.noi('fleur', 'Vậy là giỏi hơn lâu đài nhà cháu. Lâu đài thì phải có cột chống.');
    await g.noi('bill', 'Fleur đang khen đấy, mẹ.');
    folk.dang('molly', null);
    await g.noi('molly', 'Ừ. Khen lạ tai thật.');
  },
  async cuoi2(g) {
    const { folk } = g,
      x = SPOT.molly.x + 0.7,
      z = SPOT.molly.z + 0.3;
    giau(folk, ['molly', 'fleur', 'ron', 'hermione']);
    dat(
      folk,
      ['molly', x - 0.5, z, 1],
      ['fleur', x + 0.65, z + 0.15, 1],
      ['ron', x - 1.55, z + 0.35, 1],
      ['hermione', x + 1.65, z + 0.35, -1],
    );
    folk.dang('molly', 'molly-nau');
    g.quay(x + 0.05, 1.85, z - 0.3, 20, { x: x + 0.05, y: 1.9, z: z - 0.5, d: 21 });
    await g.doi(1.1);
    await g.noi('fleur', 'Súp thì phải nấu thật chậm, bác ạ.');
    await g.noi('molly', 'Nhà mười một miệng ăn, nấu chậm là chúng nó nhai luôn cái muôi.');
    folk.dang('ron', 'ron-an');
    await g.noi('ron', 'Con xin ăn cả hai nồi, cho công bằng.');
    await g.noi('hermione', 'Ron, cậu ăn từ lúc chưa ai mời mà.');
    folk.dang('molly', 'molly-lo');
    await g.noi('molly', 'Được. Vậy thì thi. Cả làng chấm.');
  },
  async cuoi3(g) {
    const { folk } = g,
      x = SPOT.molly.x + 0.5,
      z = SPOT.molly.z + 0.25;
    giau(folk, ['molly', 'fleur', 'hagrid']);
    dat(folk, ['molly', x - 0.45, z, 1], ['fleur', x + 0.7, z + 0.15, 1], ['hagrid', x + 2.45, z + 0.3, -1]);
    folk.dang('molly', null);
    g.quay(x + 1.0, 1.95, z - 0.3, 22, { x: x + 1.05, y: 2.15, z: z - 0.85, d: 22 });
    await g.doi(1.0);
    await g.noi('hagrid', 'Bác chấm xong rồi. Bằng nhau. Bác chấm lại ba lần cho chắc.');
    await g.noi('fleur', 'Vậy ai rửa bát ạ?');
    g.quay(x + 0.15, 1.7, z, 16, { x: x - 0.12, y: 1.75, z: z - 0.2, d: 15.2 });
    await g.doi(0.6);
    folk.dang('molly', 'molly-chao');
    await g.noi('molly', 'Hai bác cháu cùng rửa. Tay cháu tráng bát khéo đấy.');
    await g.noi('fleur', 'Nhà cháu có chín cái chảo, với một bà dì rất khó tính.');
    folk.dang('molly', 'molly-mung');
    g.tim(x + 0.15, 2.6, z + 0.1);
    await g.noi('molly', 'Ôi, nhà nào mà chẳng có một bà dì như thế!');
  },
  async cuoi4(g) {
    const { folk } = g,
      [x, z] = leu();
    giau(folk, ['charlie', 'arthur', 'george', 'fred']);
    g.sanTiec(false);
    dat(
      folk,
      ['charlie', x - 1.85, z + 1.85, 1],
      ['arthur', x - 0.65, z + 1.95, 1],
      ['george', x + 0.75, z + 1.95, -1],
      ['fred', x + 1.85, z + 1.85, -1],
    );
    g.quay(x, 1.9, z + 0.65, 24, { x, y: 1.95, z: z + 0.5, d: 22.5 });
    await g.doi(1.0);
    await g.noi('charlie', 'Buộc mận bay vào bốn góc nhé. Một, hai, ba, thả!');
    g.vat('leucuoi', x, z, true);
    g.snd.phep();
    g.nem('man', x, z + 1.2, 8);
    g.rung(0.4);
    await g.doi(1.1);
    g.snd.big();
    g.no(x, 2.6, z + 0.6, ['#fff3dd', '#eeb3b0', '#f4d796'], 60);
    await g.doi(1.2);
    folk.dang('arthur', 'arthur-mung');
    await g.noi('arthur', 'Lều của người Muggle đấy! Không phép thuật, chỉ có dây với hy vọng.');
    await g.noi('george', 'Với một miếng vá hình con rồng ở đằng sau.');
    await g.noi('charlie', 'Nó hắt hơi thôi mà. Chuyện thường.');
  },
  async cuoi5(g) {
    const { folk } = g,
      [x, z] = g.goc('ruong');
    dat(folk, ['hermione', x - 1.1, z, 1], ['luna', x + 1.2, z + 0.1, -1]);
    g.quay(x, 1.7, z - 0.1, 18, { d: 18.5 });
    await g.doi(1.0);
    await g.noi('hermione', 'Lấy lại được rồi! Con thứ sáu bay qua hàng rào mới chịu nhả gấu váy.');
    await g.noi('luna', 'Chúng nó khóc đấy. Lót ổ bằng lụa ấm lắm.');
    await g.noi('hermione', 'Vậy… tớ để lại cho chúng cái khăn quàng của tớ.');
    g.tim(x, 2.4, z);
    /* tấm ảnh trong ngăn kéo */
    const X = SPOT.molly.x + 0.4,
      Z = SPOT.molly.z + 0.2;
    g.nhac('thuong');
    g.toi(0.72);
    giau(folk, ['arthur', 'ron', 'fleur', 'bill']);
    dat(
      folk,
      ['arthur', X - 0.55, Z + 0.15, 1],
      ['ron', X - 1.65, Z + 0.45, 1],
      ['fleur', X + 0.6, Z + 0.15, 1],
      ['bill', X + 1.65, Z + 0.45, -1],
    );
    g.quay(X, 1.85, Z, 19, { x: X, y: 1.9, z: Z - 0.2, d: 21 });
    await g.doi(1.6);
    await g.noi('arthur', 'Bác tìm thấy cái này trong ngăn kéo. Ảnh cưới của hai bác.');
    await g.noi('ron', 'Sao trong ảnh chỉ có bố mẹ với một ổ bánh mì ạ?');
    await g.noi('arthur', 'Hồi ấy loạn lạc, hai bác cưới vội lắm. Có ổ bánh là sang rồi.');
    await g.noi('fleur', 'Không có điệu nhảy nào ạ?');
    await g.noi('arthur', 'Bác có hứa một điệu. Nợ bác gái tới giờ.');
    folk.nhin('fleur', 1);
    await g.doi(0.6);
    await g.noi('fleur', 'Bill này. Em có ý này hay lắm.');
  },
  async cuoi6(g) {
    const { folk } = g,
      x = SPOT.tiec.x,
      z = SPOT.tiec.z + 1.25;
    giau(folk, ['ginny', 'percy', 'fred', 'george']);
    dat(
      folk,
      ['percy', x - 0.55, z, 1],
      ['fred', x + 0.65, z + 0.05, -1],
      ['george', x + 1.65, z - 0.05, -1],
      ['ginny', x - 1.65, z + 0.1, 1],
    );
    g.quay(x, 1.85, z - 0.4, 20, { x, y: 1.95, z: z - 0.8, d: 21 });
    await g.doi(1.0);
    await g.noi('percy', 'Một trăm lẻ bốn khách. Thiếu ba mươi chiếc ghế, và thừa một điệu nhảy không rõ của ai.');
    await g.noi('ginny', 'Suỵt! Điệu đó bí mật.');
    await g.noi('fred', 'Ai ngồi cạnh dì Muriel thì phát thêm mũ bảo hiểm.');
    await g.noi('percy', 'Tôi ghi rồi. Trang chín.');
  },
  async cuoi7(g) {
    const { folk } = g,
      x = SPOT.tiec.x + 1.8,
      z = SPOT.tiec.z + 0.5;
    g.dem(true);
    g.vat('sannhay', x, z - 0.9, true);
    g.snd.phep();
    giau(folk, ['percy', 'charlie', 'molly', 'fleur']);
    g.sanTiec(false);
    dat(
      folk,
      ['percy', x - 1.55, z - 0.2, 1],
      ['charlie', x + 1.55, z - 0.1, -1],
      ['molly', -30, -30],
      ['fleur', -30, -30],
    );
    g.quay(x, 1.75, z - 0.8, 20, { x, y: 1.85, z: z - 1.05, d: 20.5 });
    await g.doi(1.6);
    await g.noi('charlie', 'Sàn nhảy lát xong rồi. Percy, chú nhảy thử đi.');
    await g.noi('percy', 'Tôi chỉ kiểm tra độ phẳng. Tình cờ là theo nhịp ba.');
    folk.by.percy.wave = 3;
    g.not(x - 1.5, z, 8);
    await g.doi(1.8);
    /* Fleur nhớ nhà, ngồi bên cầu */
    const bx = -0.2,
      bz = streamZ(-0.2) - 1.9;
    g.nhac('thuong');
    dat(folk, ['fleur', bx, bz, 1]);
    folk.by.percy.on = folk.by.charlie.on = false;
    g.quay(bx + 0.55, 1.5, bz + 0.1, 17, { x: bx + 0.62, y: 1.55, z: bz, d: 16.5 });
    await g.doi(2.2);
    await g.noi('fleur', 'Ở nhà em, giờ này mẹ hay chải tóc cho em.');
    dat(folk, ['molly', bx + 4.4, bz + 0.1, -1]);
    await folk.di('molly', bx + 1.25, bz + 0.1, 1.5);
    folk.nhin('molly', -1);
    folk.nhin('fleur', 1);
    folk.dang('molly', 'molly-chao');
    await g.noi('molly', 'Ngồi xuống đây. Bác chải tóc cho bảy đứa rồi, tay bác quen lắm.');
    await g.doi(0.8);
    folk.dang('molly', 'molly-dua');
    await g.noi('molly', 'Cái vương miện này của nhà bác. Bác tính cất đi, vì sợ con chê.');
    await g.doi(0.5);
    await g.noi('fleur', 'Con không chê đâu ạ… mẹ.');
    folk.dang('molly', 'molly-om');
    g.tim(bx + 0.62, 2.6, bz);
    g.sao('fleur');
    await g.doi(2.6);
  },
  async cuoi8(g) {
    const { folk } = g,
      x = SPOT.molly.x + 0.3,
      z = SPOT.molly.z + 0.2;
    g.toi(0.12);
    giau(folk, ['molly', 'bill', 'charlie']);
    dat(folk, ['bill', x + 0.9, z + 0.3, -1], ['charlie', x + 2.0, z + 0.45, -1], ['molly', x - 0.3, z, 1]);
    folk.dang('molly', 'molly-mung');
    g.quay(x + 0.85, 1.8, z, 20, { x: x + 0.85, y: 1.85, z: z - 0.15, d: 19.5 });
    await g.doi(1.2);
    await g.noi('molly', 'Dậy đi cả nhà! Ngày cưới tới rồi!');
    await g.noi('bill', 'Con cài cúc áo ba lần, lần nào cũng thừa một cái.');
    await g.noi('charlie', 'Anh từng đấu với xác ướp cơ mà.');
    await g.noi('bill', 'Xác ướp thì đâu có hỏi anh có yêu nó không.');
  },
  /** Ngày cưới: lễ, điệu nhảy còn nợ, đèn trời. */
  async cuoi9(g) {
    const { folk } = g,
      [x, z] = leu(),
      h = z + 2.0,
      [X, Z] = dich.nha;
    g.sanTiec(false);
    g.toi(0.7);
    g.vat('leucuoi', x, z);
    g.vat('banhcuoi', x + 2.08, h - 0.8);
    g.vat('conghoa', x, h - 0.5);
    const B = [
      ['ginny', x - 3.15, h - 0.65, 1],
      ['hermione', x - 3.85, h - 0.6, 1],
      ['luna', x - 4.55, h - 0.5, 1],
      ['harry', x - 4.15, h + 0.2, 1],
      ['ron', x - 4.95, h + 0.25, 1],
      ['charlie', x + 2.68, h + 0.15, -1],
      ['fred', x + 3.55, h + 0.25, -1],
      ['george', x + 3.65, h - 0.45, -1],
      ['percy', x + 2.95, h - 0.7, -1],
      ['hagrid', x + 3.95, h - 1.15, -1],
    ];
    dat(
      folk,
      ...B,
      ['bill', x - 0.54, h, 1],
      ['molly', x - 2.45, h + 0.05, 1],
      ['arthur', x - 3.45, h + 0.1, 1],
      ['fleur', x + 7.4, h + 0.35, -1],
    );
    folk.dang('bill', 'cuoi-bill');
    folk.dang('fleur', 'cuoi-fleur');
    folk.dang('molly', 'molly-chao');
    g.nhac('thuong');
    g.quay(x + 0.6, 2.1, h - 0.7, 26, { x: x + 1.15, y: 2.15, z: h - 1.15, d: 21.5 });
    await g.doi(1.4);
    await g.noi('charlie', 'Bớt run đi anh. Cô ấy tới rồi kìa.');
    await folk.di('fleur', x + 0.56, h, 1.35);
    folk.nhin('fleur', 1);
    folk.dang('fleur', 'cuoi-fleur');
    folk.dang('bill', 'cuoi-bill');
    g.quay(x + 0.02, 1.65, h - 0.1, 14.5, { x: x + 0.02, y: 1.48, z: h + 0.1, d: 12.0 });
    await g.doi(1.2);
    await g.noi('bill', 'Anh từng mở nhiều hầm mộ. Chưa lần nào tim đập như bây giờ.');
    await g.noi('fleur', 'Em từng ở lâu đài. Chưa nơi nào ấm như ở đây.');
    g.snd.khuc();
    g.tim(x, 2.8, h);
    g.no(x, 2.4, h, ['#fffaf0', '#eeb3b0', '#ffd257', '#fff3dd'], 90);
    for (const [k] of B) folk.by[k].wave = 4;
    await g.doi(2.4);
    /* điệu nhảy còn nợ */
    g.quay(x - 0.95, 1.9, h - 0.3, 20.5, { x: x - 0.95, y: 1.9, z: h - 0.35, d: 20 });
    await g.doi(0.6);
    await g.noi('fleur', 'Khoan đã! Điệu đầu tiên không phải của chúng con.');
    folk.dang('molly', 'molly-lo');
    await g.noi('molly', 'Hả? Của ai cơ?');
    folk.dang('arthur', 'arthur-mung');
    folk.nhin('arthur', 1);
    folk.nhin('molly', -1);
    g.quay(x - 2.85, 1.7, h, 15, { x: x - 2.95, y: 1.7, z: h - 0.1, d: 14.5 });
    await g.doi(0.5);
    await g.noi('arthur', 'Của mình đấy, Molly. Anh nợ em từ cái hôm chỉ có một ổ bánh mì.');
    await g.doi(0.6);
    folk.dang('molly', 'molly-om');
    g.tim(x - 2.95, 2.7, h);
    await g.doi(1.5);
    g.dem(true);
    g.nhac('hoi');
    folk.by.hagrid.on = false;
    for (const t of ['molly', 'arthur', 'bill', 'fleur']) folk.by[t].on = true;
    dat(
      folk,
      ['arthur', x - 0.9, h + 0.35, 1],
      ['molly', x + 0.1, h + 0.35, -1],
      ['bill', x + 1.35, h + 0.4, 1],
      ['fleur', x + 2.25, h + 0.4, 1],
      ['ginny', x - 1.7, h - 0.15, 1],
      ['hermione', x - 3.65, h - 0.65, 1],
      ['harry', x - 4.35, h - 0.2, 1],
      ['ron', x - 2.45, h + 0.15, 1],
      ['luna', x - 5.05, h - 0.45, 1],
      ['charlie', x + 3.55, h - 0.1, -1],
      ['fred', x + 3.15, h - 0.7, -1],
      ['george', x + 3.75, h - 0.75, -1],
      ['percy', x + 3.65, h + 0.6, -1],
    );
    folk.dang('molly', 'molly-mung');
    g.quay(x + 0.7, 1.95, h - 0.2, 19, { x: x + 0.7, y: 2.0, z: h - 0.5, d: 21 });
    await nhay(
      g,
      [
        ['arthur', 'molly'],
        ['bill', 'fleur'],
      ],
      calmNhip(),
    );
    g.quay(x - 0.15, 1.95, h - 0.4, 20, { x: x - 0.05, y: 2.1, z: h - 0.85, d: 24.5 });
    await g.doi(0.6);
    await g.noi('ron', 'Mẹ khóc hay cười thế?');
    await g.noi('ginny', 'Cả hai, đồ ngốc.');
    /* cả nhà xếp hai hàng vòng cung trước sân, nhà ở phía sau lệch sang trái, cùng thả đèn trời từ tay */
    dat(
      folk,
      ['fred', 0.78 + X, -8.25 + Z, 1],
      ['arthur', 1.44 + X, -8.5 + Z, 1],
      ['molly', 2.1 + X, -8.6 + Z, 1],
      ['bill', 2.76 + X, -8.55 + Z, 1],
      ['fleur', 3.42 + X, -8.6 + Z, -1],
      ['charlie', 4.08 + X, -8.65 + Z, -1],
      ['luna', 4.72 + X, -8.65 + Z, -1],
      ['george', 1.11 + X, -7.25 + Z, 1],
      ['ron', 1.77 + X, -7.45 + Z, 1],
      ['ginny', 2.43 + X, -7.55 + Z, 1],
      ['harry', 3.09 + X, -7.55 + Z, -1],
      ['hermione', 3.75 + X, -7.45 + Z, -1],
      ['percy', 4.41 + X, -7.25 + Z, -1],
    );
    folk.dang('molly', 'molly-chao');
    g.quay(SPOT.nha.x + 1.8, 3.1, SPOT.nha.z + 1.6, 30.5, {
      x: SPOT.nha.x + 2.05,
      y: 3.1,
      z: SPOT.nha.z + 1.95,
      d: 23.6,
    });
    g.denTroi.tatCa(44);
    await g.doi(1.2);
    await g.noi('luna', 'Mỗi người thả một ngọn đèn nhé. Hôm nay trời rộng lắm.');
    for (const k of ['bill', 'fleur', 'arthur', 'molly', 'ginny', 'ron', 'harry', 'luna']) {
      g.thaDen(k);
      g.snd.chime(1);
      await g.doi(0.24);
    }
    await g.doi(2.4);
    g.ngua(true);
    await g.doi(1.8);
    for (const [a, b, k] of [
      [-0.4, 0.5, 'cau'],
      [0.35, 0.62, 'lieu'],
      [0, 0.46, 'tim'],
      [-0.3, 0.7, 'vong'],
      [0.4, 0.4, 'cau'],
      [0, 0.55, 'tim'],
    ]) {
      g.phaoTroi(a * (innerHeight > innerWidth ? 0.7 : 1), b, k, 1.1);
      await g.doi(0.9);
    }
    await g.doi(3.2);
    g.ngua(false);
    await g.doi(1.1);
  },
  /** Kim thứ mười. */
  async cuoi10(g) {
    const { folk } = g,
      x = SPOT.molly.x + 0.5,
      z = SPOT.molly.z + 0.25;
    g.toi(0.72);
    g.nhac('thuong');
    giau(folk, ['ginny', 'arthur', 'molly', 'bill', 'fleur']);
    dat(
      folk,
      ['arthur', x - 0.98, z + 0.2, 1],
      ['molly', x, z, -1],
      ['bill', x + 1.02, z + 0.2, -1],
      ['fleur', x + 1.95, z + 0.4, -1],
      ['ginny', x - 1.95, z + 0.45, 1],
    );
    g.quay(x, 1.95, z - 0.15, 22, { x, y: 2.15, z: z - 0.75, d: 23 });
    await g.doi(1.2);
    await g.noi('arthur', 'Bác mở ra rồi. Trong này có sẵn hai cái chốt trống, chờ thêm hai kim.');
    await g.noi('fleur', 'Một cái là… của con ạ?');
    folk.dang('molly', 'molly-chao');
    await g.noi('molly', 'Của con chứ của ai. Con dâu nhà này mà.');
    await g.kim([['fleur', O_NHA]], 'Kim của Fleur', 'Quay một vòng rồi dừng ngay ở Nhà.');
    folk.dang('ginny', null);
    await g.noi('ginny', 'Còn cái kia? Nó vẫn đang rung kìa.');
    g.quay(x, 1.85, z - 0.1, 17.5, { x, y: 2.1, z: z - 0.65, d: 22 });
    folk.nhin('molly', 1);
    folk.dang('molly', 'molly-dua');
    await g.doi(0.5);
    await g.noi('molly', 'Kim này bác làm xong từ bữa cơm đủ chín người. Bác cứ chờ ngày nào cháu rảnh tay.');
    await g.doi(0.5);
    await g.noi('molly', 'Bác nói rồi mà. Cháu là người thứ mười của Hang Sóc.');
    await g.kim(
      [['chau', O_NHA]],
      'Kim thứ mười',
      'Tên cháu khắc ở mặt sau, bằng nét chữ của cả nhà. Nó trỏ Ở nhà, và thôi không rung nữa.',
    );
    folk.dang('molly', 'molly-om');
    g.snd.big();
    g.tim(x, 2.8, z + 0.3);
    g.sao('molly');
    for (const p of folk.all) if (p.on && p.ten !== 'molly') p.wave = 3;
    await g.doi(1.6);
    await g.noi('arthur', 'Mà này, đồng hồ mười một kim thì chạy bằng pin loại nào nhỉ?');
    g.no(x, 2.6, z + 0.3, ['#ffd257', '#eeb3b0', '#fffaf0', '#7fe0d6'], 80);
    await g.doi(1.6);
  },
};
const calmNhip = () => (itDong() ? 4 : 10);
