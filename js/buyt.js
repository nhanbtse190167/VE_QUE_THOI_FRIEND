// Xe buýt điện màu xanh dương tuyến 65. Đầu xe quay về +z, dài 11 m, hai cửa bên phải.
const TAU = Math.PI * 2, BL = '#2f78de', BD = '#2461b8', BK = '#14171b', GL = '#26323c', SV = '#d5dade';
export function buyt(k) {
  k.soft(() => k.at(0, 0, 0, -Math.PI / 2, () => { // từ đây: x là chiều dài xe (mũi về +x), z dương là bên phải
    const both = fn => { for (const s of [-1, 1]) fn(s); }, WR = .48, W1 = 2.95, W2 = -3.3;
    const arc = (cx, r, a0, a1, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * r, WR + Math.sin(a) * r]; });
    // thân dưới xanh, hốc bánh, gầm đen
    k.poly([[5.36, .32], [5.54, .46], [5.6, 1.1], [5.54, 1.46], [5.4, 1.52], [-5.4, 1.52], [-5.5, 1.4], [-5.5, .5], [-5.2, .32], ...arc(W2, .6, Math.PI + .27, -.27), ...arc(W1, .6, Math.PI + .27, -.27)], x => x > 5.45 ? 1.14 : 1.25, BL); k.box(0, .28, 0, 10.2, .9, 1.7, BK);
    both(s => { for (const x of [W1, W2]) k.poly([...arc(x, .64, Math.PI + .1, -.1, 12), ...arc(x, .58, -.1, Math.PI + .1, 12)], 1.258, BK, { side: s, t: .1 }); for (const x of [-4.3, -.9, .4, 1.7]) if (s < 0 || x > -.5) k.box(x, .4, s * 1.251, .012, 1.1, .006, BD); });
    // dải kính đen liền thân, từng ô kính, giấy dán bên trong
    k.poly([[5.5, 1.44], [5.38, 3], [-5.44, 3], [-5.46, 1.44]], x => x > 5.2 ? 1.14 : 1.235, BK);
    both(s => { const win = s > 0 ? [[-5.3, -4.2], [-4.1, -2.75], [-.75, .75], [.85, 2.35], [2.45, 3.75]] : [[-5.3, -4.1], [-4, -2.6], [-2.5, -1.1], [-1, .4], [.5, 1.9], [2, 3.4], [3.5, 5]];
      for (const [a, b] of win) { k.box((a + b) / 2, 1.62, s * 1.236, b - a, .78, .02, GL); k.box((a + b) / 2, 2.44, s * 1.236, b - a, .2, .02, GL); } if (s > 0) for (const [x, y, w, h] of [[-3.05, 1.9, .24, .44], [-.5, 1.8, .26, .5], [.4, 1.86, .18, .36], [2.6, 2.16, .2, .16]]) k.box(x, y, 1.248, w, h, .006, '#a9cfc6'); });
    // hai cửa bên phải: cửa lên phía trước, cửa xuống ở giữa
    for (const [x, w, t] of [[4.52, .92, 'CỬA LÊN'], [-1.72, 1.5, 'CỬA XUỐNG']]) { k.box(x, .4, 1.25, w + .1, 2.3, .012, BK); for (const q of [-.25, .25]) { const X = x + q * w; k.box(X, .95, 1.258, w / 2 - .06, 1.62, .012, GL); k.box(X, .45, 1.258, w / 2 - .06, .46, .012, BL); k.beam([X - .1, 1.05, 1.272], [X + .1, 1.42, 1.272], .02, .012, SV); }
      k.poly([[-.12, 1.3], [0, 1.24], [.12, 1.3], [.12, 1.98], [0, 2.08], [-.12, 1.98]].map(([a, y]) => [x + w * .25 + a, y]), .005, '#d8291e', { z: 1.276 }); k.sign(t.replace(' ', '\n'), x + w * .25, 1.68, 1.284, .22, .4, { bg: 'none', fg: '#fff', res: 200 }); for (let i = 0; i < 3; i++) for (const d of [-1, 1]) k.beam([x + w * .25, 2.16 + i * .06, 1.276], [x + w * .25 + d * .11, 2.1 + i * .06, 1.276], .028, .01, '#f0b43c'); }
    both(s => { for (const [x, y] of [[3.9, 1.32], [-2.75, 1.32], [1.4, .5], [-4.9, .6]]) k.add('ball', x, y, s * 1.252, .1, .08, .04, '#f09a2e'); });
    for (let i = 0; i < 7; i++) k.box(-4.86 + i * .07, .7, 1.252, .03, .5, .012, BK); // khe gió
    // mái xanh bo cong, hộp pin trên nóc
    k.poly([[5.44, 2.94], [5.4, 3.18], [5.14, 3.42], [-5.36, 3.42], [-5.48, 3.22], [-5.48, 2.94]], x => x > 5.3 ? 1.15 : 1.25, BL); k.poly([[5.04, 3.4], [4.5, 3.6], [-5, 3.58], [-5.26, 3.4]], 1.1, BL); k.box(-1, 3.56, 0, 4.4, .16, 1.6, BD);
    // mặt trước: kính lái lớn, bảng LED, đèn, nẹp, gương, gạt nước
    k.poly([[5.585, 1.5], [5.475, 2.92], [5.3, 2.92], [5.3, 1.5]], 1.08, GL); k.box(5.5, 2.56, 0, .05, .3, 2.1, '#08090b'); k.box(5.56, 1.4, 0, .07, .12, 2.24, BK); k.box(5.5, 1.5, .55, .2, .16, .5, '#c8291f');
    both(s => { k.beam([5.6, 1.17, s * 1.12], [5.625, 1.04, s * .74], .04, .05, '#eef4ff', { lit: 1 }); k.box(5.57, .72, s * .95, .05, .42, .38, BK); for (const y of [.79, .95]) k.box(5.6, y, s * .95, .02, .09, .2, '#fff4d8', { lit: 1 }); k.box(5.45, .72, s * 1.17, .24, .42, .04, BK); k.box(5.575, .42, s * .92, .03, .07, .28, BK);
      for (const y of [.9, 1.02]) k.box(5.605, y, s * .4, .02, .04, .62, i4(y)); k.beam([5.44, 2.72, s * 1.14], [5.82, 2.66, s * 1.4], .05, .05, BK); k.beam([5.82, 2.68, s * 1.4], [5.82, 2.4, s * 1.44], .05, .05, BK); k.box(5.82, 1.9, s * 1.44, .14, .52, .22, BK); k.box(5.745, 1.94, s * 1.44, .012, .43, .17, '#9fb4c0'); });
    for (const z of [-.5, .4]) k.add('box', 5.62, 1.6, z, .025, .03, .9, BK, { rx: .2 }); k.add('tube', 5.61, .97, 0, .2, .02, .26, SV, { rz: Math.PI / 2 });
    // mặt sau
    k.box(-5.47, 1.9, 0, .06, .95, 2, GL); both(s => { k.box(-5.51, .8, s * 1.03, .05, .5, .22, '#ff2418', { lit: 1 }); k.box(-5.515, 1.02, s * 1.03, .05, .1, .22, '#ffb03a', { lit: 1 }); }); k.box(-5.5, .36, 0, .1, .18, 2.3, BK);
    // bánh: mâm nhôm có lỗ và bu lông
    both(s => { for (const x of [W1, W2]) { const disc = (r, half, z, c, n) => k.poly(Array.from({ length: n }, (_, i) => [x + Math.cos(i * TAU / n) * r, WR + Math.sin(i * TAU / n) * r]), half, c, { z: s * z }); disc(WR, .16, 1.07, '#17181b', 20); disc(.3, .015, 1.225, '#c9ced2', 16); disc(.23, .01, 1.238, '#aab1b6', 14); disc(.1, .03, 1.25, '#3a3f45', 10); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; k.box(x + Math.cos(a) * .18, WR + Math.sin(a) * .18 - .02, s * 1.25, .04, .04, .012, BK); } } });
    // chữ
    const F = { ry: Math.PI / 2, bg: 'none', res: 130 }, num = { bg: '#fff', fg: '#d01c1f', res: 150 };
    k.sign('65', 5.535, 2.71, .84, .26, .24, { ...F, fg: '#ff4a2a' }); k.sign('BẾN XE MIỀN TÂY', 5.535, 2.71, -.2, 1.6, .24, { ...F, fg: '#35f06a' }); k.sign('65', 5.56, 2.4, .86, .32, .3, { ...num, ry: Math.PI / 2 }); k.sign('XE BUÝT ĐIỆN', 5.605, 1.58, .55, .48, .13, { ...F, fg: '#fff', res: 170 }); k.sign('50E-2027', 5.6, .57, 0, .5, .13, { ...F, bg: '#f6c51c', fg: '#1a1a1a', res: 170 });
    both(s => { const o = { ry: s > 0 ? 0 : Math.PI, bg: 'none', res: 120 }; k.sign('XE BUÝT ĐIỆN', 0, 2.8, s * 1.25, 1.5, .28, { ...o, fg: '#a6ec5a' }); k.sign('65', 3.1, 2.79, s * 1.252, .36, .34, { ...num, ry: o.ry }); k.sign('FUTA', .52 + (s > 0 ? -.42 : .42), 1.28, s * 1.262, .62, .22, { ...o, fg: '#0f8f45', stroke: '#fff' }); k.sign('Bus Lines', .52 + (s > 0 ? .34 : -.34), 1.28, s * 1.262, .88, .22, { ...o, fg: '#d81f10', stroke: '#fff' }); k.sign('50E-2027', -4.62, 1.34, s * 1.262, .8, .2, { ...o, fg: '#fff' }); });
    k.sign('65', -5.51, 2.66, 0, .4, .32, { ...num, ry: -Math.PI / 2 }); k.sign('XE BUÝT ĐIỆN', -5.51, 1.2, 0, 1.6, .28, { ...F, ry: -Math.PI / 2, fg: '#fff' }); k.sign('50E-2027', -5.512, .66, 0, .5, .13, { ...F, ry: -Math.PI / 2, bg: '#f6c51c', fg: '#1a1a1a', res: 170 });
  }));
}
const i4 = y => (y > 1 ? '#10264f' : '#c3ccd6');
