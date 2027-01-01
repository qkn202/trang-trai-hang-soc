// Hình và cách chơi của hai việc ở khu đất cuối: ụ phù sa bên kia suối (chạm ba lần thì bới xong) và vòng nấm hát ở bìa
// rừng (nghe rồi chạm lại đúng thứ tự).
// Cả hai nằm trên dải bờ suối không xây được, nên không bao giờ vướng đồ của người chơi.
import * as THREE from '../vendor/three.min.js';
import { Kit, mat, clamp } from './kit.js';
import { groundY, streamZ } from './world.js';
import { coKhu } from './rules.js';
import { BAI_NAM, baiHat, boi, conBoi, conHat, daHat, hatXong } from './viecdat.js';

/**
 * Mỗi cây một màu mũ và một nốt, từ thấp lên cao, trầm nằm bên trái. Đứng ngay lối vào bìa rừng, phía tây guồng nước,
 * để guồng không che và khung nhìn dời tới được.
 */
const NAM = [
  ['#c8402e', 392],
  ['#e2902f', 440],
  ['#d9c04a', 523.25],
  ['#4fa58c', 587.33],
  ['#7c6bc4', 698.46],
].map(([mau, f], i) => {
  const x = 5.9 + i * 0.9;
  return { mau, f, x, z: streamZ(x) - 1.12 - Math.sin((i / 4) * Math.PI) * 0.16, s: [1.18, 1.05, 1.22, 0.98, 1.1][i] };
});
export const CHO_NAM = NAM.map(({ x, z }) => [x, z]),
  CHO_BAI = [-12.2, streamZ(-12.2) - 1.24];
export const TOI = 0.45; // trời tối hơn mức này thì nấm thức

