// Bộ dựng hình: ghép khối cơ bản có tô màu theo đỉnh, cùng một chất liệu cọ vẽ biết đung đưa theo gió, đổi màu theo mùa và phủ tuyết.
import * as THREE from '../vendor/three.min.js';
import { brush } from './brush.js';
import { tamLa } from './lacay.js';
import { hash } from './num.js';
import { DA_SUOI, LA_SUNG } from './dat.js';
export { hash, rng, lerp, clamp, smooth } from './num.js';

/** Loại bề mặt. LEAF, GRASS, PINE, BLOOM lưu độ sáng, màu thật lấy theo mùa. GLOW sáng lên khi trời tối. */
export const K = { NONE: 0, LEAF: 1, GRASS: 2, PINE: 3, BLOOM: 4, GLOW: 5 };

export const U = {
  uTime: { value: 0 },
  uWind: { value: 1 },
  uSnow: { value: 0 },
  uNight: { value: 0 },
  uTint: { value: Array.from({ length: 6 }, () => new THREE.Color(1, 1, 1)) },
  uPush: { value: new THREE.Vector3(0, 0, 0) }, // xz: chỗ ngón tay, y: lực đè
  uBrush: {
    get value() {
      return brush();
    },
  }, // vết cọ
  uLa: {
    get value() {
      return tamLa();
    },
  }, // chùm lá, hoa, cành thông (lacay.js)
  uInk: { value: 0.0105 }, // độ dày viền nâu mảnh kiểu Style A, tính theo điểm ảnh
  uSite: { value: null }, // bản đồ quanh trại: R gần đường mòn, G bóng dưới chân, B có đồ đè lên cỏ, A cấm dựng
  uBongXa: { value: null }, // bóng rừng thông ngoài tầm bóng đổ: khung x -42..42, z -40..24 (world.js bongThong)
  uBongDam: { value: 0.4 },
  uDat: { value: null }, // bốn lớp mặt đất dựng bằng Blender (matdat.js)
  uDatK: { value: 0 }, // lớp chi tiết đã hiện tới đâu
  uThu: { value: 0 }, // mùa thu: hoa dại đổi thành lá rụng
  uChieu: { value: 0 }, // chiều tà: mặt nước ngả hồng cam theo trời
  uMua: { value: 0 }, // đang mưa: đường và đất sẫm ướt, mặt nước nổi vòng gợn
  uLuoi: { value: 0 }, // hiện lưới ô lúc xây
  uO: { value: new THREE.Vector4(0, 0, 0, 0) }, // ô đang ngắm: x0, z0, x1, z1
  uVong: { value: new THREE.Vector4(0, 0, 0, 0) }, // vòng giúp đỡ: x, z, bán kính
  uOk: { value: 1 },
  uAm: { value: new THREE.Vector4(0, 0, 0, 0) }, // đèn sân tiệc: x, z, -, độ mạnh; cỏ quanh đó ngả màu mật ong
  uDen: { value: Array.from({ length: 8 }, () => new THREE.Vector3(0, 0, 0)) }, // đèn bão hắt xuống đất: x, z, độ sáng
};

/**
 * Chất liệu cọ vẽ. aKind: phần nguyên là loại bề mặt, phần lẻ là hạt giống riêng của từng khối.
 * aT: khoảng cách tới bốn cạnh của mặt (dọc thớ trước), 9 nghĩa là mặt cong không có cạnh.
 * ground: mặt đất, dùng tấm uSite (R: gần đường mòn, G: bóng dưới chân vật). ink: lớp viền nâu.
 * la: khối có chùm lá (hàm the trong foliage.js): aT.w từ 10 tới 13 là số ô trong tấm uLa, aT.xz là chỗ trên ô đó.
 * soil: ô đất trồng, tuyết chỉ bám đỉnh luống để vẫn thấy chỗ gieo.
 */
const bang3 = (ten, L) =>
  `const vec3 ${ten}[${L.length}] = vec3[${L.length}](${L.map(
    (q) =>
      `vec3(${q
        .slice(0, 3)
        .map((v) => v.toFixed(3))
        .join(',')})`,
  ).join(', ')});`;
