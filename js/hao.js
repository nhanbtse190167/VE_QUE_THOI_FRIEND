// Xe khách Hảo (kiểu Universe Dcar limousine): trên xanh dương, dưới trắng, dải lượn vàng, mui trước nhô cao. Đầu xe quay về +z, dài 11,4 m.
const TAU = Math.PI * 2, BL = '#1d5fd6', BD = '#1748a8', WH = '#f4f6f8', BK = '#12151a', GL = '#222c36', SV = '#d5dade', GO = '#e0a021', LB = '#3aa7e6';
const SERIF = 'Georgia, "Times New Roman", serif', SANS = '"Be Vietnam Pro", sans-serif';
const art = (W, H, fn) => (c, x, y, w, h) => { c.save(); c.translate(x, y); c.scale(w / W, h / H); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = c.lineCap = 'round'; fn(c); c.restore(); };
const word = (c, t, x, y, s, max, fill, font = SANS, edge, lw) => { c.font = `800 ${s}px ${font}`; const m = c.measureText(t).width; c.save(); c.translate(x, y); if (m > max) c.scale(max / m, 1); if (edge) { c.strokeStyle = edge; c.lineWidth = lw || s * .18; c.strokeText(t, 0, 0); } c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); };
// hai bên hông: hình đối xứng theo đầu xe, chữ luôn đọc xuôi. u chạy từ đuôi (0) tới đầu (1000)
const wave = f => art(1000, 110, c => {
  const X = u => f ? 1000 - u : u, curve = (p, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(X(p[0]), p[1]); for (let i = 2; i < p.length; i += 6) c.bezierCurveTo(X(p[i]), p[i + 1], X(p[i + 2]), p[i + 3], X(p[i + 4]), p[i + 5]); c.stroke(); };
  c.fillStyle = LB; c.beginPath(); c.moveTo(X(0), 0); c.lineTo(X(60), 0); c.quadraticCurveTo(X(70), 60, X(128), 110); c.lineTo(X(0), 110); c.fill(); c.fillStyle = '#8fd0f3'; c.beginPath(); c.moveTo(X(34), 0); c.quadraticCurveTo(X(60), 62, X(116), 110); c.lineTo(X(92), 110); c.quadraticCurveTo(X(44), 56, X(18), 0); c.fill();
  curve([70, 20, 160, 74, 250, 128, 410, 44], 4, '#8fd0f3'); curve([90, 6, 180, 90, 280, 130, 430, 26], 5, LB); curve([0, 44, 70, -6, 120, 0, 180, 30, 270, 76, 330, 128, 440, 70, 540, 14, 620, -4, 720, 14, 800, 28, 860, 56, 930, 96], 8, GO); curve([130, 4, 200, 24, 260, 66, 370, 92], 4, GO);
  c.globalCompositeOperation = 'destination-out'; for (const u of [(-3.3 + 5.5) / 10.9 * 1000, (3.3 + 5.5) / 10.9 * 1000]) { c.beginPath(); c.ellipse(X(u), 95, 63, 64, 0, 0, 7); c.fill(); } c.globalCompositeOperation = 'source-over';
});
const windows = f => art(960, 130, c => {
  const X = u => f ? 960 - u : u; c.strokeStyle = '#d9b26a'; c.lineWidth = 2; c.beginPath(); c.moveTo(X(20), 88); c.lineTo(X(700), 88); c.stroke();
  word(c, 'DCAR', X(48), 66, 24, 70, '#e6cf9a', SERIF); word(c, '★★★★★', X(48), 84, 9, 60, '#e6cf9a'); word(c, 'KHÁCH SẠN DI ĐỘNG', X(196), 66, 27, 210, '#e6cf9a'); word(c, 'DNTN', X(424), 52, 26, 70, '#ffffff'); word(c, 'HẢO', X(556), 58, 62, 170, '#e02a24', SERIF, '#f0c040', 9);
  c.fillStyle = '#d9b878'; for (let i = 0; i < 46; i++) { const a = (i * 37 % 100) / 100, u = 660 + a * 170, v = 84 - (i * 53 % 100) / 100 * 74 * (.25 + a); const s = 4 + a * 6; c.fillRect(X(u) - s / 2, v, s, s * .8); }
});
const led = route => art(400, 150, c => {
  word(c, 'BX MIỀN TÂY', 104, 24, 27, 176, '#ffb52e', SERIF); word(c, 'BX ' + route, 300, 24, 27, 176, '#ffb52e', SERIF); c.fillStyle = '#0a0f16'; c.fillRect(14, 46, 372, 94); c.strokeStyle = '#2f64d8'; c.lineWidth = 3; c.strokeRect(14, 46, 372, 94); word(c, 'DNTN - DCAR LIMOUSINE', 200, 60, 17, 330, '#27b04c'); word(c, 'HẢO', 200, 106, 68, 210, '#ff4a40', SERIF, '#eafff0', 8);
  c.strokeStyle = '#ffffff'; c.lineWidth = 3; for (const u of [50, 350]) for (let i = 1; i < 4; i++) { c.beginPath(); c.arc(u, 116, i * 9, -2.5, -.64); c.stroke(); }
});

