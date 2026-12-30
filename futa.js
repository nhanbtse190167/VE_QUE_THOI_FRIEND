// Xe khách giường nằm Phương Trang (FUTA Bus Lines) màu cam đỏ. Đầu xe quay về +z, dài 11,3 m.
const TAU = Math.PI * 2, OR = '#ee3a17', BK = '#14171b', GL = '#26323c', SV = '#d5dade', GR = '#0f8f45';
export function futa(k, route = 'CÀ MAU') {
  k.soft(() => k.at(0, 0, 0, -Math.PI / 2, () => { // từ đây: x là chiều dài xe (mũi về +x), z dương là bên phải
    const both = fn => { for (const s of [-1, 1]) fn(s); }, WR = .5, W1 = 3.45, W2 = -3.2;
    const arc = (cx, r, a0, a1, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * r, WR + Math.sin(a) * r]; });
    // thân dưới có hốc bánh, gầm đen
    k.poly([[5.5, .36], [5.7, .5], [5.74, 1.5], [5.6, 1.6], [-5.5, 1.6], [-5.62, 1.45], [-5.62, .5], [-5.5, .36], ...arc(W2, .62, Math.PI + .22, -.22), ...arc(W1, .62, Math.PI + .22, -.22)], x => x > 5.55 ? 1.17 : 1.25, OR); k.box(0, .3, 0, 10.6, .9, 1.7, BK);
    both(s => { for (const x of [W1, W2]) k.poly([...arc(x, .68, Math.PI + .1, -.1, 12), ...arc(x, .6, -.1, Math.PI + .1, 12)], 1.262, BK, { side: s, t: .1 }); for (const x of [-1.9, -.7, .5, 1.7]) { k.box(x + .6, .42, s * 1.252, .012, .98, .006, '#8f1d08'); k.add('tube', x, .92, s * 1.255, .13, .02, .13, BK, { rx: Math.PI / 2 }); } });
    // dải kính liền thân: khung đen, kính tầng trên và tầng dưới
    k.poly([[5.66, 1.56], [5.44, 2.86], [5.44, 3.06], [-5.52, 3.06], [-5.56, 1.56]], x => x > 5.3 ? 1.16 : 1.235, BK);
    both(s => { for (let i = 0; i < 7; i++) { const x = -4.66 + i * 1.27; k.box(x, 1.68, s * 1.236, 1.2, .55, .02, GL); k.box(x, 2.38, s * 1.236, 1.2, .58, .02, GL); if ((i + (s > 0 ? 0 : 3)) % 3 !== 1) k.box(x - .3, 2.4, s * 1.24, .34, .5, .02, '#8c9aa0'); }
      // cửa trước, nẹp bạc chéo
      k.box(4.86, s > 0 ? .62 : 1.62, s * 1.246, .86, s > 0 ? 2.3 : 1.3, .02, GL); k.box(4.4, .6, s * 1.25, .05, 2.4, .02, BK); k.beam([3.5, 1.62, s * 1.262], [3.85, 1.95, s * 1.262], .1, .02, SV); k.beam([3.85, 1.95, s * 1.262], [4.36, 1.35, s * 1.262], .1, .02, SV); k.beam([4.36, 1.37, s * 1.262], [4.36, .62, s * 1.262], .07, .02, SV); });
    // mái cam bo góc, cục lạnh
    k.poly([[5.52, 2.86], [5.5, 3.2], [5.3, 3.46], [-5.4, 3.38], [-5.6, 3.24], [-5.6, 3], [5.3, 3], [5.3, 2.86]], x => x > 5.4 ? 1.17 : 1.25, OR); k.poly([[5.1, 3.4], [4.7, 3.64], [-5, 3.54], [-5.3, 3.36]], 1.08, OR); k.box(-1.5, 3.5, 0, 3.4, .22, 1.7, '#d9341a'); both(s => k.box(5.24, 3.42, s * .98, .16, .1, .16, '#f3efe4'));
    // mặt trước: kính lái, bảng điện tử, đèn đứng hai góc, gạt nước, gương
    k.poly([[5.75, 1.52], [5.555, 2.84], [5.4, 2.84], [5.4, 1.52]], 1.1, GL); k.box(5.58, 2.56, 0, .06, .26, 1.96, '#0b0c0e'); k.box(5.7, 1.5, 0, .1, .1, 2.24, BK);
    both(s => { k.box(5.72, .66, s * 1.06, .06, .86, .26, BK); k.box(5.6, .66, s * 1.19, .26, .86, .05, BK); k.box(5.745, .98, s * 1.06, .03, .2, .17, '#fff4d8', { lit: 1 }); k.box(5.745, .76, s * 1.06, .03, .14, .17, '#fff4d8', { lit: 1 }); k.box(5.745, 1.24, s * 1.06, .03, .2, .05, SV);
      k.beam([5.5, 2.95, s * 1.18], [5.86, 2.88, s * 1.42], .1, .1, BK); k.beam([5.86, 2.92, s * 1.42], [5.86, 2.55, s * 1.46], .08, .08, BK); k.box(5.86, 2.06, s * 1.46, .16, .56, .24, BK); k.box(5.775, 2.1, s * 1.46, .012, .46, .19, '#9fb4c0'); });
    for (const z of [-.5, .45]) k.add('box', 5.8, 1.64, z, .025, .03, .95, BK, { rx: .16 }); k.box(5.7, .42, 0, .1, .12, 1.9, '#c42c0d'); k.add('tube', 5.735, 1.12, 0, .3, .02, .2, SV, { rz: Math.PI / 2 }); k.box(5.74, 1.05, 0, .02, .015, 1.5, '#c42c0d');
    // mặt sau
    k.box(-5.6, 2, 0, .06, .9, 2, GL); both(s => { k.box(-5.64, .8, s * 1.02, .05, .62, .26, '#ff2418', { lit: 1 }); k.box(-5.645, 1.02, s * 1.02, .05, .12, .26, '#ffb03a', { lit: 1 }); }); k.box(-5.64, .42, 0, .1, .26, 2.3, BK);
    // bánh: lốp, mâm bạc, bu lông
    both(s => { for (const x of [W1, W2]) { const disc = (r, half, z, c, n) => k.poly(Array.from({ length: n }, (_, i) => [x + Math.cos(i * TAU / n) * r, WR + Math.sin(i * TAU / n) * r]), half, c, { z: s * z }); disc(WR, .16, 1.07, '#17181b', 20); disc(.3, .015, 1.225, '#aeb5ba', 16); disc(.21, .012, 1.236, '#5d646a', 12); disc(.1, .03, 1.25, '#c9ced2', 10); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; k.box(x + Math.cos(a) * .255, WR + Math.sin(a) * .255 - .02, s * 1.243, .04, .04, .02, '#6d747a'); } } });
    // chữ trên xe
    const no = { bg: 'none', res: 130, stroke: '#ffffff' }, F = { ...no, ry: Math.PI / 2 };
    k.sign('PHƯƠNG TRANG', 5.535, 3.1, .56, 1.08, .2, { ...F, fg: GR }); k.sign('FUTA Bus Lines', 5.535, 3.1, -.56, 1.08, .2, { ...F, fg: '#d81f10' }); k.sign(`BẾN XE MIỀN TÂY - ${route}`, 5.54, 2.93, 0, 2.2, .15, { ry: Math.PI / 2, bg: 'none', fg: '#fff', res: 140 });
    k.sign('TỔNG ĐÀI: 1900 6067', 5.625, 2.69, 0, 1.9, .22, { ry: Math.PI / 2, bg: 'none', fg: '#ff6a2a', res: 110, weight: 700 }); k.sign('50H-2027', 5.765, .72, 0, .52, .13, { ry: Math.PI / 2, bg: '#f6c51c', fg: '#1a1a1a', res: 180 }); k.sign('FUTA', 5.752, .92, 0, .5, .14, { ry: Math.PI / 2, bg: 'none', fg: '#f4f1ea', res: 150 });
    both(s => { const o = { ...no, ry: s > 0 ? 0 : Math.PI }; k.sign('FUTA', 1.62 + (s > 0 ? -.62 : .62), 1.33, s * 1.264, .92, .32, { ...o, fg: GR }); k.sign('Bus Lines', 1.62 + (s > 0 ? .5 : -.5), 1.33, s * 1.264, 1.3, .32, { ...o, fg: '#d81f10' }); k.sign('PHƯƠNG TRANG', 1.62, 1.09, s * 1.264, 1.7, .2, { ...o, stroke: 0, fg: '#fff' }); k.sign('TỔNG ĐÀI 1900 6067', -1.3, 1.36, s * 1.264, 2, .2, { ...o, stroke: 0, fg: '#fff' }); k.sign(route, 4, .98, s * 1.268, .56, .2, { ry: o.ry, bg: '#fff', fg: '#0f6b35', res: 160 }); });
    k.sign('FUTA Bus Lines', -5.642, 1.3, 0, 1.9, .34, { ...no, ry: -Math.PI / 2, fg: GR }); k.sign('50H-2027', -5.7, .55, 0, .52, .13, { ry: -Math.PI / 2, bg: '#f6c51c', fg: '#1a1a1a', res: 180 });
  }));
}