export class ViecDat {
  /** g: { scene, bits, snd, S, khach(), toi(x, z, gan), thay(x, z), hint, xongBoi(kq), xongHat(kq), rung() } */
  constructor(g) {
    this.g = g;
    this.lop = 3;
    this.k = null;
    this.t = 0;
    this.i = 0;
    this.day = [];
    this.nay = NAM.map(() => 0);
    this.lac = 0;
    const u = new Kit();
    u.ball(0.46, '#6b4226', { d: 3, sm: true, p: [0, 0.03, 0], s: [1.25, 0.5, 0.85], ao: 0.4 });
    u.ball(0.3, '#80512f', { d: 2, sm: true, p: [0.26, 0.14, 0.06], s: [1, 0.55, 0.9], ao: 0.3 });
    u.ball(0.24, '#573420', { d: 2, sm: true, p: [-0.3, 0.1, 0.1], s: [1.1, 0.5, 0.9], ao: 0.3 });
    for (const [x, y, z, r, c] of [
      [0.42, 0.06, 0.24, 0.07, '#aab4b0'],
      [-0.12, 0.08, 0.34, 0.055, '#c9c2b0'],
      [-0.48, 0.03, 0.2, 0.06, '#93a09c'],
    ])
      u.ball(r, c, { d: 1, p: [x, y, z], s: [1.2, 0.7, 1] });
    this.u = new THREE.Mesh(u.geometry(), mat());
    this.u.castShadow = this.u.receiveShadow = true;
    this.u.position.set(CHO_BAI[0], groundY(...CHO_BAI) + 0.02, CHO_BAI[1]);
    this.u.visible = false;
    const loe = new Kit();
    loe.ball(0.12, '#ffd23c', { d: 1, p: [0, 0, 0], s: [1, 1, 0.4], ao: 0 });
    loe.ball(0.06, '#fff3c0', { d: 1, p: [0.02, 0.03, 0.04], s: [1, 1, 0.5], ao: 0, ink: false });
    this.loe = new THREE.Mesh(loe.geometry(), mat());
    this.loe.position.set(0.16, 0.27, 0.16);
    this.u.add(this.loe);
    g.scene.add(this.u);
    this.nam = NAM.map((n) => {
      const k = new Kit();
      k.cyl(0.075, 0.115, 0.34, 10, '#f3e6cb', { p: [0, 0.17, 0] });
      k.ball(0.25, n.mau, { d: 3, sm: true, p: [0, 0.36, 0], s: [1, 0.66, 1], ao: 0.3 });
      for (let i = 0; i < 7; i++) {
        const a = i * 0.9,
          r = i % 2 ? 0.17 : 0.1;
        k.ball(0.032, '#fff4e0', {
          d: 1,
          p: [Math.cos(a) * r, 0.36 + Math.sqrt(1 - (r / 0.25) ** 2) * 0.165, Math.sin(a) * r],
          s: [1, 0.5, 1],
          ao: 0,
          ink: false,
        });
      }
      const m = new THREE.Mesh(k.geometry(), mat());
      m.castShadow = m.receiveShadow = true;
      m.position.set(n.x, groundY(n.x, n.z), n.z);
      m.scale.setScalar(n.s);
      m.visible = false;
      const q = new THREE.Mesh(
        new THREE.SphereGeometry(0.34, 18, 12),
        new THREE.MeshBasicMaterial({
          color: n.mau,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      q.position.y = 0.38;
      q.scale.y = 0.72;
      m.add(q);
      m.sang = q.material;
      g.scene.add(m);
      return m;
    });
  }
  get dangHat() {
    return this.k !== null;
  }
  /** Các chỗ bấm được, thêm vào danh sách của phần dài hạn: [tên, x, cao, z, bán kính]. */
  cho() {
    const L = [];
    if (this.u.visible) L.push(['trai:phusa', CHO_BAI[0], 0.25, CHO_BAI[1], 52]);
    if (this.nam[0].visible) CHO_NAM.forEach(([x, z], i) => L.push([`trai:nam:${i}`, x, 0.35, z, 34]));
    return L;
  }
  bam(k, i) {
    if (k === 'phusa') this.boi();
    else this.cham(+i);
  }

  boi() {
    const { bits, snd, S } = this.g,
      [x, z] = CHO_BAI;
    if (!conBoi(S())) return;
    if (!this.g.thay(x, z)) this.g.toi(x, z, 1);
    /* đang thấy rõ thì máy quay đứng yên, để ba lần chạm đều trúng */
    this.lop -= 1;
    snd.seed();
    snd.splash();
    this.rungU = 0.4;
    this.g.rung?.(12);
    bits.burst(x, 0.35, z, 20, ['#7a5438', '#a67c55', '#5d4029', '#bfe3ee'], {
      up: 2.6,
      out: 2,
      size: 0.055,
      life: 0.8,
      g: 7,
    });
    if (this.lop > 0) {
      this.g.hint(this.lop === 2 ? 'Có gì đó lấp ló dưới bùn. Bới tiếp nào!' : 'Sắp thấy rồi, một lần nữa thôi.', 2.6);
      return;
    }
    this.lop = 3;
    const kq = boi(S());
    if (!kq) return;
    snd.win();
    bits.burst(x, 0.7, z, 34, ['#ffe27a', '#fff6cf', '#8fd8f0'], { up: 3.6, out: 2.2, size: 0.05, life: 1.3, g: 3 });
    this.g.xongBoi(kq);
  }

  /** Chạm cây nấm thứ i. Chưa hát thì cả vòng hát mẫu; đang tới lượt người chơi thì tính một nốt. */
  cham(i) {
    const s = this.g.S();
    if (this.g.night() < TOI) {
      this.nay[i] = 0.5;
      this.g.snd.pop();
      this.g.hint(
        conHat(s) ? 'Nấm còn ngủ. Trời tối chúng mới hát.' : 'Nấm ngáy khe khẽ, theo đúng nhịp bài hôm qua.',
        3,
      );
      return;
    }
    if (!conHat(s)) {
      this.keu(i);
      return;
    } // hát xong rồi thì cứ chạm chơi cho vui tai
    if (this.k === 'mau') return;
    if (this.k !== 'theo') {
      this.g.toi(NAM[2].x, NAM[2].z, innerWidth > 760 ? 2.3 : 1.7);
      this.day = baiHat(s);
      this.mau();
      return;
    }
    this.keu(i);
    this.lac = 0;
    if (this.day[this.i] !== i) {
      this.g.hint('Nấm khúc khích cười. Nghe lại nhé.', 2.4);
      this.k = 'mau';
      this.t = -1;
      this.i = 0;
      return;
    }
    this.i += 1;
    if (this.i < this.day.length) {
      this.g.hint(`Đúng rồi! ${this.i} trên ${this.day.length} nốt.`, 2.4);
      return;
    }
    this.k = null;
    const kq = hatXong(s);
    if (!kq) return;
    NAM.forEach((n, q) => {
      setTimeout(() => this.keu(q, 1.6), 260 + q * 110);
      this.g.bits.burst(n.x, 0.8, n.z, 12, [n.mau, '#fff6cf', '#ffe27a'], {
        up: 3,
        out: 1.4,
        size: 0.05,
        life: 1.4,
        g: 1.6,
      });
    });
    setTimeout(() => {
      this.g.snd.win();
      this.g.xongHat(kq);
    }, 900);
  }
  mau() {
    this.k = 'mau';
    this.t = -1.7;
    /* chờ máy quay tới nơi rồi mới hát */
    this.i = 0;
    const b = daHat(this.g.S());
    this.g.hint(
      b < BAI_NAM.length
        ? `Bài ${b + 1}, “${BAI_NAM[b]}”. Nghe kỹ rồi chạm lại đúng thứ tự.`
        : 'Nấm hát lại một bài cũ. Nghe kỹ rồi chạm lại đúng thứ tự.',
      4,
    );
  }
  keu(i, dai = 1) {
    this.nay[i] = 1;
    const t = this.g.snd.t;
    this.g.snd.tone(t, NAM[i].f, 0.55 * dai, 0.15, { type: 'sine', wet: 0.8 });
    this.g.snd.tone(t, NAM[i].f * 2, 0.3 * dai, 0.035, { type: 'triangle', wet: 0.6 });
  }
  /** Bỏ dở: đi chỗ khác, mở bảng, trời sáng. */
  thoi() {
    this.k = null;
    this.i = 0;
  }

  update(dt, clock, night) {
    const s = this.g.S(),
      kh = this.g.khach(),
      co = !kh && coKhu(s, 'rung'),
      dem = clamp((night - 0.3) / 0.25);
    this.u.visible = !kh && conBoi(s);
    if (this.u.visible) {
      this.rungU = Math.max(0, (this.rungU ?? 0) - dt);
      const c = 0.9 + this.lop * 0.2,
        r = this.rungU ? Math.sin(clock * 46) * this.rungU * 0.14 : 0;
      this.u.scale.set(c + r, c * (0.8 + this.lop * 0.067) - r, c + r);
      this.loe.rotation.y = clock * 1.8;
      this.loe.scale.setScalar(0.85 + 0.2 * Math.sin(clock * 4) + (3 - this.lop) * 0.4);
      if ((this.loeT = (this.loeT ?? 0) - dt) < 0) {
        this.loeT = 0.55;
        this.g.bits.add(
          CHO_BAI[0] + (Math.random() - 0.5) * 0.9,
          0.45,
          CHO_BAI[1] + 0.2,
          0,
          0.55,
          0,
          0.035,
          0.035,
          0.035,
          '#ffe27a',
          1,
          -0.1,
        );
      }
    } else this.lop = 3;
    for (const m of this.nam) m.visible = co;
    if (!co) {
      this.thoi();
      return;
    }
    if (this.k && night < TOI - 0.05) this.thoi();
    if (this.k === 'mau') {
      this.t += dt;
      const b = Math.floor(this.t / 0.62);
      if (this.t >= 0 && b >= this.i) {
        if (this.i < this.day.length) this.keu(this.day[this.i++]);
        else {
          this.k = 'theo';
          this.i = 0;
          this.lac = 0;
          this.g.hint('Tới lượt cháu. Chạm lại từng cây nấm nhé.', 4);
        }
      }
    } else if (this.k === 'theo' && (this.lac += dt) > 9) {
      this.lac = 0;
      this.k = 'mau';
      this.t = -0.4;
      this.i = 0;
      this.g.hint('Nấm hát lại cho nghe đây.', 2.4);
    }
    const cho = !this.k && conHat(s) ? 0.5 + 0.5 * Math.sin(clock * 2.2) : 0; // còn bài mới thì cả vòng thở sáng, mời gọi
    this.nam.forEach((m, i) => {
      this.nay[i] = Math.max(0, this.nay[i] - dt * 2.1);
      const n = this.nay[i],
        q = NAM[i].s;
      m.scale.set(q * (1 + n * 0.1), q * (1 + Math.sin(n * Math.PI) * 0.2), q * (1 + n * 0.1));
      m.rotation.z = Math.sin(clock * 1.4 + i) * 0.03 * dem;
      m.sang.opacity = dem * (0.1 + cho * 0.22) + n * 0.75;
    });
  }
}