export function mat({
  crop = false,
  double = false,
  water = false,
  ground = false,
  ink = false,
  soil = false,
  che = false,
  la = false,
  metal = false,
} = {}) {
  const stdOpts = {
    vertexColors: true,
    side: ink ? THREE.BackSide : double ? THREE.DoubleSide : THREE.FrontSide,
    transparent: water,
    opacity: water ? 0.9 : 1,
  };
  const isMatte = ink || ground || soil || la;
  const m = isMatte
    ? new THREE.MeshLambertMaterial(stdOpts)
    : new THREE.MeshStandardMaterial({
        ...stdOpts,
        roughness: 1.0,
        metalness: 1.0,
        envMapIntensity: water ? 1.5 : metal ? 1.45 : crop ? 0.65 : 0.55,
      });
  /* mép lá chỉ dùng độ đục để chọn mẫu; khung hình phải giữ độ đục 1, không thì Safari ghép với nền trang ra chấm đen */
  if (la)
    Object.assign(m, {
      alphaToCoverage: true,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.ZeroFactor,
      blendSrcAlpha: THREE.ZeroFactor,
      blendDstAlpha: THREE.OneFactor,
    });
  m.la = la;
  m.u = { ...U, uMul: { value: new THREE.Color(1, 1, 1) }, uGray: { value: 0 }, uGlow: { value: 1 } };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, m.u);
    s.vertexShader = s.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        ${
          ground || water
            ? '#define aSway 0.'
            : `attribute vec4 aMau, aT, aO;
        #define aSway (aMau.w*4.)`
        }
        ${che ? 'uniform sampler2D uSite; attribute vec3 aTam;' : ''}
        ${ink ? 'uniform float uInk, uSnow;' : ''}
        ${crop ? 'attribute vec3 aRipe; attribute vec4 aFruit, aTint; attribute vec2 aGrow;' : ''}
        uniform float uTime, uWind; uniform vec3 uPush;
        varying float vKind; varying vec3 vW; varying float vGust; varying vec4 vT; ${crop ? 'varying float vChin;' : ''}`,
      )
      .replace(
        '#include <color_vertex>',
        `${
          water
            ? '#include <color_vertex>'
            : `vColor = vec4(1.);
        #ifdef USE_INSTANCING_COLOR
        vColor.rgb *= instanceColor.rgb;
        #endif`
        }
        ${ground || water ? 'vKind = 0.; vT = vec4(0.);' : 'vec3 mauGoc = aMau.rgb*2.; vColor.rgb *= mauGoc; vKind = aO.w*8.; vT = aT*16.;'}
        ${crop ? '/* giống lạ: chỉ phần quả đổi màu; w là phần giữ lại màu gốc, nên khối không có ô này thì không đổi */ float tn = (1. - aTint.w) * aFruit.w; vColor.rgb = mix(mix(mauGoc, aTint.rgb * (.35 + dot(mauGoc, vec3(.3,.5,.2))), tn * .4), mix(aRipe, aTint.rgb * (.62 + .75 * dot(aRipe, vec3(.3,.5,.2))), tn), smoothstep(.62, 1., aGrow.x + aGrow.y)); vChin = smoothstep(.96, 1., aGrow.x);' : ''}`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        ${ink ? 'transformed += aO.xyz * 2. * uInk * (1. - uSnow*.3);' : ''}
        ${crop ? 'transformed = mix(transformed, mix(aFruit.xyz, transformed, smoothstep(.45,.95,aGrow.x)), aFruit.w);' : ''}`,
      )
      .replace(
        '#include <project_vertex>',
        `
        vec4 wp = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        wp = modelMatrix * wp;
        ${che ? '/* có đồ đè lên thì cả viên đá, cả khóm cỏ ẩn cùng lúc: hỏi ở tâm và bốn phía của nó chứ không hỏi từng đỉnh, không thì còn trơ một mảnh vỡ */ if (max(abs(aTam.x), abs(aTam.y)) < 15.6) { vec2 tq = aTam.xy/32. + .5; float tr = aTam.z/32.; float dl0 = max(texture2D(uSite, tq).b, max(max(texture2D(uSite, tq + vec2(tr, 0.)).b, texture2D(uSite, tq - vec2(tr, 0.)).b), max(texture2D(uSite, tq + vec2(0., tr)).b, texture2D(uSite, tq - vec2(0., tr)).b))); wp.y -= 2.5*step(.5, dl0); }' : ''}
        float gust = sin(dot(wp.xz, vec2(.55,.32)) - uTime*1.7)*.5+.5;
        gust = gust*gust*uWind;
        vGust = gust*aSway;
        float jig = sin(uTime*3.3 + wp.x*2.1 + wp.z*1.7)*.035;
        wp.xz += aSway*(vec2(.95,.35)*(.05+gust*.2) + jig*uWind);
        vec2 dp = wp.xz - uPush.xz; float dl = dot(dp,dp);
        float ps = exp(-dl*1.5)*uPush.y*aSway;
        wp.xz += normalize(dp+vec2(1e-3))*ps*.45; wp.y -= ps*.22;
        vW = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;`,
      );
    const paint = ink
      ? `
        diffuseColor.rgb = mix(mix(base*.34, vec3(.2,.092,.042), .66), vec3(.3,.31,.4), uSnow*.55);`
      : ground
        ? `
        vec2 q = vW.xz;
        vec4 site = texture2D(uSite, q/32. + .5); float inside = step(max(abs(q.x), abs(q.y)), 15.8); site.rg *= inside;
        float big = texture2D(uBrush, q*.045).g, wash = texture2D(uBrush, q*.13 + .37).g, dab = texture2D(uBrush, q*vec2(.34,.27)).b, ba = texture2D(uBrush, q*.071 + .53).g;
        /* lớp chi tiết: tấm bốn mét xoay cho ngọn cỏ hướng lên theo máy quay, trộn hai bản lệch nhau để mắt không thấy chỗ lặp */
        vec2 r = vec2(q.x*.9737 - q.y*.2280, -q.x*.2280 - q.y*.9737)*.25; vec4 D1 = texture2D(uDat, r), D2 = texture2D(uDat, vec2(.37 - r.x*.87, r.y*.87 + .61));
        vec4 D = mix(vec4(.5), mix(D1, D2, smoothstep(.40,.60, big + (D2.r-D1.r)*.3)), uDatK);
        float v = .92 + (big-.5)*.25 + (wash-.5)*.18 + (dab-.5)*mix(.42,.12,uDatK);
        vec3 grass = uTint[2]*v*mix(vec3(.90,.986,1.02), vec3(1.035,1.007,.895), smoothstep(.06,.94, big*.6 + dab*.4));
        /* cỏ cao mọc thành đám, tránh lối đi và chân nhà; ngoài bìa rừng thì rậm hơn. Mép đám cỏ hoà rộng, vẫn giữ hướng cọ và chi tiết ngọn cỏ */
        float bia = smoothstep(12.5,17., max(abs(q.x), -q.y)), cao = smoothstep(-.31,.31, (ba-.53 + bia*.10)*1.7 - site.g*.5 - site.r*.55 + (D.g-.5)*.34 + (dab-.5)*.14);
        float L = mix(D.r, D.g, cao); float kho = smoothstep(.26,.96, texture2D(uBrush, q*.031 + .19).g + (wash-.5)*.25)*(1. - cao); /* vạt cỏ nắng cháy ngả vàng, vạt cỏ cao xanh sẫm: nhìn từ xa mặt đất có mảng lớn mảng nhỏ */ grass *= mix(vec3(1.014,1.014,.944), vec3(.70,.90,.62), cao)*mix(vec3(1.), vec3(1.15,1.02,.68), kho*.56);
        grass *= mix(vec3(.55,.70,.68), vec3(1.), smoothstep(.10,.50, L))*mix(vec3(1.), vec3(1.30,1.22,.98), smoothstep(.50,.92, L));
        /* cỏ bị giẫm: thấp và ngả vàng sát lối đi */
        grass = mix(grass, grass*vec3(1.13,1.03,.74), smoothstep(.10,.44, site.r)*.7);
        { vec2 hq = q*2.3, hi = floor(hq), hf = fract(hq) - .5; float h1 = fract(sin(dot(hi, vec2(127.1,311.7)))*43758.55), h2 = fract(h1*91.7), h3 = fract(h1*37.3); vec2 ho = hf - (vec2(h2, h3) - .5)*.55; float mo = smoothstep(.56,.68, texture2D(uBrush, q*.093 + .21).g)*step(.36, h1), hg = atan(ho.y, ho.x), hr = length(ho*vec2(1.,1.12)), hR = (.105 + h2*.05)*(.78 + .22*cos(hg*5. + h3*6.)), aa = max(fwidth(hr), .012);
          vec3 hm = h3 < .45 ? vec3(.93,.92,.84) : h3 < .72 ? vec3(.95,.74,.22) : mix(vec3(.80,.62,.90), uTint[4], .35); hm = mix(hm, vec3(.93,.62,.14), 1. - smoothstep(.03,.03 + aa, hr));
          /* mùa thu hoa dại tàn, thay bằng lá rụng: phiến nhọn hai đầu có gân, dày hơn quanh gốc cây */
          if (uThu > .01) { float g2 = h2*6.283; vec2 lo = mat2(cos(g2), sin(g2), -sin(g2), cos(g2))*ho; float la = abs(lo.y) - .075*(1. - lo.x*lo.x/.0289); vec3 lm = mix(vec3(.80,.30,.07), vec3(.93,.60,.12), h3)*(lo.y > 0. ? 1.08 : .86); float cr = step(.30, h1)*step(abs(lo.x), .17); hm = mix(hm, lm, uThu); hr = mix(hr, la, uThu); hR = mix(hR, 0., uThu); mo = mix(mo, max(cr*smoothstep(.40,.56, ba), cr*smoothstep(.10,.4, site.g)), uThu); aa = max(fwidth(hr), .012); }
          float hd = (1. - smoothstep(hR - aa, hR + aa, hr))*mo*smoothstep(.16,.05, aa)*(1. - uSnow)*step(site.r, .3); grass = mix(grass, hm*(.86 + wash*.3), hd*.92); }
        /* đất nện: mảng loang, sỏi nổi có sáng tối */
        vec3 dirt = mix(vec3(.34,.185,.075), vec3(.64,.385,.165), smoothstep(.10,.58, D.b)); dirt = mix(dirt, vec3(.80,.65,.45), smoothstep(.62,.88, D.b)); dirt *= .95 + (wash-.5)*.36 + (big-.5)*.2 + (dab-.5)*mix(.3,.1,uDatK);
        /* chân nhà, chân rào, gốc cây: cỏ thưa dần lộ đất, rồi tới vệt tối sát chân */
        float mon = smoothstep(.40,.86, site.g + (.5-D.r)*.7 + (dab-.5)*.3); grass = mix(grass, dirt*vec3(.80,.78,.74), mon*.62*(1. - uSnow));
        float xuanHa = (1. - uThu)*(1. - uSnow)*(1. - smoothstep(.05,.28,uNight))*(1. - clamp(uChieu*2.2, 0., 1.));
        grass = mix(vec3(dot(grass, vec3(.32,.56,.12))), grass, mix(.90, .80, xuanHa))*mix(vec3(.95,.965,.99), vec3(1.035,.995,1.045), xuanHa)*(1. - site.g*.40); /* dịu bớt xanh gắt */
        /* lối đi thấp hơn cỏ một chút: mép cỏ rủ xuống, bên phía nắng có vệt bóng của mép cỏ */
        float rag = (.5-D.r)*.52 + (wash-.5)*.2, path = smoothstep(.49,.57, site.r + rag*.42 + (dab-.5)*mix(.24,.06,uDatK));
        float bo = texture2D(uSite, (q + vec2(-.150,.070))/32. + .5).r*inside; dirt *= 1. - .50*smoothstep(.60,.44, bo + rag*.42)*uDatK;
        float alongG = q.y - (-6.5 + sin(q.x*.32)*.75 + q.x*.1), zpG = cos(q.x*.32)*.24 + .1;
        vec2 oAoG = (q - vec2(8.1,-.9))*vec2(1.,1.3), gAoG = oAoG*vec2(1.,1.3); float lAoG = length(oAoG), dDat = min((abs(alongG) - 1.004)*inversesqrt(1. + zpG*zpG), (lAoG - 1.704)*lAoG*inversesqrt(dot(gAoG, gAoG) + 1e-6));
        /* bờ nước: mép cỏ rủ đổ bóng xuống dải đất ẩm sậm rộng 0,10..0,18 đơn vị (cả suối lẫn ao) */
        float wDat = .14 + (wash - .5)*.08, mepCo = dDat - wDat + (.5 - D.r)*.058*uDatK + (dab - .5)*.018, bank = 1. - smoothstep(-.022,.022, mepCo);
        vec3 mud = mix(vec3(.135,.082,.040), vec3(.285,.190,.102), smoothstep(.15,.78, D.b + (wash-.5)*.36)); mud *= (.78 + .22*smoothstep(.0,.09, max(dDat, 0.)))*(1. - .38*smoothstep(-.065,-.004, mepCo)*uDatK);
        dirt *= mix(vec3(1.), vec3(.60,.58,.62), uMua); grass *= mix(vec3(1.), vec3(.86,.93,.94), uMua); { float vung = smoothstep(.56,.62, wash*.7 + big*.3 - (D.b-.5)*.12)*path*uMua; dirt = mix(dirt, vec3(.30,.40,.47), vung*.75); }
        base = mix(grass, dirt, path); base *= 1. - .22*path*(1.-path)*4.*(1.-bank);
        base = mix(base, mud, bank);
        /* tuyết: phủ dày, chỗ cỏ cao còn nhú vài ngọn */
        float cover = smoothstep(sn*.55, sn*.55+.4, uSnow) * (1. - bank*.6) * (1. - cao*smoothstep(.62,.9, D.g)*.55*uDatK);
        vec3 snowc = mix(vec3(.66,.75,.93), vec3(.9,.93,.98), smoothstep(.3,.66, wash*.55+big*.3+dab*.15 + (D.b-.5)*.10)) * (1. - site.g*.22);
        base = mix(base, snowc, cover);
        base *= mix(vec3(1.), mix(vec3(.56,.62,.72), vec3(.6,.68,.86), uSnow), texture2D(uBongXa, (q + vec2(42.,40.))/vec2(84.,64.)).r*uBongDam);
        if (uLuoi > 0.) { /* lưới ô lúc xây: kẻ mảnh, ô cấm sẫm đi, ô đang ngắm xanh hoặc đỏ */
          vec2 c = (q - vec2(0., .29))/.73, f = abs(fract(c) - .5), fw = fwidth(c); float ke = max(smoothstep(.5 - .02 - fw.x, .5 - .01, f.x), smoothstep(.5 - .02 - fw.y, .5 - .01, f.y));
          float cam = step(.5, texture2D(uSite, ((floor(c) + .5)*.73 + vec2(0., .29))/32. + .5).a), trong = step(abs(q.x), 15.33)*step(abs(q.y + 2.), 12.52);
          vec3 v2 = mix(base, base*vec3(.62,.6,.66), cam*.75); v2 = mix(v2, vec3(1.,.98,.86), ke*(.34 - cam*.2)); base = mix(base, v2, uLuoi*trong);
          vec2 lo = step(uO.xy, q), hi = step(q, uO.zw); float o = lo.x*lo.y*hi.x*hi.y; base = mix(base, mix(vec3(.85,.12,.05), vec3(.25,.75,.18), uOk), o*.62*uLuoi);
          float dv = length(q - uVong.xy) - uVong.z; if (uVong.z > 0.) base = mix(base, vec3(1.,.86,.35), uLuoi*((1. - smoothstep(.0,.09, abs(dv)))*.8 + step(dv, 0.)*.1));
        }
        { vec2 dh = q - uAm.xy; float am = clamp(uAm.w, 0., 1.)*exp(-dot(dh,dh)*.045); base = mix(base, vec3(dot(base, vec3(.3,.5,.2)))*vec3(1.42,.92,.5), am*.8); }
        diffuseColor.rgb = base;`
        : water
          ? `
        float edge = abs(vColor.r), sl = uTime*.045;
        float along = vW.z - (-6.5 + sin(vW.x*.32)*.75 + vW.x*.1), zp = cos(vW.x*.32)*.24 + .1; // uốn theo dòng suối
        vec2 oAo = (vW.xz - vec2(8.1,-.9))*vec2(1.,1.3); float lAo = length(oAo), ao = step(lAo, 2.6); vec2 u = mix(vec2(vW.x, along), oAo*vec2(.8,.85), ao); sl *= 1. - ao*.8;
        float mep = mix(abs(along)/1.004, lAo/1.704, ao); // 0 giữa lòng nước, 1 đúng chỗ nước chạm bờ
        float dBo = mix((1.004 - abs(along))*inversesqrt(1. + zp*zp), (1.704 - lAo)*lAo*inversesqrt(dot(oAo*vec2(1.,1.3), oAo*vec2(1.,1.3)) + 1e-6), ao);
        float aaBo = max(fwidth(dBo), .007), wA = smoothstep(-aaBo, aaBo*1.5, dBo);
        /* nước có đáy: tia nhìn khúc xạ xuống lòng sỏi, càng sâu màu ấm càng mất, chỉ còn xanh thẳm. Nước nông thì thấy rõ sỏi và vân nắng */
        vec3 vd = normalize((vec4(vViewPosition, 0.)*viewMatrix).xyz);
        float w1 = texture2D(uBrush, vec2(u.x*.075 - sl*1.2, u.y*.19)).g, w2 = texture2D(uBrush, vec2(u.x*.13 - sl*2.1, u.y*.33 + .37)).g, w3 = texture2D(uBrush, vec2(u.x*.05 - sl*.6, u.y*.11 + .7)).g, lang = texture2D(uBrush, vW.xz*.052 + .31).g;
        float sau = .035 + .60*(1. - smoothstep(.22, 1.03, mep + (lang-.5)*.55)); vec2 lay = (vec2(w1, w2) - .5)*(.10 + sau*.16);
        vec2 day = vW.xz - vd.xz/max(vd.y, .35)*sau*.66 + lay, rd = vec2(day.x*.9737 - day.y*.2280, -day.x*.2280 - day.y*.9737)*.25;
        float da = mix(.5, texture2D(uDat, rd).a, uDatK), reu = smoothstep(.48,.66, texture2D(uBrush, day*.11 + .6).g);
        vec3 longS = mix(vec3(.080,.066,.045), vec3(.60,.48,.30), smoothstep(.14,.90, da)); longS = mix(longS, longS*vec3(.55,.86,.40), reu*.75);
        if (ao > .5) { /* bóng lá súng nằm dưới đáy ao, lệch theo nắng */ vec2 pd = day - vec2(8.1,-.9) - vec2(.17,-.05); float bl = 0.; for (int i = 0; i < 6; i++) bl = max(bl, 1. - smoothstep(LA_SUNG[i].z*.80, LA_SUNG[i].z*1.16, length(pd - LA_SUNG[i].xy))); longS *= 1. - bl*.62*(1. - uNight*.5); }
        if (uNight < .95 && uMua < .95) { /* vân nắng đan lưới, chỉ sáng ở chỗ nông */ vec2 cp = mod(day*2.6, 6.2832) - 25.1327, ci = cp; float cc = 1.; for (int n = 0; n < 3; n++) { float ct = uTime*.42*(1. - 3.5/float(n + 1)); ci = cp + vec2(cos(ct - ci.x) + sin(ct + ci.y), sin(ct - ci.y) + cos(ct + ci.x)); cc += 1./length(vec2(cp.x/(sin(ci.x + ct)/.05), cp.y/(cos(ci.y + ct)/.05))); } cc = pow(abs(1.17 - pow(cc/3., 1.4)), 8.); longS += longS*vec3(1.5,1.45,1.0)*min(cc, 1.2)*exp(-sau*2.6)*(1. - uNight)*(1. - uMua)*uDatK; }
        vec3 qua = exp(-sau*vec3(5.4,1.75,1.45)); base = longS*qua*1.12 + mix(vec3(.050,.40,.43), vec3(.010,.185,.315), smoothstep(.05,.60, sau))*(1. - exp(-sau*5.));
        { /* cá: ao có mấy con vàng lượn vòng, suối có cá sẫm bơi ngược dòng đứng một chỗ */ vec2 cq = day - vW.xz; cq = vW.xz + cq*.55; float ca = 0.; vec3 cm = vec3(0.); int N = ao > .5 ? 4 : 1;
          for (int i = 0; i < N; i++) { float fi = float(i), ct, dai = 1.; vec2 c, h; if (ao > .5) { ct = uTime*(.15 + fi*.028) + fi*1.83; float ch = i == 1 || i == 3 ? -1. : 1.; vec2 e = vec2(.72 + fi*.13, .46 + fi*.085); c = vec2(8.1,-.86) + vec2(cos(ct)*ch, sin(ct))*e; h = normalize(vec2(-sin(ct)*ch, cos(ct))*e); dai = .86 + fi*.1; }
            else { float o = floor(vW.x/3.9), hs = fract(sin(o*12.9898)*43758.55); c.x = o*3.9 + 1.0 + hs*1.9 + sin(uTime*.23 + o)*.22; c.y = -6.5 + sin(c.x*.32)*.75 + c.x*.1 + (fract(hs*17.3) - .5)*.75 + sin(uTime*.31 + o*2.)*.10; h = normalize(vec2(-1., -(cos(c.x*.32)*.24 + .1))); dai = .95 + hs*.45; }
            vec2 q = cq - c; q = vec2(dot(q, h), dot(q, vec2(-h.y, h.x)))/dai; q.y += sin(q.x*15. + uTime*6.5 + fi)*.020*smoothstep(.09,-.18, q.x); float d = min(length(vec2((q.x - .01)/.135, q.y/.044)) - 1., max(max(-.235 - q.x, q.x + .10)*14., abs(q.y)*14. - (-.10 - q.x)*7.5 - .12)), k = 1. - smoothstep(-.10,.22, d);
            if (k > ca) { ca = k; float van = smoothstep(.46,.56, texture2D(uBrush, vec2(q.x*1.3 + fi*.3, q.y*1.7 + .2)).g); cm = ao > .5 ? mix(i == 2 ? vec3(.95,.86,.66) : vec3(.98,.42,.06), i == 1 ? vec3(.98,.90,.80) : vec3(.86,.22,.04), van) : mix(vec3(.10,.13,.10), vec3(.30,.32,.20), smoothstep(.02,-.03, abs(q.y) - .012)); } }
          base = mix(base, cm*mix(vec3(1.), qua, .45) + vec3(.0,.04,.05), ca*(ao > .5 ? .88 : .62)*(1. - uNight*.55)*(1. - uSnow)*step(mep, .97)); }
        /* mặt nước soi bờ phía xa: dải đất sẫm rồi tới cỏ, xa nữa là bóng cây; mảng trời sáng trôi chậm */
        float xaB = mix(-along, -oAo.y/1.704, ao) + (w1-.5)*.30 + sin(u.y*34. + u.x*3. + uTime*1.1)*.016, soiB = smoothstep(.55,.74, xaB);
        base = mix(base, mix(vec3(.075,.135,.040), vec3(.080,.052,.030), smoothstep(.76,.90, xaB))*mix(vec3(1.), vec3(.7,.75,1.), uNight), soiB*.66);
        base = mix(base, base*vec3(.55,.74,.66), smoothstep(-.35,.55, xaB)*smoothstep(.44,.62, lang)*.55);
        base = mix(base, mix(vec3(.40,.70,.86), vec3(.10,.16,.32), uNight), smoothstep(.53,.70, w3)*(1. - soiB)*.26);
        float nong = smoothstep(.15,.95, mep + (w1-.5)*.5);
        /* gợn mềm uốn theo dòng: từng quãng ngắn đậm rồi nhạt, không kẻ kín mặt nước như kính rạn */
        float pha = u.y*8.5 + sin(u.x*.85 - uTime*.32)*.9 + sin(u.x*1.9 + u.y*2.3 + uTime*.21)*.5 + (w3-.5)*3.2, song = sin(pha), quang = smoothstep(.12,.75, sin(u.x*1.25 - uTime*.5 + floor(pha/6.2832 + .25)*2.4)*.5 + .5);
        float ro = clamp(1.4 - fwidth(pha)*.9, 0., 1.), net = smoothstep(.86,.99, song)*quang*ro*(1. - ao*.55);
        base = mix(base, vec3(.52,.83,.88), net*.42*(1. - nong*.45)); base *= 1. - smoothstep(-.35,-.95, song)*.10*ro;
        float wFres = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 3.2);
        base = mix(base, mix(vec3(.36,.68,.92), vec3(.10,.16,.32), uNight), wFres * .42);
        float glint = smoothstep(.93, .985, sin(vW.x*5.3 - uTime*2.1 + w1*9.0)*sin(along*11. + uTime*1.6 + w3*9.0));
        base += vec3(1.0, .96, .82) * glint * (1. - uNight*.72) * .30 * (1. - uMua);
        /* viền bọt mềm rất mảnh sát bờ (0,03..0,05), lúc rộng lúc hẹp theo dòng chảy, cả suối lẫn ao; quanh đá giữa dòng thì có vòng bọt và vệt nước rẽ đôi */
        float phaBo = ao > .5 ? oAo.x*3.4 + oAo.y*2.9 : u.x*3.3;
        float cum = smoothstep(.28,.74, texture2D(uBrush, vW.xz*.22 - vec2(sl*3.2, sl*.7)).g), ren = texture2D(uBrush, vW.xz*.64 - vec2(sl*5.5, sl*1.3)).g;
        float rBot = mix(.030, .050, cum), dBot = max(0., dBo + sin(phaBo + uTime*.65)*.003 + (ren - .5)*.006);
        float bot = min(.55, smoothstep(-.004, .008, dBo)*(1. - smoothstep(rBot*.34, rBot, dBot))*(.18 + .37*cum)*(.86 + .14*ren)), botDa = 0.;
        if (ao < .5) for (int i = 0; i < 6; i++) { vec2 q = vW.xz - DA_SUOI[i].xy; float R = DA_SUOI[i].z; if (abs(q.x - .6) > 1.6) continue; q = vec2(q.x + q.y*.12, q.y - q.x*.12); float d = length(q*vec2(.92,1.08)) + (ren-.5)*.09, v = abs(q.y) - R*.78 - q.x*.17; botDa += smoothstep(R*.80, R*1.0, d)*(1. - smoothstep(R*1.10, R*1.32, d))*.85 + step(0., q.x)*exp(-q.x*1.25)*smoothstep(.095,.01, abs(v + (ren-.5)*.10))*.75 + step(0., q.x)*exp(-q.x*2.1)*smoothstep(.02,-.10, v)*smoothstep(.46,.60, ren)*.7; }
        base = mix(base, vec3(.86,.95,.96), min(bot + botDa, 1.)*(1. - uNight*.3));
        if (uMua > .01) { /* giọt mưa rơi: vòng gợn nở ra rồi tan */ float vg = 0.; for (int i = 0; i < 2; i++) { vec2 rq = vW.xz*(1.7 + float(i)*.6) + float(i)*7.3, ri = floor(rq), rf = fract(rq) - .5; float rh = fract(sin(dot(ri, vec2(12.99,78.23)))*43758.55), rt = fract(uTime*(.8 + rh*.5) + rh*9.), rd2 = length(rf - (vec2(rh, fract(rh*17.3)) - .5)*.4); vg += (1. - smoothstep(.02,.06, abs(rd2 - rt*.3)))*(1. - rt); } base = mix(base*mix(vec3(1.), vec3(.80,.88,.90), uMua), vec3(.80,.93,.97), min(vg, 1.)*.62*uMua); }
        base = mix(base, base*vec3(1.1,.92,.95) + vec3(.40,.17,.13)*(.22 + net*.8 + smoothstep(.45,.7, w3)*.75)*(1. - soiB*.6), uChieu);
        if (uSnow > .01) { /* băng: mảng trong mảng đục, vết nứt mảnh, tuyết dồn vào sát bờ */ float b1 = texture2D(uBrush, vW.xz*.085 + .2).g, b2 = texture2D(uBrush, vW.xz*vec2(.24,.31)).g; vec2 vg = vW.xz*.85 + (vec2(b1, b2) - .5)*.9, vo = floor(vg), vf = fract(vg); float f1 = 9., f2 = 9.; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 o = vec2(i, j), h = fract(sin(vec2(dot(vo + o, vec2(127.1,311.7)), dot(vo + o, vec2(269.5,183.3))))*43758.55); float d = length(o + h - vf); if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) f2 = d; }
          float nut = 1. - smoothstep(.012,.012 + max(fwidth(f2 - f1), .022), f2 - f1); vec3 bang = mix(vec3(.36,.57,.72), vec3(.70,.84,.93), smoothstep(.34,.64, b1*.7 + b2*.3)); bang = mix(bang, vec3(.90,.96,.99), nut*.6*smoothstep(.40,.60, b2 + .06)); bang = mix(bang, vec3(.88,.92,.98), smoothstep(.66,.94, mep + (b2-.5)*.7 + (b1-.5)*.5)); base = mix(base, bang, uSnow*.94); }
        diffuseColor.rgb = base; diffuseColor.a *= wA;`
          : `
        float curved = step(8., vT.y);
        vec2 g = vec2(vT.x, vT.z) + seed*vec2(41.3, 17.9);
        float st = texture2D(uBrush, g*vec2(.24,.62)).r, wash = texture2D(uBrush, vW.xz*.16 + vec2(vW.y*.13, vW.y*.21) + seed).g;
        ${crop ? 'st = .5 + (st-.5)*.6;' : ''}
        bool leafy = kd > 0 && kd < 5;
        base *= 1. + (st-.5)*(leafy ? .2 : .42) + (wash-.5)*.3;
        base *= mix(vec3(.93,.98,1.07), vec3(1.05,1.01,.91), smoothstep(.34,.66, wash));
        /* nét viền mảnh dọc mép ván, mép ngói; bên trong có vệt sáng */
        float e = min(min(vT.x, vT.y), min(vT.z, vT.w)) + (st-.5)*.012, px = fwidth(e);
        float line = (1. - smoothstep(.002, .004 + max(px*1.5, .012), e)) * (1. - smoothstep(.02,.06,px)) * (1.-curved);
        base *= 1. + .16*(1.-curved)*smoothstep(.012,.03,e)*(1.-smoothstep(.03,.085,e));
        base = mix(base, base*vec3(.5,.38,.33), line*.75);
        /* mặt cong tối dần ở rìa, như khối được tô bóng */
        float rim = 1. - abs(dot(normalize(vNormal), normalize(vViewPosition)));
        base *= 1. - curved*(leafy ? .3 : .42)*smoothstep(.5, .98, rim);
        ${soil ? '/* đất cày: sườn khuất nắng (+x) sậm hơn, trên sống luống điểm cục đất nhỏ lấm tấm */ float songL = smoothstep(.09,.145, vW.y), khuat = smoothstep(-.05,.46, wn.x*.88 - wn.z*.25); base *= mix(1.10, .64, khuat)*(.75 + .32*smoothstep(.015,.155, vW.y)); { vec2 cq = vW.xz*11.5, ci = floor(cq), cf2 = fract(cq) - .5; float ch1 = fract(sin(dot(ci, vec2(127.1,311.7)))*43758.55), ch2 = fract(ch1*73.1); vec2 co = cf2 - (vec2(ch1, ch2) - .5)*.44; float cr = (.15 + ch2*.15)*step(.28, ch1), cd = length(co*vec2(1.,1.15)); float hatD = (1. - smoothstep(cr*.58, cr, cd))*songL; base *= 1. + hatD*(co.x - co.y*.5 < 0. ? .34 : -.27); }' : ''}
        ${la ? '/* cành thông: tuyết đọng thành mảng ở lưng cành, đầu cành và chỗ khuất vẫn xanh sẫm */ float tuyetThong = smoothstep(.0,.09, vT.z*.55 + (laM.r-.42)*.7 + (seed-.5)*.62 + (sn-.5)*.9 - .3);' : ''}
        float cover = ${la ? '(vT.w > 9.5 ? (kd == 3 ? tuyetThong : smoothstep(.52,.62, wn.y + (sn-.5)*.5 + (laM.r-.5)*.3)) : smoothstep(.3,.62, wn.y + (sn-.5)*.35))' : 'smoothstep(.3,.62, wn.y + (sn-.5)*.35)'} * smoothstep(sn*.55, sn*.55+.4, uSnow)${crop ? '*smoothstep(.42,.62,st*.5+wash*.5)*.6' : soil ? '*smoothstep(.12,.158, vW.y + (texture2D(uBrush, vW.xz*.55 + .2).g-.5)*.14)*.9' : ''};
        base = mix(base, mix(vec3(.68,.77,.94), vec3(.9,.93,.98), smoothstep(.35,.62, wash*.6+st*.4)), kd==5 ? 0. : kd==3 && vT.w < 9.5 ? cover*.12 : cover);
        diffuseColor.rgb = base;`;
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uTint[6]; uniform vec3 uMul; uniform float uSnow, uNight, uGray, uGlow, uTime, uMua, uChieu; uniform sampler2D uBrush; ${la ? 'uniform sampler2D uLa;' : ''} ${ground ? 'uniform sampler2D uSite, uBongXa, uDat; uniform float uLuoi, uOk, uBongDam, uDatK, uThu; uniform vec4 uO, uVong, uAm;' : ''} ${ground || soil ? 'uniform vec3 uDen[8];' : ''} ${water ? `uniform sampler2D uDat; uniform float uDatK; ${bang3('DA_SUOI', DA_SUOI)} ${bang3('LA_SUNG', LA_SUNG)}` : ''}
        varying float vKind; varying vec3 vW; varying float vGust; varying vec4 vT; ${crop ? 'varying float vChin;' : ''}`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        int kd = int(floor(vKind + .02)); float seed = fract(vKind + .02);
        vec3 wn = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz); float sn = uSnow > .001 ? texture2D(uBrush, vW.xz*.19 + .11).g : .5;
        vec3 base = diffuseColor.rgb * uMul;
        ${
          la
            ? `float laO = floor(vT.w - 9.5); vec2 laU = clamp(vec2(vT.x, vT.z), .004, .996)*.5; vec4 laM = texture2D(uLa, laU + vec2(mod(laO, 2.), floor(laO*.5))*.5); float laA = 1.;
        if (laO > -.5) { /* nhìn xa thì hạ ngưỡng, để tán không thưa dần */ float xa = clamp(log2(max(1e-4, length(fwidth(laU))*512.))*.25, 0., 1.), ng = mix(.5, .3, xa); laA = clamp((laM.g - ng)/max(fwidth(laM.g), .04) + .5, 0., 1.); if (laA < .3) discard; base *= .4 + laM.r*1.2; base = mix(base, vec3(.95,.62,.12), laM.b); }`
            : ''
        }
        if (kd > 0 && kd < 5) base *= uTint[kd];
        base *= 1. + vGust*.35;
        base = mix(base, vec3(dot(base, vec3(.3,.5,.2)))*vec3(.92,.95,.9), uGray);
        ${soil ? 'base = mix(base, vec3(dot(base, vec3(.4,.45,.15)))*vec3(1.0,.80,.66), uSnow*.75); base *= mix(vec3(1.), vec3(.68,.66,.68), uMua);' : crop ? 'base = mix(base, vec3(dot(base, vec3(.3,.5,.2)))*vec3(.98,1.,.74), uSnow*.7*smoothstep(.0,.06, base.g - max(base.r, base.b))); base = mix(base, mix(base, vec3(dot(base, vec3(.3,.5,.2))), .10)*vec3(.75,.74,.89), uMua)*mix(1., mix(.24,.68,vChin), smoothstep(.35,1.,uNight));' : ''}${la ? 'if (laO > 1.5 && laO < 2.5) base = mix(base, uTint[1]*(.35 + laM.r*.5), uSnow); /* mùa đông bụi hoa chỉ còn lá */' : ''}
        ${paint}${la ? '\n        diffuseColor.a = laA;' : ''}`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        ${ground || soil ? 'float hat = 0.; if (uNight > .01) for (int i = 0; i < 8; i++) { vec2 dq = vW.xz - uDen[i].xy; float d2 = dot(dq,dq); hat += uDen[i].z*(.62*exp(-d2*1.5) + .4*exp(-d2*.27)); } float lx = dot(diffuseColor.rgb, vec3(.3,.5,.2)); /* ánh đèn át màu cỏ, không thì cam trộn xanh ra vàng chanh */ totalEmissiveRadiance += mix(diffuseColor.rgb*vec3(.5), vec3(lx), .78)*vec3(2.1,.98,.3)*min(hat, 1.3)*uNight*1.35;' : ''}
        ${crop ? 'totalEmissiveRadiance += diffuseColor.rgb*vec3(1.26,1.,.72)*smoothstep(.35,1.,uNight)*(.002 + vChin*.072);' : ''}
        ${ink ? '' : 'if (kd == 5) totalEmissiveRadiance += vColor.rgb*vec3(1.5,1.05,.55)*uGlow*(.12+uNight*1.5);'}`,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        isMatte
          ? '#include <roughnessmap_fragment>'
          : `#include <roughnessmap_fragment>
        roughnessFactor = ${water ? 'mix(0.06, 0.28, uSnow)' : metal ? '0.22' : ground ? 'mix(0.86, 0.90, uSnow)' : soil ? 'mix(0.78, 0.90, uSnow)' : crop ? 'kd == 6 ? .94 : .36' : /* 6: vỏ củ nhám, không bóng như quả mọng */ la ? '0.68' : '0.58'};`,
      )
      .replace(
        '#include <metalnessmap_fragment>',
        isMatte
          ? '#include <metalnessmap_fragment>'
          : `#include <metalnessmap_fragment>
        metalnessFactor = ${water ? 'mix(0.14, 0.02, uSnow)' : metal ? '0.92' : '0.0'};`,
      )
      .replace(
        '#include <lights_fragment_maps>',
        isMatte
          ? '#include <lights_fragment_maps>\niblIrradiance *= 0.0;'
          : `#include <lights_fragment_maps>\niblIrradiance *= 0.05;\nradiance *= ${water ? '1.25' : metal ? '1.35' : crop ? '0.45' : '0.32'};`,
      )
      .replace(
        '#include <opaque_fragment>',
        `
        /* chỗ sáng ngả ấm, chỗ râm ngả lạnh, giống cách tô của nhân vật */
        float lit = dot(outgoingLight, vec3(.34)) / max(dot(diffuseColor.rgb, vec3(.34)), .02);
        outgoingLight *= mix(vec3(.98,.94,1.04), vec3(1.04,1.,.93), smoothstep(.4,1.35,lit));
        #include <opaque_fragment>`,
      );
  };
  m.customProgramCacheKey = () => `kit-${crop}-${water}-${ground}-${ink}-${soil}-${che}-${la}-${metal}`;
  return m;
}
/** Chất liệu chung cho mọi khối có chùm lá. */
let laMat;
export const laOf = () => (laMat ??= mat({ la: true }));
let inkMat;
export const inkOf = () => (inkMat ??= mat({ ink: true }));