export function hao(k, route = 'LONG AN') {
  k.soft(() => k.at(0, 0, 0, -Math.PI / 2, () => { // từ đây: x là chiều dài xe (mũi về +x), z dương là bên phải
    const both = fn => { for (const s of [-1, 1]) fn(s); }, WR = .5, W1 = 3.3, W2 = -3.3, N = { ry: Math.PI / 2, bg: 'none' };
    const arc = (cx, r, a0, a1, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * r, WR + Math.sin(a) * r]; });
    const nose = (a, b) => x => x <= a ? 1.25 : 1.25 - (x - a) / (b - a) * .17, fr = nose(5.1, 5.72);
    // thân dưới trắng có hốc bánh, đai xanh ở trên
    k.poly([[5.45, .32], [5.74, .42], [5.78, .9], [5.74, 1.2], [-5.62, 1.2], [-5.64, .5], [-5.5, .36], ...arc(W2, .62, Math.PI + .22, -.22), ...arc(W1, .62, Math.PI + .22, -.22)], nose(5.2, 5.78), WH); k.poly([[5.752, 1.18], [5.7, 1.56], [-5.6, 1.56], [-5.63, 1.18]], x => nose(5.2, 5.76)(x) + .004, BL); k.box(0, .28, 0, 10.6, .85, 1.7, BK);
    both(s => { for (const x of [W1, W2]) k.poly([...arc(x, .67, Math.PI + .1, -.1, 12), ...arc(x, .6, -.1, Math.PI + .1, 12)], 1.268, '#dfe3e7', { side: s, t: .1 }); for (const x of [-2.45, -1.25, -.05, 1.15, 2.35]) k.box(x, .4, s * 1.252, .012, .78, .006, '#aeb5bc'); for (const x of [-1.85, -.65, .55, 1.75]) k.box(x, .78, s * 1.262, .13, .12, .014, BK); for (const x of [-4.4, 2.05, 4.6]) k.box(x, .58, s * 1.256, .09, .06, .014, '#ff8a1c', { lit: 1 });
      for (let i = 0; i < 7; i++) k.box(-5.1, .62 + i * .085, s * 1.272, .62, .04, .012, '#1a2a44'); k.box(0, 1.545, s * 1.257, 10.6, .02, .012, SV); });
    // dải kính đen dài, đầu dải cắt xéo; trụ xanh; ô kính tài và cửa trước
    k.poly([[5.66, 1.54], [5.38, 3.0], [-5.52, 2.7], [-5.58, 1.54]], x => fr(x) - .014, BL);
    both(s => {
      k.poly([[3.35, 1.62], [3.98, 2.94], [1.2, 2.94], [-5.44, 2.62], [-5.52, 1.78], [-5.36, 1.62]], 1.252, BK, { side: s, t: .03 }); for (let i = 0; i < 5; i++) { const a = -5.3 + i * 1.72, t = x => x < 1.2 ? 2.57 + (x + 5.44) * .048 : 2.88; k.poly([[a + 1.66, 1.68], [a + 1.66 + (i === 4 ? .5 : 0), t(a + 1.66)], [a, t(a)], [a, 1.68]], 1.257, GL, { side: s, t: .03 }); }
      k.poly([[5.44, 1.3], [5.16, 2.98], [4.3, 2.98], [3.72, 1.74], [4.02, 1.3], [4.3, .98], [5.3, .98]], x => fr(x) + .006, BK, { side: s, t: .03 }); k.poly([[5.28, 1.42], [5.14, 2.36], [4.44, 2.36], [4.44, 1.12], [5.2, 1.12]], x => fr(x) + .012, GL, { side: s, t: .03 }); k.poly([[5.13, 2.46], [5.05, 2.88], [4.4, 2.88], [4.22, 2.46]], x => fr(x) + .012, GL, { side: s, t: .03 });
      if (s > 0) { k.box(4.38, .42, 1.256, .016, .56, .008, '#9aa2aa'); k.box(5.3, .42, 1.236, .016, .56, .03, '#9aa2aa'); k.box(4.5, 1.02, 1.262, .06, .16, .03, SV); }
    });
    // mui: phía trước nhô cao, thoải dần về giữa rồi thấp ở đuôi; cục lạnh sau
    k.poly([[5.42, 2.92], [5.44, 3.2], [5.3, 3.5], [4.95, 3.66], [1.7, 3.62], [.9, 3.46], [.3, 3.2], [-5.3, 2.98], [-5.58, 2.84], [-5.6, 2.6], [.9, 2.9]], nose(4.8, 5.44), BL); k.poly([[4.85, 3.6], [4.5, 3.74], [1.9, 3.7], [1.2, 3.52]], 1.06, BL); k.poly([[.4, 3.16], [-.1, 3.24], [-5.1, 3.06], [-5.35, 2.9]], 1.06, BL); k.box(-3.6, 3.02, 0, 2.4, .24, 1.7, BD);
    both(s => { k.beam([1.2, 3.12, s * 1.254], [4.2, 3.36, s * 1.254], .1, .014, BK); for (let i = 0; i < 16; i++) k.box(1.36 + i * .18, 3.12 + i * .0144, s * 1.264, .09, .03, .01, '#dfe8f2', { lit: 1 }); k.beam([5.36, 3.44, s * .98], [5.45, 3.2, s * 1.06], .05, .15, BK); for (let i = 0; i < 4; i++) k.box(5.39 + i * .018, 3.38 - i * .05, s * (1 + i * .015), .06, .022, .1, '#ffe7b8', { lit: 1 }); });
    // mặt trước: kính lớn, mặt nạ đen dưới kính, đai xanh, ca lăng, đèn pha
    k.poly([[5.745, 1.5], [5.47, 3.0], [5.2, 3.0], [5.2, 1.5]], 1.08, GL); k.poly([[5.775, 1.2], [5.73, 1.56], [5.5, 1.56], [5.5, 1.2]], 1.085, BK); both(s => k.beam([5.745, 1.5, s * 1.09], [5.47, 3.0, s * 1.09], .05, .05, BK)); k.beam([5.76, 1.54, 0], [5.64, 2.2, 0], .025, .03, BK);
    k.poly([[5.795, .92], [5.78, 1.2], [5.6, 1.2], [5.6, .92]], 1.07, BL); k.box(5.785, 1.18, 0, .03, .035, 1.5, SV); k.poly([[5.815, .74], [5.8, .96], [5.6, .96], [5.6, .74]], .68, BK); for (let i = 0; i < 4; i++) k.box(5.81, .765 + i * .045, 0, .014, .012, 1.3, '#343b44'); k.add('ball', 5.815, .87, 0, .05, .2, .17, GO); k.add('ball', 5.826, .87, 0, .05, .14, .11, BK); k.box(5.77, .36, 0, .06, .08, 1.7, '#c9ced4');
    both(s => { k.beam([5.75, .72, s * .92], [5.71, 1.1, s * 1.04], .3, .13, '#3b434c'); k.add('ball', 5.8, .82, s * .9, .1, .19, .19, '#f3f8ff', { lit: 1 }); k.add('ball', 5.78, 1.0, s * .97, .1, .15, .15, '#f3f8ff', { lit: 1 }); k.beam([5.74, 1.14, s * .92], [5.66, 1.1, s * 1.1], .05, .09, '#ff8a1c', { lit: 1 }); k.box(5.765, .46, s * .84, .05, .1, .34, '#dfe6ea'); for (let i = 0; i < 4; i++) k.box(5.785, .485, s * (.72 + i * .08), .03, .05, .05, '#fff4d8', { lit: 1 });
      // gương đen treo trước mui
      k.beam([5.36, 2.82, s * 1.12], [5.74, 2.84, s * 1.4], .12, .13, BK); k.beam([5.74, 2.86, s * 1.4], [5.9, 2.6, s * 1.42], .12, .13, BK); k.box(5.88, 2.02, s * 1.42, .16, .6, .27, BK); k.box(5.795, 2.06, s * 1.42, .012, .5, .22, '#9fb4c0'); });
    for (const [z, q] of [[-.62, .16], [.3, .16]]) { k.beam([5.765, 1.55, z], [5.67, 2.06, z + q], .025, .03, BK); k.beam([5.75, 1.62, z - .1], [5.64, 2.16, z + q * 1.6], .018, .04, '#2b2f34'); }
    // mặt sau
    k.poly([[-5.6, 1.85], [-5.58, 2.6], [-5.45, 2.6], [-5.45, 1.85]], 1.0, GL); both(s => { k.box(-5.66, .78, s * 1.05, .05, .66, .2, '#ff2418', { lit: 1 }); k.box(-5.665, 1.18, s * 1.05, .05, .13, .2, '#ffb03a', { lit: 1 }); }); k.box(-5.66, .36, 0, .1, .22, 2.3, '#c9ced4'); for (let i = 0; i < 5; i++) k.box(-5.65, .7 + i * .08, 0, .03, .03, 1.3, '#5b6470');
    // bánh
    both(s => { for (const x of [W1, W2]) { const disc = (r, half, z, c, n) => k.poly(Array.from({ length: n }, (_, i) => [x + Math.cos(i * TAU / n) * r, WR + Math.sin(i * TAU / n) * r]), half, c, { z: s * z }); disc(WR, .16, 1.07, '#17181b', 20); disc(.32, .015, 1.225, '#c9ced2', 16); disc(.21, .012, 1.236, '#7d848a', 12); disc(.1, .03, 1.25, '#dfe3e6', 10); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; k.box(x + Math.cos(a) * .265, WR + Math.sin(a) * .265 - .02, s * 1.243, .045, .04, .02, '#5d646a'); } } });
    // chữ và hình dán
    k.sign('hao-led-' + route, 5.56, 2.6, 0, 2.02, .74, { ry: Math.PI / 2, tilt: -.181, draw: led(route), res: 190 }); k.sign('DCAR LIMOUSINE', 5.462, 3.14, 0, 1.3, .16, { ...N, fg: '#ffc24a', res: 170 }); k.sign('SÀI GÒN - ' + route, 5.8, 1.36, 0, 1.3, .2, { ...N, fg: '#ffb52e', res: 170 }); k.sign('UNIVERSE', 5.802, 1.06, .72, .4, .07, { ...N, fg: '#dfe6ee', res: 220 }); k.sign('51B-2027', 5.83, .58, 0, .5, .14, { ry: Math.PI / 2, bg: '#f7f7f3', fg: '#17181b', res: 200 });
    both(s => { const f = s < 0, o = { ry: f ? Math.PI : 0, bg: 'none' }; k.sign('hao-wave' + s, -.05, .76, s * 1.266, 10.9, .84, { ry: o.ry, draw: wave(f), res: 120 }); k.sign('hao-win' + s, -.72, 2.16, s * 1.264, 9.0, 1.12, { ry: o.ry, draw: windows(f), res: 130 });
      k.sign('SÀI GÒN - ' + route, .2, 1.37, s * 1.264, 1.9, .24, { ...o, fg: '#ffffff', res: 130 }); k.sign('51B-2027', -3.9, 1.37, s * 1.264, .9, .2, { ...o, fg: '#ffffff', res: 130 }); k.sign('UNIVERSE XPRESS', 2.4, 1.37, s * 1.264, 1.1, .15, { ...o, fg: '#dbe6f7', res: 150 }); k.sign('WiFi', 4.72, 2.67, s * 1.27, .36, .18, { ...o, fg: '#ffffff', res: 170 }); k.sign('H', 4.8, 2.0, s * 1.27, .24, .24, { ...o, bg: '#1d5fd6', fg: '#ffd640', res: 170 }); });
    k.sign('HẢO', -5.66, 1.42, 0, 1.0, .3, { ry: -Math.PI / 2, bg: 'none', fg: '#ff4a40', stroke: '#ffffff', res: 150 }); k.sign('51B-2027', -5.72, .5, 0, .5, .13, { ry: -Math.PI / 2, bg: '#f7f7f3', fg: '#17181b', res: 200 });
  }));
}
