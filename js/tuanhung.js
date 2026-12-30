// Xe khách giường nằm Tuấn Hưng màu vàng (kiểu Thaco Mobihome). Đầu xe quay về +z, dài 11,4 m.
const TAU = Math.PI * 2, YE = '#f5c80a', BK = '#14171b', GL = '#26323c', SV = '#d5dade', RD = '#d8181f';
export function tuanHung(k, route = 'CÀ MAU') {
  k.soft(() => k.at(0, 0, 0, -Math.PI / 2, () => { // từ đây: x là chiều dài xe (mũi về +x), z dương là bên phải
    const both = fn => { for (const s of [-1, 1]) fn(s); }, WR = .5, W1 = 3.3, W2 = -3.3, N = { ry: Math.PI / 2 };
    const arc = (cx, r, a0, a1, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * r, WR + Math.sin(a) * r]; });
    const nose = (a, b) => x => x <= a ? 1.25 : 1.25 - (x - a) / (b - a) * .17;
    // thân dưới có hốc bánh, cản trước bo góc
    k.poly([[5.45, .34], [5.72, .46], [5.76, .95], [5.7, 1.5], [-5.55, 1.5], [-5.64, 1.4], [-5.64, .5], [-5.5, .36], ...arc(W2, .62, Math.PI + .22, -.22), ...arc(W1, .62, Math.PI + .22, -.22)], nose(5.2, 5.76), YE); k.box(0, .28, 0, 10.6, .9, 1.7, BK);
    both(s => { for (const x of [W1, W2]) k.poly([...arc(x, .67, Math.PI + .1, -.1, 12), ...arc(x, .6, -.1, Math.PI + .1, 12)], 1.258, '#2a2d30', { side: s, t: .1 }); for (const x of [-2.45, -1.25, -.05, 1.15, 2.35]) k.box(x, .42, s * 1.252, .014, 1, .006, '#a8850a'); for (const x of [-1.85, -.65, .55, 1.75]) { k.box(x, .9, s * 1.254, .16, .08, .012, BK); k.box(x, .55, s * 1.254, .1, .06, .012, '#ff8a1c', { lit: 1 }); }
      k.box(-4.9, .72, s * 1.254, .8, .6, .012, BK); for (let i = 0; i < 5; i++) k.box(-4.9, .77 + i * .11, s * 1.262, .74, .03, .012, '#4a4d50'); k.box(0, 1.47, s * 1.256, 10.4, .025, .012, SV); });
    // dải kính đen liền thân, vuốt xuống ở cửa trước, đèn led xanh đỏ bên trong
    k.poly([[5.66, 1.48], [5.36, 2.98], [-5.55, 2.98], [-5.58, 1.48]], x => nose(5.1, 5.66)(x) - .012, BK);
    both(s => {
      k.poly([[5.42, 1.52], [5.14, 2.94], [4.36, 2.94], [4.36, 1.02], [4.9, 1.02], [5.36, 1.2]], x => nose(5.1, 5.66)(x) + .008, BK, { side: s, t: .03 }); k.poly([[5.28, 1.6], [5.1, 2.42], [4.46, 2.42], [4.46, 1.14], [4.88, 1.14], [5.24, 1.3]], x => nose(5.1, 5.66)(x) + .014, GL, { side: s, t: .03 });
      for (let i = 0; i < 6; i++) { const x = -4.72 + i * 1.6; k.box(x, 1.58, s * 1.24, 1.52, 1.32, .02, GL); k.box(x, 2.8, s * 1.252, 1.42, .035, .008, i % 2 ? '#2a63ff' : '#3aa0ff', { lit: 1 }); for (const q of [-.36, .36]) k.box(x + q, 1.76, s * 1.252, .7, .03, .008, q < 0 ? '#ff2a3a' : '#2a63ff', { lit: 1 }); }
      if (s > 0) { k.box(4.38, .42, 1.254, .018, 1.1, .008, '#8a6d08'); k.box(5.28, .42, 1.235, .018, .85, .03, '#8a6d08'); k.box(4.52, 1.0, 1.256, .16, .05, .02, BK); }
    });
    // mái vàng bo tròn nhô ra trước, cục lạnh
    k.poly([[5.4, 2.86], [5.42, 3.12], [5.3, 3.36], [5.02, 3.5], [-5.3, 3.4], [-5.56, 3.24], [-5.6, 2.94], [5.2, 2.94]], nose(4.9, 5.42), YE); k.poly([[4.9, 3.42], [4.4, 3.62], [-4.9, 3.52], [-5.2, 3.36]], 1.05, YE); k.box(-1.2, 3.5, 0, 3.4, .22, 1.6, '#e3b608'); both(s => { k.add('box', 5.31, 3.36, s * .92, .1, .07, .24, '#ff7a1c', { lit: 1, rz: -.6 }); for (let i = 0; i < 5; i++) k.box(4.2 - i * 2.1, 3.2, s * 1.252, .12, .04, .012, '#ff9a2a', { lit: 1 }); });
    // kính lái lớn, bảng tuyến sáng, mặt nạ đen, logo, đèn pha xếch
    k.poly([[5.735, 1.42], [5.45, 2.9], [5.2, 2.9], [5.2, 1.42]], 1.07, GL); k.poly([[5.765, 1.12], [5.725, 1.5], [5.5, 1.5], [5.5, 1.12]], 1.04, BK); k.box(5.51, 2.56, 0, .05, .26, 1.9, '#0b0c0e'); both(s => k.beam([5.735, 1.46, s * 1.08], [5.46, 2.9, s * 1.08], .05, .05, YE));
    k.poly([[5.79, .98], [5.775, 1.16], [5.6, 1.16], [5.6, .98]], .62, BK); k.add('tube', 5.785, 1.2, 0, .24, .025, .42, SV, { rz: Math.PI / 2 }); k.add('tube', 5.795, 1.2, 0, .16, .025, .32, BK, { rz: Math.PI / 2 }); k.box(5.8, 1.185, 0, .015, .03, .3, SV); both(s => k.beam([5.785, 1.2, s * .2], [5.775, 1.24, s * .72], .05, .02, SV));
    both(s => { k.beam([5.76, .84, s * .86], [5.7, 1.3, s * 1.03], .3, .1, '#22262a'); k.add('ball', 5.77, .84, s * .9, .1, .17, .17, '#fff4d8', { lit: 1 }); k.add('ball', 5.755, 1.03, s * .96, .1, .15, .15, '#fff4d8', { lit: 1 }); k.box(5.7, 1.18, s * 1.02, .08, .1, .13, '#ff8a1c', { lit: 1 }); k.box(5.735, .5, s * .86, .06, .1, .24, '#fff0c8', { lit: 1 });
      // gương treo tay vàng từ mái vòng ra trước
      k.beam([5.3, 3.08, s * 1.12], [5.62, 3.1, s * 1.36], .17, .15, YE); k.beam([5.6, 3.12, s * 1.35], [5.98, 2.9, s * 1.42], .17, .15, YE); k.beam([5.97, 2.95, s * 1.42], [6.02, 2.62, s * 1.42], .15, .14, YE); k.box(6.0, 2.08, s * 1.42, .15, .56, .26, BK); k.box(5.92, 2.12, s * 1.42, .012, .47, .21, '#9fb4c0'); });
    for (const z of [-.5, .45]) k.add('box', 5.77, 1.56, z, .025, .03, .95, BK, { rx: .16 }); k.box(5.7, .38, 0, .1, .1, 1.7, '#3a3d40');
    // mặt sau
    k.poly([[-5.6, 1.9], [-5.6, 2.8], [-5.5, 2.8], [-5.5, 1.9]], 1, GL); both(s => { k.box(-5.66, .8, s * 1.03, .05, .66, .22, '#ff2418', { lit: 1 }); k.box(-5.665, 1.2, s * 1.03, .05, .13, .22, '#ffb03a', { lit: 1 }); }); k.box(-5.66, .38, 0, .1, .24, 2.3, BK); for (let i = 0; i < 4; i++) k.box(-5.65, .72 + i * .09, 0, .03, .03, 1.3, '#8a6d08');
    // bánh: lốp, mâm bạc, bu lông
    both(s => { for (const x of [W1, W2]) { const disc = (r, half, z, c, n) => k.poly(Array.from({ length: n }, (_, i) => [x + Math.cos(i * TAU / n) * r, WR + Math.sin(i * TAU / n) * r]), half, c, { z: s * z }); disc(WR, .16, 1.07, '#17181b', 20); disc(.32, .015, 1.225, '#c9ced2', 16); disc(.21, .012, 1.236, '#7d848a', 12); disc(.1, .03, 1.25, '#dfe3e6', 10); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; k.box(x + Math.cos(a) * .265, WR + Math.sin(a) * .265 - .02, s * 1.243, .045, .04, .02, '#5d646a'); } } });
    // chữ
    k.sign(`SÀI GÒN - ${route}`, 5.545, 2.69, 0, 1.84, .24, { ...N, bg: 'none', fg: '#ffb52e', res: 130, weight: 800 }); k.sign('TUẤN HƯNG', 5.44, 3.1, 0, 1.5, .24, { ...N, bg: 'none', fg: RD, res: 150, weight: 800 }); k.sign('THACO', 5.775, .82, 0, .5, .11, { ...N, bg: 'none', fg: '#2a2d30', res: 200, weight: 800 }); k.sign('69B-2027', 5.765, .6, 0, .5, .13, { ...N, bg: '#f7f7f3', fg: '#17181b', res: 200 });
    both(s => { const o = { ry: s > 0 ? 0 : Math.PI, bg: 'none', res: 130 }, X = x => x; k.sign('mobihome', X(3.0), 2.3, s * 1.262, 1.5, .3, { ...o, fg: '#ffffff', weight: 700 }); k.sign('TUẤN HƯNG', X(.4), 2.28, s * 1.262, 2.7, .5, { ...o, fg: '#ff2a30', stroke: '#ffffff', weight: 800 }); k.sign('XE GIƯỜNG NẰM CAO CẤP', X(-3.1), 2.28, s * 1.262, 3.4, .32, { ...o, fg: '#ff2a30', stroke: '#ffffff', weight: 800 }); k.sign(`SÀI GÒN - ${route}`, X(-.05), 1.24, s * 1.262, 2.2, .24, { ...o, fg: RD, weight: 800 }); });
    k.sign('TUẤN HƯNG', -5.65, 1.62, 0, 1.9, .3, { ry: -Math.PI / 2, bg: 'none', fg: RD, res: 130, weight: 800 }); k.sign('69B-2027', -5.72, .5, 0, .5, .13, { ry: -Math.PI / 2, bg: '#f7f7f3', fg: '#17181b', res: 200 });
  }));
}