const M = new THREE.Matrix4(),
  N = new THREE.Matrix3(),
  V = new THREE.Vector3(),
  Q = new THREE.Quaternion(),
  E = new THREE.Euler();
const C = new THREE.Color(),
  C2 = new THREE.Color();

/* ---- mức chi tiết theo khoảng cách nhìn ---- */
/** Khối có phần chỉ vẽ khi nhìn xa (xa) hoặc khi nhìn gần (gan). Chỉ số xếp [xa][chung][gần], nên đổi mức chỉ là đổi đoạn được vẽ. */
const MUC = new Set();
let dangGan = true;
const chonMuc = (g) => {
  const [xa, chung, gan] = g.muc3;
  if (dangGan) g.setDrawRange(xa, chung + gan);
  else g.setDrawRange(0, xa + chung);
};
export function nhinGan(gan) {
  if (gan === dangGan) return;
  dangGan = gan;
  MUC.forEach(chonMuc);
}

/** Gộp đỉnh trùng của khối không có chỉ số: trả về đỉnh nào giữ lại và chỉ số mới. sm: pháp tuyến lấy theo vị trí nên không cần so. */
const DA_GOP = new Map();
function gop(geo, sm) {
  if (geo.index) return { lay: null, ix: geo.index.array, goc: geo.index.count };
  const key = geo.parameters?.detail === undefined ? '' : `${geo.type}${geo.parameters.detail}${!!sm}`;
  if (key && DA_GOP.has(key)) return DA_GOP.get(key);
  const P = geo.attributes.position,
    L = geo.attributes.normal,
    n = P.count,
    m = new Map(),
    lay = [],
    ix = new Uint16Array(n),
    q = 4096 / (geo.parameters?.radius ?? 1),
    r = Math.round;
  for (let i = 0; i < n; i++) {
    const k = `${r(P.getX(i) * q)},${r(P.getY(i) * q)},${r(P.getZ(i) * q)}${sm ? '' : `,${r(L.getX(i) * 50)},${r(L.getY(i) * 50)},${r(L.getZ(i) * 50)}`}`;
    let j = m.get(k);
    if (j === undefined) {
      m.set(k, (j = lay.length));
      lay.push(i);
    }
    ix[i] = j;
  }
  const ra = { lay, ix, goc: n };
  if (key) DA_GOP.set(key, ra);
  return ra;
}
const I16 = (a, k) => {
  const o = new Int16Array(a.length);
  for (let i = 0; i < a.length; i++) {
    const v = a[i] * k * 32767;
    o[i] = v > 32767 ? 32767 : v < -32767 ? -32767 : Math.round(v);
  }
  return o;
};

