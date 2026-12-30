// Xe điện mini dáng VF3 màu đỏ: thân hộp, ốp nhựa đen quanh bánh, dải đèn đen có logo chữ V trước và sau. Đầu xe quay về +z.
import * as THREE from 'three';
const TAU = Math.PI * 2, RED = '#b0121f', BK = '#23262a', B2 = '#0c0d10', SV = '#dde2e6', GL = '#26323c';
export function vf3(k) {
  k.soft(() => k.at(0, 0, 0, -Math.PI / 2, () => { // từ đây: x là chiều dài xe (mũi về +x), z dương là bên phải
    const both = fn => { for (const s of [-1, 1]) fn(s); }, WX = 1.03, WR = .335;
    const arc = (cx, r, a0, a1, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * r, WR + Math.sin(a) * r]; });
    // thân đỏ có khoét hốc bánh, bên trong là khối đen
    k.poly([[1.52, .5], [1.55, .62], [1.55, .95], [1.47, 1.01], [.8, 1.07], [-1.46, 1.07], [-1.56, 1], [-1.58, .62], [-1.54, .5], ...arc(-WX, .4, 2.6, .1), ...arc(WX, .4, Math.PI - .1, .54)], x => Math.abs(x) > 1.5 ? .725 : .78, RED); k.box(0, .24, 0, 2.7, .55, 1.16, B2);
    k.poly([[1.5, 1], [.8, 1.065], [.74, 1.1], [1.36, 1.035]], .6, RED); // gân nắp ca pô
    // ốp đen: vòm bánh, bậc cửa, cản trước, cản sau
    both(s => { for (const x of [-WX, WX]) k.poly([...arc(x, .52, Math.PI + .12, -.12, 12), ...arc(x, .385, -.12, Math.PI + .12, 12)], .855, BK, { side: s, t: .16 }); k.box(0, .2, s * .74, 1.2, .17, .18, BK); });
    k.poly([[1.4, .24], [1.62, .26], [1.68, .36], [1.66, .56], [1.56, .63], [1.4, .6]], x => x > 1.6 ? .74 : .81, BK); k.poly([[-1.4, .24], [-1.64, .28], [-1.7, .38], [-1.68, .56], [-1.58, .63], [-1.4, .6]], x => x < -1.6 ? .74 : .81, BK);
    k.box(1.655, .29, 0, .04, .07, .95, B2); both(s => { k.box(1.66, .38, s * .7, .03, .16, .12, B2); k.box(-1.68, .38, s * .48, .03, .17, .4, '#2d3135'); });
    // khoang kính và nóc đỏ
    const ring = (y, a, b, w) => [[a, y, w], [a, y, -w], [b, y, -w], [b, y, w]], G = [ring(1.05, .82, -1.5, .755), ring(1.5, .4, -1.38, .675)]; k.loft(1, j => G[j], () => GL);
    const F = [ring(1.47, .47, -1.45, .7), ring(1.55, .43, -1.43, .7), ring(1.61, .28, -1.3, .6)]; k.loft(2, j => F[j], () => RED); k.poly([[.28, .6], [-1.3, .6], [-1.3, -.6], [.28, -.6]], .02, RED, { flat: 1, y: 1.612 }); k.poly([[.47, .7], [-1.45, .7], [-1.45, -.7], [.47, -.7]], .01, B2, { flat: 1, y: 1.48 });
    k.poly([[-1.2, 1.61], [-1.38, 1.7], [-1.36, 1.6]], .025, B2); // ăng ten vây cá
    both(s => { const p = (x, y) => [x, y, s * (.76 - (y - 1.05) * .178)], q = (a, b, w, c = B2) => k.beam(p(...a), p(...b), w, .03, c);
      q([.8, 1.06], [.4, 1.48], .08); q([-.36, 1.06], [-.36, 1.48], .13); q([-.95, 1.06], [-1.12, 1.48], .06); q([.8, 1.075], [-1.48, 1.075], .035); k.beam([-1.5, 1.06, s * .74], [-1.39, 1.48, s * .67], .07, .07, B2);
      const old = k.m; k.m = old.clone().multiply(new THREE.Matrix4().makeRotationX(-s * .176).setPosition(0, 1.05 * (1 - Math.cos(.176)) - .76 * Math.sin(.176), s * (.76 * (1 - Math.cos(.176)) + 1.05 * Math.sin(.176)))); // nghiêng theo mặt kính
      k.poly([[-.92, 1.05], [-1.02, 1.22], [-1.16, 1.31], [-1.46, 1.31], [-1.53, 1.05]], .775, RED, { side: s, t: .09 }); k.poly([[-.98, 1.5], [-1.44, 1.5], [-1.42, 1.38], [-1.22, 1.4]], .775, RED, { side: s, t: .05 }); k.m = old;
      // khe cửa, tay nắm, gương
      k.box(.62, .52, s * .781, .012, .54, .006, '#3f060b'); k.box(-.44, .52, s * .781, .012, .54, .006, '#3f060b'); k.box(-.28, .9, s * .79, .17, .045, .04, B2); k.beam([.6, 1.12, s * .74], [.57, 1.12, s * .86], .05, .05, B2); k.box(.56, 1.08, s * .92, .1, .19, .17, B2); k.box(.505, 1.1, s * .92, .012, .15, .13, '#9fb4c0'); });
    // dải đèn: d = 1 phía trước, −1 phía sau
    both(d => { const X = d > 0 ? 1.555 : -1.575, o = v => X + d * v, bar = (a, b, w) => k.beam([o(.032), a[1], a[0]], [o(.032), b[1], b[0]], w, .016, SV);
      k.box(X, .685, 0, .03, .25, 1.36, B2);
      both(s => { if (d > 0) { k.box(o(.016), .715, s * .545, .016, .13, .25, '#fff4d8', { lit: 1 }); k.box(o(.016), .865, s * .53, .016, .035, .3, '#cfd6da'); } else { k.box(o(.016), .71, s * .59, .016, .14, .19, '#ff2418', { lit: 1 }); k.box(o(.016), .865, s * .58, .016, .035, .22, '#d9dde0'); }
        k.box(o(.026), .826, s * .42, .02, .028, .5, SV); k.add('box', o(.026), .8, s * .145, .02, .028, .09, SV, { rx: s * -.85 }); k.add('box', o(.03), .82, s * .034, .02, .15, .03, SV, { rx: s * .42 }); });
      // biển trắng có chữ VF3, đọc xuôi từ ngoài nhìn vào
      const Y = .455, B = d > 0 ? 1.678 : -1.695; k.box(B, Y - .065, 0, .024, .13, .42, '#f3f3f0'); const L = (u0, v0, u1, v1) => { const z = u => -d * u, dz = z(u1) - z(u0), dy = v1 - v0; k.add('box', B + d * .014, Y + (v0 + v1) / 2, (z(u0) + z(u1)) / 2, .006, .013, Math.hypot(dz, dy) + .01, '#1c1f23', { rx: -Math.atan2(dy, dz) }); };
      const h = .038; L(-.12, h, -.08, -h); L(-.08, -h, -.04, h); L(-.015, h, -.015, -h); L(-.015, h, .035, h); L(-.015, 0, .025, 0); L(.062, h, .112, h); L(.112, h, .085, .006); L(.085, .006, .114, -.01); L(.114, -.01, .1, -h); L(.1, -h, .058, -h + .006); });
    // bánh: lốp, mâm đen, sáu cánh bạc xoáy
    const disc = (x, r, half, z, c, n) => k.poly(Array.from({ length: n }, (_, i) => [x + Math.cos(i * TAU / n) * r, WR + Math.sin(i * TAU / n) * r]), half, c, { z });
    both(s => { for (const x of [-WX, WX]) { disc(x, WR, .1, s * .735, '#17181b', 20); disc(x, .235, .012, s * .84, '#2b2e33', 16); disc(x, .22, .012, s * .845, B2, 16);
      for (let i = 0; i < 6; i++) { const a = i * TAU / 6, p = (r, e) => [x + Math.cos(a + e) * r, WR + Math.sin(a + e) * r]; k.poly([p(.215, 0), p(.215, .5), p(.15, .42), p(.085, -.1), p(.12, -.02)], .006, SV, { z: s * .86 }); } disc(x, .04, .008, s * .862, '#3a3e44', 8); } });
  }));
}