export class Kit {
  /** Vẽ hình nhỏ thì mặt cong được chia mịn hơn, vì hình phóng to hơn trong trại nhiều. */
  static min = false;
  /* mau: rgb và độ đung đưa. vien: hướng phồng của viền nâu và loại bề mặt. dem: số đỉnh đếm theo tam giác rời, dùng làm hạt giống nên thêm bớt đỉnh không làm đổi màu. */
  constructor() {
    this.tam = null;
    this.a = { position: [], normal: [], mau: [], aT: [], vien: [], aRipe: [], aFruit: [] };
    this.ix = [[], [], []];
    this.ink = [];
    this.dem = 0;
    this.stack = [new THREE.Matrix4()];
  }
  get dinh() {
    return this.a.mau.length / 4;
  }
  /** Mọi thứ dựng trong fn là một vật (viên đá, khóm cỏ) tâm x, z, bán kính R: có đồ đè lên thì ẩn cả vật. Dùng với mat({ che: true }). */
  vat(x, z, R, fn) {
    const n = this.dinh;
    this.tam ??= [];
    fn();
    for (let i = n; i < this.dinh; i++) this.tam[i] = [x, z, R];
    return this;
  }

  /** Dựng phần con tại một vị trí. */
  at(x, y, z, ry, fn, s = 1) {
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)),
      new THREE.Vector3(s, s, s),
    );
    this.stack.push(this.stack.at(-1).clone().multiply(m));
    fn();
    this.stack.pop();
    return this;
  }

  /** Khoảng cách tới bốn cạnh của mặt, tính theo đơn vị cảnh, để vẽ thớ và nét viền. */
  static edges(geo, type, i, uv, x, y, z, s) {
    const q = geo.parameters ?? {};
    if (type === 'BoxGeometry') {
      const f = i >> 3,
        W = f === 0 ? q.depth * s[2] : q.width * s[0],
        H = f === 1 ? q.depth * s[2] : q.height * s[1],
        a = uv.getX(i) * W,
        b = uv.getY(i) * H; // mỗi mặt hộp bốn đỉnh, hai mặt một chiều
      return W >= H ? [a, W - a, b, H - b] : [b, H - b, a, W - a];
    }
    if (type === 'CylinderGeometry' || type === 'ConeGeometry') {
      const h = q.height * s[1],
        R = ((q.radiusTop ?? 0) + (q.radiusBottom ?? q.radius ?? 0)) * 0.5 * s[0],
        a = uv.getY(i) * h,
        b = uv.getX(i) * 6.283 * R;
      return h > R * 1.2 ? [a, 9, b, 9] : [b, 9, a, 9];
    }
    return [x * s[0] * 0.9 + z * s[2] * 0.4, 9, y * s[1] + z * s[2] * 0.3, 9];
  }

  /** o: p vị trí, r góc xoay, s cỡ, k loại, sway, jit độ méo, ao tối dần xuống chân, cf hàm màu, ripe màu khi chín (rf hàm màu khi chín), fruit [x,y,z] tâm quả, muc: 0 chỉ vẽ khi xa, 2 chỉ vẽ khi gần. */
  add(g, color, o = {}) {
    const type = g.type,
      uv = g.attributes.uv,
      seed = hash(this.dem, 5) * 0.9,
      S3 = Array.isArray(o.s) ? o.s : [o.s ?? 1, o.s ?? 1, o.s ?? 1],
      [sx, sy, sz] = S3;
    const pos = g.attributes.position,
      nor = g.attributes.normal,
      a = this.a,
      { lay, ix, goc } = gop(g, o.sm),
      n = lay ? lay.length : pos.count,
      dau = this.dinh;
    M.compose(
      V.set(...(o.p ?? [0, 0, 0])),
      Q.setFromEuler(E.set(...(o.r ?? [0, 0, 0]))),
      new THREE.Vector3(sx, sy, sz),
    );
    M.premultiply(this.stack.at(-1));
    N.getNormalMatrix(M);
    g.computeBoundingBox();
    const y0 = g.boundingBox.min.y,
      yh = Math.max(1e-4, g.boundingBox.max.y - y0),
      ao = o.ao ?? 0.22;
    C.set(color);
    if (o.ripe !== undefined) C2.set(o.ripe);
    else C2.copy(C);
    for (let j = 0; j < n; j++) {
      const i = lay ? lay[j] : j;
      let x = pos.getX(i),
        y = pos.getY(i),
        z = pos.getZ(i);
      const t = (y - y0) / yh,
        sh = 1 - ao + ao * 1.25 * t;
      if (o.jit) {
        const h = hash(Math.round(x * 90), Math.round(y * 90), Math.round(z * 90)) - 0.5,
          f = 1 + h * o.jit;
        x *= f;
        y *= f;
        z *= f;
      }
      const c = o.cf ? C.set(o.cf(x, y, z)) : C;
      if (o.rf) C2.set(o.rf(x, y, z));
      V.set(x, y, z).applyMatrix4(M);
      a.position.push(V.x, V.y, V.z);
      const sway = typeof o.sway === 'function' ? o.sway(V.y) : (o.sway ?? 0);
      if (o.sm) V.set(pos.getX(i), pos.getY(i), pos.getZ(i));
      else V.set(nor.getX(i), nor.getY(i), nor.getZ(i));
      V.applyMatrix3(N).normalize();
      a.normal.push(V.x, V.y, V.z, 0);
      const kd = (o.k ?? 0) + seed;
      if (o.ink === false) a.vien.push(0, 0, 0, kd / 4);
      else {
        if (type === 'BoxGeometry')
          V.set(Math.sign(pos.getX(i)), Math.sign(pos.getY(i)), Math.sign(pos.getZ(i)))
            .applyMatrix3(N)
            .normalize()
            .multiplyScalar(1.5);
        a.vien.push(V.x, V.y, V.z, kd / 4);
      }
      a.aT.push(...Kit.edges(g, type, i, uv, x, y, z, S3));
      a.mau.push(c.r * sh, c.g * sh, c.b * sh, sway / 2);
      a.aRipe.push(C2.r * sh, C2.g * sh, C2.b * sh);
      if (o.fruit) a.aFruit.push(...o.fruit, 1);
      else a.aFruit.push(0, 0, 0, 0);
    }
    const D = this.ix[o.muc ?? 1];
    for (let i = 0; i < ix.length; i++) D.push(ix[i] + dau);
    if (o.ink !== false && o.muc !== 2) for (let i = 0; i < ix.length; i++) this.ink.push(ix[i] + dau);
    this.dem += goc;
    return this;
  }

  box(w, h, d, c, o) {
    return this.add(new THREE.BoxGeometry(w, h, d), c, o);
  }
  cyl(r1, r2, h, n, c, o) {
    const R = Math.max(r1, r2);
    if (!(o?.jit > 0.1))
      n = Math.max(
        n,
        Kit.min
          ? R > 0.28
            ? 26
            : R > 0.12
              ? 16
              : R > 0.05
                ? 8
                : n
          : R > 0.6
            ? 22
            : R > 0.28
              ? 16
              : R > 0.12
                ? 11
                : R > 0.05
                  ? 7
                  : n,
      );
    return this.add(new THREE.CylinderGeometry(r1, r2, h, n, 1, R < 0.02 && h > R * 6), c, o);
  } // cọng mảnh thì bỏ hai nắp, không ai thấy
  ball(r, c, o = {}) {
    const d = o.d ?? (r > 0.3 ? 3 : r > 0.1 ? 2 : 1);
    return this.add(new THREE.IcosahedronGeometry(r, d), c, o);
  }
  /** Quả nhỏ treo hàng chục trái: nhìn xa hai mươi mặt là tròn, nhìn gần mới cần nhiều hơn. */
  qua(r, c, o = {}) {
    this.add(new THREE.IcosahedronGeometry(r * 1.07, 0), c, { ...o, sm: true, muc: 0 });
    return this.add(new THREE.IcosahedronGeometry(r, 1), c, { ...o, muc: 2 });
  }
  cone(r, h, n, c, o) {
    if (n > 5 && !o?.tho) n = Math.max(n, Kit.min ? (r > 0.28 ? 24 : 12) : r > 0.6 ? 20 : r > 0.28 ? 14 : 8);
    return this.add(new THREE.ConeGeometry(r, h, n), c, o);
  }

  geometry(crop = false) {
    const g = new THREE.BufferGeometry(),
      a = this.a,
      n = this.dinh,
      so = (L) => new THREE.BufferAttribute(n > 65535 ? new Uint32Array(L) : new Uint16Array(L), 1),
      nor = new Int8Array(n * 4);
    for (let i = 0; i < nor.length; i++) nor[i] = Math.round(a.normal[i] * 127);
    g.setAttribute('position', new THREE.Float32BufferAttribute(a.position, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true));
    g.setAttribute('aMau', new THREE.BufferAttribute(I16(a.mau, 0.5), 4, true));
    g.setAttribute('aT', new THREE.BufferAttribute(I16(a.aT, 1 / 16), 4, true));
    g.setAttribute('aO', new THREE.BufferAttribute(I16(a.vien, 0.5), 4, true));
    if (crop) {
      g.setAttribute('aRipe', new THREE.Float32BufferAttribute(a.aRipe, 3));
      g.setAttribute('aFruit', new THREE.Float32BufferAttribute(a.aFruit, 4));
    }
    if (this.tam) {
      const t = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) t.set(this.tam[i] ?? [a.position[i * 3], a.position[i * 3 + 2], 0], i * 3);
      g.setAttribute('aTam', new THREE.BufferAttribute(t, 3));
    }
    g.setIndex(so(this.ix.length === 3 && !this.ix[0].length && !this.ix[2].length ? this.ix[1] : this.ix.flat()));
    g.computeBoundingSphere();
    if (this.ix[0].length || this.ix[2].length) {
      g.muc3 = this.ix.map((L) => L.length);
      MUC.add(g);
      chonMuc(g);
    }
    if (this.ink.length) {
      const v = new THREE.BufferGeometry();
      for (const k of ['position', 'normal', 'aMau', 'aT', 'aO']) v.setAttribute(k, g.attributes[k]);
      v.setIndex(this.ink.length === this.ix[1].length ? g.index : so(this.ink));
      v.boundingSphere = g.boundingSphere;
      g.muc = v;
    }
    return g;
  }

  mesh(material, { cast = true, receive = true, ink = true } = {}) {
    const m = new THREE.Mesh(this.geometry(), material);
    m.castShadow = cast;
    m.receiveShadow = receive;
    if (ink && m.geometry.muc) m.add(new THREE.Mesh(m.geometry.muc, inkOf())); // viền nâu: chính khối đó phồng ra một chút, chỉ vẽ mặt sau, bỏ hẳn những phần không có viền
    return m;
  }
}

/** Bong ra khỏi mặt đất rồi nảy về cỡ thật. */
export const ease = {
  back: (t) => 1 + 2.6 * (t - 1) ** 3 + 1.6 * (t - 1) ** 2,
  out: (t) => 1 - (1 - t) ** 3,
  io: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
};
